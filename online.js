// ====== Modo online (Firebase Realtime Database) ======
// Cada jugador usa su propio celular. El anfitrión crea la sala, reparte roles
// y controla las fases. Cada jugador solo lee su propio rol (secrets/<codigo>/<uid>).
// Si el anfitrión se desconecta, la sala pasa a otro jugador conectado.
// Los jugadores desconectados no bloquean la votación.

const online = {
    db: null,
    uid: null,
    code: null,
    name: '',
    isHost: false,
    room: null,
    secret: null,
    revealed: false,
    roundKey: null,
    pending: null,          // voto elegido, todavía sin confirmar
    resolving: false,       // evita resolver la votación dos veces
    presence: {},           // quién está conectado en la sala
    presenceLoaded: false,
    hostTimer: null,
    roomRef: null,
    roomHandler: null,
    secretRef: null,
    secretHandler: null,
    presenceRef: null,
    presenceHandler: null,
    presRef: null,
    connRef: null,
    connHandler: null,
    chatRef: null,
    chatHandler: null,
    reacRef: null,
    reacHandler: null,
};

const SALAS_KEY = 'impostor-salas';
const SESION_KEY = 'impostor-sesion';
const SEIS_HORAS = 6 * 60 * 60 * 1000;

// Lógica pura de la votación. No depende de Firebase, así que se puede probar sola.
// votes: { uid: target }  (target = uid de un jugador, o 'skip')
function resolverVotacion(alive, votes, impostorIds) {
    const vivos = Object.keys(alive).filter(u => alive[u]);
    const counts = {};
    Object.entries(votes || {}).forEach(([voter, target]) => {
        if (vivos.includes(voter) && vivos.includes(target)) {
            counts[target] = (counts[target] || 0) + 1;
        }
    });
    const max = Math.max(0, ...Object.values(counts));
    const top = Object.keys(counts).filter(t => counts[t] === max);
    const accused = max > 0 && top.length === 1 ? top[0] : null;

    const aliveAfter = { ...alive };
    let wasImpostor = false;
    if (accused) {
        aliveAfter[accused] = false;
        wasImpostor = impostorIds.includes(accused);
    }
    const quedan = Object.keys(aliveAfter).filter(u => aliveAfter[u]).length;
    const impVivos = impostorIds.filter(u => aliveAfter[u]).length;
    const crewLeft = quedan - impVivos;

    let outcome = null;
    if (impVivos === 0) outcome = 'crew';
    else if (impVivos === crewLeft) outcome = 'impostors';

    return { accused, wasImpostor, outcome, aliveAfter };
}

// Quiénes ganan cuando termina la partida (outcome 'crew' o 'impostors').
function calcularGanadores(outcome, playerIds, impostorIds) {
    if (outcome === 'crew') return playerIds.filter(u => !impostorIds.includes(u));
    if (outcome === 'impostors') return impostorIds.slice();
    return [];
}

// Suma una victoria a cada ganador.
function sumarVictorias(scores, ganadores) {
    const nuevo = { ...(scores || {}) };
    ganadores.forEach(u => { nuevo[u] = (nuevo[u] || 0) + 1; });
    return nuevo;
}

// Formato del temporizador: mm:ss
function formatearTiempo(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function onlineConfigured() {
    return typeof firebase !== 'undefined'
        && typeof FIREBASE_CONFIG !== 'undefined'
        && !String(FIREBASE_CONFIG.apiKey).startsWith('PEGAR');
}

async function initOnline() {
    if (!onlineConfigured()) {
        throw new Error('Falta completar firebase-config.js con los datos de tu proyecto de Firebase.');
    }
    if (!online.db) {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        online.db = firebase.database();
    }
    if (!online.uid) {
        // Sesión por pestaña: cada pestaña es un jugador distinto
        await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION);
        const cred = await firebase.auth().signInAnonymously();
        online.uid = cred.user.uid;
        limpiarSalasViejas();
    }
}

function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function wordName(w) {
    return w && typeof w === 'object' ? (w.nombre || '') : String(w || '');
}

// ----- Sonidos (generados en el navegador, sin archivos) -----
let audioCtx = null;
function tono(freq, dur, tipo, vol, espera) {
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const t0 = audioCtx.currentTime + (espera || 0);
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = tipo || 'square';
        o.frequency.value = freq;
        g.gain.setValueAtTime(vol || 0.08, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(t0);
        o.stop(t0 + dur);
    } catch (e) { /* sin audio: el juego sigue igual */ }
}

function sonar(nombre) {
    if (localStorage.getItem('impostor-mudo') === '1') return;
    if (nombre === 'expulsion') {
        // Sonido propio del proyecto; si no se puede reproducir, queda el generado.
        try {
            const audio = new Audio('expulsion.mp3');
            audio.play().catch(() => reproducirRespaldo());
            return;
        } catch (e) { /* sigue con el respaldo */ }
        reproducirRespaldo();
        return;
    }
    if (nombre === 'fin') {
        tono(523, 0.15, 'square', 0.08, 0);
        tono(659, 0.15, 'square', 0.08, 0.15);
        tono(784, 0.3, 'square', 0.08, 0.3);
    }
}

function reproducirRespaldo() {
    tono(220, 0.3, 'sawtooth', 0.1, 0);
    tono(180, 0.3, 'sawtooth', 0.1, 0.3);
    tono(120, 0.6, 'sawtooth', 0.12, 0.6);
}

// ----- Limpieza de salas viejas -----
// Cada navegador recuerda las salas que creó y borra las de más de 6 horas.
function recordarSala(code) {
    const lista = JSON.parse(localStorage.getItem(SALAS_KEY) || '[]');
    lista.push({ code, t: Date.now() });
    localStorage.setItem(SALAS_KEY, JSON.stringify(lista.slice(-30)));
}

async function limpiarSalasViejas() {
    if (!online.db) return;
    const lista = JSON.parse(localStorage.getItem(SALAS_KEY) || '[]');
    const quedan = [];
    for (const s of lista) {
        if (Date.now() - s.t < SEIS_HORAS) { quedan.push(s); continue; }
        try {
            await online.db.ref('rooms/' + s.code).remove();
            await online.db.ref('secrets/' + s.code).remove();
            await online.db.ref('presence/' + s.code).remove();
        } catch (e) { /* si ya no tenemos permiso, la sala se descarta igual */ }
    }
    localStorage.setItem(SALAS_KEY, JSON.stringify(quedan));
}

// ----- Salas -----
async function crearSala(nombre) {
    await initOnline();
    const code = genRoom();
    online.name = nombre;
    await online.db.ref('rooms/' + code).set({
        host: online.uid,
        phase: 'lobby',
        players: { [online.uid]: { name: nombre } },
        categories: [],
        impostors: 1,
        createdAt: Date.now(),
    });
    recordarSala(code);
    attachRoom(code);
}

async function unirseSala(code, nombre) {
    await initOnline();
    const ref = online.db.ref('rooms/' + code);
    const room = (await ref.once('value')).val();
    if (!room) throw new Error('No existe una sala con ese código.');
    if (room.phase !== 'lobby') throw new Error('La partida ya empezó.');
    online.name = nombre;
    await ref.child('players/' + online.uid).set({ name: nombre });
    attachRoom(code);
}

function attachRoom(code) {
    sessionStorage.setItem(SESION_KEY, JSON.stringify({ code, name: online.name }));
    stopOnline();
    online.code = code;
    online.roomRef = online.db.ref('rooms/' + code);
    online.roomHandler = s => onRoom(s.val());
    online.roomRef.on('value', online.roomHandler);
    iniciarPresencia();
    iniciarSocial();

    $('#onlineEntry').classList.add('hidden');
    $('#onlineRoom').classList.remove('hidden');
    $('#onlineCodeText').textContent = 'Sala ' + code;
}

// Presencia: cada jugador marca que está conectado. Si se cierra la pestaña,
// Firebase borra la marca sola (onDisconnect).
function iniciarPresencia() {
    online.presRef = online.db.ref('presence/' + online.code + '/' + online.uid);
    online.connRef = online.db.ref('.info/connected');
    online.connHandler = s => {
        if (s.val() === true) {
            online.presRef.onDisconnect().remove();
            online.presRef.set(true);
        }
    };
    online.connRef.on('value', online.connHandler);

    online.presenceRef = online.db.ref('presence/' + online.code);
    online.presenceHandler = s => {
        online.presence = s.val() || {};
        online.presenceLoaded = true;
        comprobarHost();
        comprobarVotacionCompleta();
        renderOnline();
    };
    online.presenceRef.on('value', online.presenceHandler);
}

function stopOnline() {
    if (online.roomRef && online.roomHandler) online.roomRef.off('value', online.roomHandler);
    if (online.secretRef && online.secretHandler) online.secretRef.off('value', online.secretHandler);
    if (online.connRef && online.connHandler) online.connRef.off('value', online.connHandler);
    if (online.presenceRef && online.presenceHandler) online.presenceRef.off('value', online.presenceHandler);
    if (online.presRef) online.presRef.remove().catch(() => {});
    if (online.hostTimer) clearTimeout(online.hostTimer);
    pararSocial();

    online.roomRef = null;
    online.roomHandler = null;
    online.secretRef = null;
    online.secretHandler = null;
    online.connRef = null;
    online.connHandler = null;
    online.presenceRef = null;
    online.presenceHandler = null;
    online.presRef = null;
    online.hostTimer = null;
    online.code = null;
    online.room = null;
    online.secret = null;
    online.revealed = false;
    online.roundKey = null;
    online.pending = null;
    online.resolving = false;
    online.presence = {};
    online.presenceLoaded = false;
    online.isHost = false;
}

function leaveOnline() {
    sessionStorage.removeItem(SESION_KEY);
    stopOnline();
    $('#onlineEntry').classList.remove('hidden');
    $('#onlineRoom').classList.add('hidden');
    $('#onlineBody').innerHTML = '';
    show('#screen-menu');
}

function onRoom(room) {
    if (!room) {
        sessionStorage.removeItem(SESION_KEY);
        alert('La sala se cerró.');
        leaveOnline();
        return;
    }
    if (room.players && !room.players[online.uid] && room.phase === 'lobby') {
        alert('El anfitrión te sacó de la sala.');
        leaveOnline();
        return;
    }
    const faseAnterior = online.room ? online.room.phase : null;
    online.room = room;
    online.isHost = room.host === online.uid;
    if (room.phase === 'vote' && faseAnterior !== 'vote') online.pending = null;
    if (room.round !== online.roundKey) {
        online.roundKey = room.round;
        online.revealed = false;
        watchSecret();
    }
    comprobarHost();
    renderOnline();
    comprobarVotacionCompleta();
}

function watchSecret() {
    if (online.secretRef && online.secretHandler) online.secretRef.off('value', online.secretHandler);
    online.secretRef = online.db.ref('secrets/' + online.code + '/' + online.uid);
    online.secretHandler = s => { online.secret = s.val(); renderOnline(); };
    online.secretRef.on('value', online.secretHandler);
}

// Si el anfitrión se desconecta por más de 8 segundos, el primer jugador conectado
// (por orden de la lista) se convierte en anfitrión.
function comprobarHost() {
    const r = online.room;
    if (!r || !online.presenceLoaded || online.isHost) return;
    const pres = online.presence || {};
    if (pres[r.host]) {
        if (online.hostTimer) { clearTimeout(online.hostTimer); online.hostTimer = null; }
        return;
    }
    if (online.hostTimer) return;
    online.hostTimer = setTimeout(async () => {
        online.hostTimer = null;
        const actual = online.room;
        const p = online.presence || {};
        if (!actual || p[actual.host]) return;
        const candidato = Object.keys(actual.players || {}).find(u => p[u]);
        if (candidato === online.uid) {
            try { await online.roomRef.child('host').set(online.uid); } catch (e) { /* otro jugador ya lo tomó */ }
        }
    }, 8000);
}

// Solo el anfitrión resuelve la votación, cuando cada jugador vivo y conectado confirmó.
function comprobarVotacionCompleta() {
    const r = online.room;
    if (!online.isHost || !r || r.phase !== 'vote' || online.resolving || !online.presenceLoaded) return;
    const pres = online.presence || {};
    const vivos = Object.keys(r.alive || {}).filter(u => r.alive[u]);
    const votos = r.votes || {};
    const todos = vivos.every(u => (votos[u] && votos[u].confirmed) || !pres[u]);
    const alguien = vivos.some(u => votos[u] && votos[u].confirmed);
    if (todos && alguien) {
        online.resolving = true;
        cerrarVotacion()
            .catch(err => alert(err.message || String(err)))
            .finally(() => { online.resolving = false; });
    }
}

// ----- Acciones del anfitrión y de los jugadores -----
async function iniciarRonda() {
    const r = online.room;
    const uids = Object.keys(r.players || {});
    const cats = r.categories || [];
    if (uids.length < 3) throw new Error('Mínimo 3 jugadores.');
    if (!cats.length) throw new Error('Elegí al menos una categoría.');

    let word;
    if (cats.includes('Personalizadas')) {
        // Con "Personalizadas" la palabra sale solo de la lista que escribió el anfitrión.
        const lista = $('#onlineCustom').value.split(/[\n,]/).map(p => p.trim()).filter(Boolean);
        if (!lista.length) throw new Error('Escribí al menos una palabra personalizada.');
        word = { tipo: 'custom', nombre: choice(lista), imagen: '' };
    } else {
        state.selectedCategories = new Set(cats);
        const ok = await pickWord();
        if (!ok) return;
        word = state.currentWord;
    }

    const n = Math.max(1, Math.min(r.impostors || 1, uids.length - 1));
    const impostorIds = shuffleArr(uids).slice(0, n);

    const secrets = {};
    uids.forEach(u => {
        secrets[u] = impostorIds.includes(u)
            ? { impostor: true }
            : { impostor: false, word: wordName(word), img: (word && word.imagen) || '', tipo: (word && word.tipo) || '' };
    });
    // Datos de la ronda que necesita cualquier anfitrión (aunque cambie).
    secrets._meta = {
        impostorIds,
        word: wordName(word),
        img: (word && word.imagen) || '',
        tipo: (word && word.tipo) || '',
    };

    const alive = {};
    uids.forEach(u => { alive[u] = true; });

    await online.db.ref('secrets/' + online.code).set(secrets);
    await online.roomRef.update({ phase: 'reveal', round: Date.now(), alive, votes: null, result: null });
}

async function confirmarVoto() {
    const me = online.uid;
    const mio = (online.room.votes || {})[me];
    if (mio && mio.confirmed) return;             // ya confirmado: no se edita
    if (!online.pending) throw new Error('Elegí a quién votar o saltear.');
    await online.roomRef.child('votes/' + me).set({ target: online.pending, confirmed: true });
}

async function cerrarVotacion() {
    const r = online.room;
    const meta = (await online.db.ref('secrets/' + online.code + '/_meta').once('value')).val() || {};
    const impostorIds = meta.impostorIds || [];

    // Solo cuentan los votos confirmados
    const votosConfirmados = {};
    Object.entries(r.votes || {}).forEach(([voter, v]) => {
        if (v && v.confirmed) votosConfirmados[voter] = v.target;
    });

    const res = resolverVotacion(r.alive || {}, votosConfirmados, impostorIds);

    const players = r.players || {};
    const nombreDe = u => (players[u] && players[u].name) || '?';
    const update = {
        alive: res.aliveAfter,
        votes: null,
        phase: 'result',
        result: {
            accused: res.accused,
            accusedName: res.accused ? nombreDe(res.accused) : null,
            wasImpostor: res.wasImpostor,
            outcome: res.outcome,
            word: res.outcome ? (meta.word || '') : null,
            impostorNames: res.outcome === 'impostors' ? impostorIds.map(nombreDe) : null,
            aliveCount: Object.keys(res.aliveAfter).filter(u => res.aliveAfter[u]).length,
        },
    };
    if (res.outcome) {
        const ganadores = calcularGanadores(res.outcome, Object.keys(players), impostorIds);
        update.scores = sumarVictorias(r.scores, ganadores);
    }
    await online.roomRef.update(update);
}

// ----- Render -----
function renderOnline() {
    const r = online.room;
    if (!r) return;
    const body = $('#onlineBody');
    const me = online.uid;
    const players = r.players || {};
    const alive = r.alive || {};
    const pres = online.presence || {};
    const nombreDe = u => escapeHtml((players[u] && players[u].name) || '?');
    const etiqueta = u => (online.presenceLoaded && !pres[u]) ? ' <span class="muted">(desconectado)</span>' : '';
    const host = online.isHost;
    const esperando = '<p class="muted">Esperando al anfitrión…</p>';
    $('#onlineCustom').classList.toggle('hidden', !(host && r.phase === 'lobby' && (r.categories || []).includes('Personalizadas')));
    let html = '';

    if (r.phase === 'lobby') {
        const lista = Object.keys(players).map(u => `<span class="pill">${nombreDe(u)}${etiqueta(u)}${host && u !== me ? ` <button class="btn ghost" data-action="kick" data-value="${u}" style="min-height:0;padding:0 6px">✖</button>` : ''}</span>`).join(' ');
        const cats = (r.categories || []);
        const catBtns = [...Object.keys(wordPools), 'Personalizadas'].map(c => {
            const sel = cats.includes(c) ? ' selected' : '';
            return `<button class="btn ghost selectable${sel}" data-action="toggleCat" data-value="${escapeHtml(c)}" ${host ? '' : 'disabled'}>${escapeHtml(c)}</button>`;
        }).join(' ');
        const imp = [1, 2, 3].map(n => `<button class="btn ghost${(r.impostors || 1) === n ? ' selected' : ''}" data-action="setImp" data-value="${n}" ${host ? '' : 'disabled'}>${n}</button>`).join(' ');
        const marcador = Object.keys(players)
            .filter(u => (r.scores || {})[u])
            .map(u => `<span class="chip">${nombreDe(u)}: ${r.scores[u]} 🏆</span>`).join(' ');
        html = `
            <h3 class="title">Jugadores (${Object.keys(players).length})</h3>
            <div class="players">${lista}</div>
            ${marcador ? `<div class="spacer"></div><div class="row">${marcador}</div>` : ''}
            <div class="spacer"></div>
            <h3 class="title">Categorías</h3>
            <div class="row">${catBtns}</div>
            <div class="spacer"></div>
            <h3 class="title">Impostores</h3>
            <div class="row">${imp}</div>
            <div class="spacer"></div>
            ${host
                ? '<button class="btn primary" data-action="start">▶️ Iniciar ronda</button>'
                : esperando}`;
    }

    else if (r.phase === 'reveal') {
        let carta;
        if (!online.secret) {
            carta = '<p class="muted">Cargando tu rol…</p>';
        } else if (!online.revealed) {
            carta = `<p class="muted">Tocá para ver tu rol. Que nadie más mire la pantalla.</p>
                     <button class="btn primary" data-action="show">Mostrar</button>`;
        } else if (online.secret.impostor) {
            carta = `<div class="notice impostor-reveal"><div class="big">Sos el IMPOSTOR</div><p class="muted">Tu palabra es: ???</p></div>`;
        } else {
            const img = online.secret.img
                ? `<img src="${escapeHtml(online.secret.img)}" onerror="this.style.display='none'" alt="" style="width:120px;height:120px;object-fit:contain;display:block;margin:0 auto 8px;">`
                : '';
            carta = `<div class="notice">${img}<div>Tu palabra es: <strong>${escapeHtml(online.secret.word || '')}</strong></div></div>`;
        }
        html = `${carta}
            <div class="spacer"></div>
            ${host ? '<button class="btn warning" data-action="discuss">Pasar a discusión</button>' : esperando}`;
    }

    else if (r.phase === 'discuss') {
        const tiempo = r.timerEnd
            ? `<div class="big" id="timerTxt">${formatearTiempo(r.timerEnd - Date.now())}</div>`
            : '';
        html = `<h2 class="title">¡A debatir!</h2>
            <p class="muted">Hablen 1–3 minutos. Cuando estén listos, pasen a votar.</p>
            ${tiempo}
            <div class="spacer"></div>
            ${host ? `${r.timerEnd ? '' : '<button class="btn ghost" data-action="timer">⏱️ Empezar 2 minutos</button> '}<button class="btn primary" data-action="vote">🗳️ Ir a votar</button>` : esperando}`;
    }

    else if (r.phase === 'vote') {
        const votos = r.votes || {};
        const mio = votos[me];
        const vivos = Object.keys(alive).filter(u => alive[u]);
        const confirmados = vivos.filter(u => votos[u] && votos[u].confirmed).length;
        const pct = vivos.length ? Math.round(100 * confirmados / vivos.length) : 0;
        const progreso = `<p class="muted">Confirmaron ${confirmados} de ${vivos.length}</p><div class="barra"><div style="width:${pct}%"></div></div>`;

        if (!alive[me]) {
            html = `<p>Ya no estás en la partida. Esperá a que termine la votación.</p>${progreso}`;
        } else if (mio && mio.confirmed) {
            html = `<p><strong>Voto confirmado ✅</strong></p><p class="muted">No se puede cambiar. Esperando a los demás…</p>${progreso}`;
        } else {
            const pend = online.pending;
            const botones = vivos.filter(u => u !== me).map(u => {
                const sel = pend === u ? ' selected' : '';
                return `<button class="btn ghost selectable${sel}" data-action="pick" data-value="${u}">👤 ${nombreDe(u)}${etiqueta(u)}</button>`;
            }).join(' ');
            const saltar = `<button class="btn ghost selectable${pend === 'skip' ? ' selected' : ''}" data-action="pick" data-value="skip">⏭️ Saltar voto</button>`;
            html = `<div class="vote-instructions">Elijan a quién acusan:</div>
                <div class="spacer"></div>
                <div class="grid auto">${botones} ${saltar}</div>
                <div class="spacer"></div>
                <button class="btn success" data-action="confirm" ${pend ? '' : 'disabled'}>Confirmar voto</button>
                <p class="muted">Una vez confirmado no se puede cambiar.</p>
                ${progreso}`;
        }
    }

    else if (r.phase === 'result') {
        const res = r.result || {};
        if (online.sonadoRonda !== r.round) {
            online.sonadoRonda = r.round;
            sonar(res.accused ? 'expulsion' : 'fin');
        }
        let titulo;
        if (!res.accused) {
            titulo = '<div class="big">No expulsaron a nadie</div>';
        } else {
            const clase = res.wasImpostor ? 'impostor-reveal' : '';
            const veredicto = res.wasImpostor ? 'Era el IMPOSTOR.' : 'No era el impostor.';
            titulo = `<div class="notice expulsion-anim ${clase}"><div class="big">El grupo expulsó a ${escapeHtml(res.accusedName || '')}</div><p>${veredicto}</p></div>`;
        }
        let fin = '';
        if (res.outcome === 'crew') fin = '<p><strong>🏆 Ganan los tripulantes</strong></p>';
        if (res.outcome === 'impostors') fin = `<p><strong>🏴 Ganan los impostores</strong></p><p class="muted">Impostores: ${(res.impostorNames || []).map(escapeHtml).join(', ')}</p>`;
        const palabra = res.outcome && res.word ? `<p class="muted">Palabra de la ronda:</p><div class="big">${escapeHtml(res.word)}</div>` : '';
        const marcador = Object.keys(players)
            .filter(u => (r.scores || {})[u])
            .map(u => `<span class="chip">${nombreDe(u)}: ${r.scores[u]} 🏆</span>`).join(' ');
        html = `${titulo}
            <div class="spacer"></div>
            ${palabra}
            ${marcador ? `<div class="row">${marcador}</div><div class="spacer"></div>` : ''}
            ${fin}
            <div class="spacer"></div>
            ${host ? (res.outcome
                ? '<button class="btn primary" data-action="lobby">🔁 Nueva partida</button>'
                : '<button class="btn warning" data-action="discuss">Seguir jugando</button>')
                : esperando}`;
    }

    const espectador = !!r.alive && r.phase !== 'lobby' && alive[me] === false;
    if (espectador) html = '<div class="notice">👀 Modo espectador: ya no votás, pero podés seguir el chat y reaccionar.</div><div class="spacer"></div>' + html;
    body.innerHTML = html;
}

// ----- Chat y reacciones -----
const REACCIONES = ['👍', '😂', '😱', '🤔', '🎯'];

function iniciarSocial() {
    online.chatRef = online.roomRef.child('chat').limitToLast(50);
    online.chatHandler = s => renderChat(s.val());
    online.chatRef.on('value', online.chatHandler);
    online.reacRef = online.roomRef.child('reacciones').limitToLast(12);
    online.reacHandler = s => renderReacciones(s.val());
    online.reacRef.on('value', online.reacHandler);
    $('#onlineSocial').classList.remove('hidden');
}

function pararSocial() {
    if (online.chatRef && online.chatHandler) online.chatRef.off('value', online.chatHandler);
    if (online.reacRef && online.reacHandler) online.reacRef.off('value', online.reacHandler);
    online.chatRef = null;
    online.chatHandler = null;
    online.reacRef = null;
    online.reacHandler = null;
    $('#onlineSocial').classList.add('hidden');
}

function renderChat(datos) {
    const box = document.getElementById('chatMensajes');
    if (!box) return;
    const lista = Object.values(datos || {}).sort((a, b) => (a.at || 0) - (b.at || 0));
    box.innerHTML = lista.map(m => `<div><strong>${escapeHtml(m.n || '?')}:</strong> ${escapeHtml(m.t || '')}</div>`).join('')
        || '<span class="muted">Sin mensajes todavía.</span>';
    box.scrollTop = box.scrollHeight;
}

function renderReacciones(datos) {
    const box = document.getElementById('reaccionesVivas');
    if (!box) return;
    const ahora = Date.now();
    const recientes = Object.values(datos || {}).filter(x => ahora - (x.t || 0) < 15000).slice(-6);
    box.innerHTML = recientes.map(x => `<span class="chip">${escapeHtml(x.n || '?')} ${escapeHtml(x.e || '')}</span>`).join(' ');
}

function enviarReaccion(e) {
    if (!online.roomRef) return;
    online.roomRef.child('reacciones').push({ u: online.uid, n: online.name, e, t: Date.now() });
}

function enviarChat() {
    const input = document.getElementById('chatTexto');
    const texto = (input.value || '').trim();
    if (!texto || !online.roomRef) return;
    online.roomRef.child('chat').push({ u: online.uid, n: online.name, t: texto, at: Date.now() });
    input.value = '';
}

// ----- Eventos -----
function bindOnline() {
    $('#btnOnline').addEventListener('click', () => show('#screen-online'));
    $('#onlineBack').addEventListener('click', () => show('#screen-menu'));
    $('#onlineLeave').addEventListener('click', leaveOnline);

    $('#onlineCreate').addEventListener('click', () => runOnline(() => {
        const nombre = $('#onlineName').value.trim();
        if (!nombre) throw new Error('Escribí tu nombre.');
        return crearSala(nombre);
    }));

    $('#onlineJoin').addEventListener('click', () => runOnline(() => {
        const nombre = $('#onlineName').value.trim();
        const code = $('#onlineCode').value.trim().toUpperCase();
        if (!nombre) throw new Error('Escribí tu nombre.');
        if (!code) throw new Error('Escribí el código de la sala.');
        return unirseSala(code, nombre);
    }));

    document.getElementById('reacciones').innerHTML = REACCIONES.map(e => `<button class="btn ghost" data-emoji="${e}">${e}</button>`).join(' ');
    document.getElementById('reacciones').addEventListener('click', ev => {
        const b = ev.target.closest('[data-emoji]');
        if (b) enviarReaccion(b.dataset.emoji);
    });
    document.getElementById('chatEnviar').addEventListener('click', enviarChat);
    document.getElementById('chatTexto').addEventListener('keydown', ev => { if (ev.key === 'Enter') enviarChat(); });
    document.getElementById('onlineCopy').addEventListener('click', async () => {
        if (!online.code) return;
        const link = location.origin + location.pathname + '?sala=' + online.code;
        try { await navigator.clipboard.writeText(link); alert('Link copiado:\n' + link); }
        catch (e) { prompt('Copiá este link:', link); }
    });

    $('#onlineBody').addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn || btn.disabled) return;
        const v = btn.dataset.value;
        const r = online.roomRef;
        const actions = {
            toggleCat: () => {
                const cats = new Set(online.room.categories || []);
                cats.has(v) ? cats.delete(v) : cats.add(v);
                return r.update({ categories: [...cats] });
            },
            setImp: () => r.update({ impostors: parseInt(v, 10) }),
            start: () => runOnline(iniciarRonda),
            show: () => { online.revealed = true; renderOnline(); },
            discuss: () => r.update({ phase: 'discuss', timerEnd: null }),
            timer: () => r.update({ timerEnd: Date.now() + 120000 }),
            vote: () => r.update({ phase: 'vote', votes: null, timerEnd: null }),
            pick: () => { online.pending = v; renderOnline(); },
            confirm: () => runOnline(confirmarVoto),
            kick: () => r.child('players/' + v).remove(),
            lobby: () => r.update({ phase: 'lobby', alive: null, result: null, votes: null }),
        };
        const fn = actions[btn.dataset.action];
        if (fn) fn();
    });
}

async function runOnline(fn) {
    try {
        await fn();
    } catch (err) {
        alert(err.message || String(err));
    }
}

// Si la página se recarga, vuelve a entrar sola a la sala de esta pestaña.
async function reconectarSiCorresponde() {
    const param = new URLSearchParams(location.search).get('sala');
    if (param) {
        show('#screen-online');
        $('#onlineCode').value = param.toUpperCase();
        return;
    }
    let guardado = null;
    try { guardado = JSON.parse(sessionStorage.getItem(SESION_KEY) || 'null'); } catch (e) { guardado = null; }
    if (!guardado || !onlineConfigured()) return;
    try {
        await initOnline();
        const room = (await online.db.ref('rooms/' + guardado.code).once('value')).val();
        if (!room || !room.players || !room.players[online.uid]) {
            sessionStorage.removeItem(SESION_KEY);
            return;
        }
        online.name = guardado.name || '';
        show('#screen-online');
        attachRoom(guardado.code);
    } catch (e) { /* sin conexión: el jugador vuelve a entrar con el código */ }
}

setInterval(() => {
    const r = online.room;
    if (!r || r.phase !== 'discuss' || !r.timerEnd) return;
    const restante = r.timerEnd - Date.now();
    const el = document.getElementById('timerTxt');
    if (el) el.textContent = formatearTiempo(restante);
    if (restante <= 0 && online.finSonadoPara !== r.timerEnd) {
        online.finSonadoPara = r.timerEnd;
        sonar('fin');
    }
}, 1000);

bindOnline();
reconectarSiCorresponde();
