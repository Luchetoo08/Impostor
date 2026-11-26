# Impostor

Juego de deducción para jugar en grupo. Hay un impostor que no conoce la palabra; el resto la conoce y tiene que descubrirlo.

## Cómo jugar (local, en un solo dispositivo)

1. Agregá entre 3 y 16 jugadores.
2. Elegí una o varias categorías y cuántos impostores habrá.
3. Tocá **Iniciar ronda**. Cada jugador toca **Mostrar** para ver su rol, de a uno.
4. Discutan y después voten. Si se expulsa al impostor, ganan los tripulantes.

## Modo online

Cada jugador usa su propio celular o navegador.

1. El anfitrión toca **Jugar online**, escribe su nombre y crea la sala. Aparece un código de 4 letras.
2. Los demás entran con el código.
3. El anfitrión elige categorías e inicia la ronda.
4. Cada jugador ve su rol en su propio dispositivo.
5. El anfitrión pasa a discusión (puede iniciar un temporizador de 2 minutos) y después a votación.
6. Cada jugador vota y confirma. Cuando votaron todos los conectados, se muestra el resultado solo.

Si el anfitrión se desconecta, la sala pasa al primer jugador conectado.

## Categorías

- **Clubes ARG / Clubes Mundo:** equipos con su escudo (`clubes.js`).
- **Jugadores ARG / Jugadores Mundo:** futbolistas con foto (`datos.js`).
- **Clash Royale:** cartas con imagen (`datos.js`).
- **CESD, Leyendas, Países:** palabras de texto (`script.js`).
- **Personalizadas (solo online):** el anfitrión escribe sus propias palabras.

## Estructura del proyecto

| Archivo | Qué hace |
|---|---|
| `index.html` | Pantallas del juego |
| `style.css` | Estilo visual |
| `script.js` | Juego local y palabras |
| `online.js` | Modo online (salas, votación, marcador) |
| `clubes.js` | Lista de clubes y escudos |
| `datos.js` | Jugadores y cartas con sus imágenes |
| `firebase-config.js` | Datos del proyecto de Firebase |
| `firebase-rules.json` | Reglas de seguridad de la base de datos |

## Configurar el modo online (Firebase)

1. Creá un proyecto en [Firebase](https://console.firebase.google.com) y registrá una app web.
2. Copiá sus datos en `firebase-config.js`.
3. Activá **Realtime Database** y **Authentication > Anónimo**.
4. En **Realtime Database > Reglas**, pegá el contenido de `firebase-rules.json` y publicalo.

Los datos de `firebase-config.js` identifican el proyecto y no son secretos. La seguridad la dan las reglas.

## Publicarlo

El juego es estático: alcanza con subir la carpeta a cualquier hosting de archivos estáticos, por ejemplo Cloudflare Pages, Netlify o GitHub Pages.
