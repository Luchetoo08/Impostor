// ====== Clubes ======
// Nombres de la lista. "busqueda" es el nombre que usa TheSportsDB
// (https://www.thesportsdb.com) para encontrar el escudo (strBadge).
// El escudo se pide a la API solo cuando sale el club en una ronda.

const CLUBES_MUNDO = [
    { nombre: "Real Madrid", busqueda: "Real Madrid", escudo: "https://r2.thesportsdb.com/images/media/team/badge/vwvwrw1473502969.png" },
    { nombre: "FC Barcelona", busqueda: "Barcelona", escudo: "https://r2.thesportsdb.com/images/media/team/badge/wq9sir1639406443.png" },
    { nombre: "Atlético de Madrid", busqueda: "Atlético Madrid", escudo: "https://r2.thesportsdb.com/images/media/team/badge/0ulh3q1719984315.png" },
    { nombre: "Manchester United", busqueda: "Manchester United", escudo: "https://r2.thesportsdb.com/images/media/team/badge/xzqdr11517660252.png" },
    { nombre: "Manchester City", busqueda: "Manchester City", escudo: "https://r2.thesportsdb.com/images/media/team/badge/vwpvry1467462651.png" },
    { nombre: "Liverpool", busqueda: "Liverpool", escudo: "https://r2.thesportsdb.com/images/media/team/badge/kfaher1737969724.png" },
    { nombre: "Chelsea", busqueda: "Chelsea", escudo: "https://r2.thesportsdb.com/images/media/team/badge/pbf4ul1782638263.png" },
    { nombre: "Arsenal", busqueda: "Arsenal", escudo: "https://r2.thesportsdb.com/images/media/team/badge/uyhbfe1612467038.png" },
    { nombre: "Tottenham Hotspur", busqueda: "Tottenham", escudo: "https://r2.thesportsdb.com/images/media/team/badge/3dhd0j1605371995.png" },
    { nombre: "Bayern Múnich", busqueda: "Bayern Munich", escudo: "https://r2.thesportsdb.com/images/media/team/badge/01ogkh1716960412.png" },
    { nombre: "Borussia Dortmund", busqueda: "Borussia Dortmund", escudo: "https://r2.thesportsdb.com/images/media/team/badge/tqo8ge1716960353.png" },
    { nombre: "Bayer Leverkusen", busqueda: "Bayer Leverkusen", escudo: "https://r2.thesportsdb.com/images/media/team/badge/3x9k851726760113.png" },
    { nombre: "Juventus", busqueda: "Juventus", escudo: "https://r2.thesportsdb.com/images/media/team/badge/uxf0gr1742983727.png" },
    { nombre: "AC Milan", busqueda: "AC Milan", escudo: "https://r2.thesportsdb.com/images/media/team/badge/wvspur1448806617.png" },
    { nombre: "Inter de Milán", busqueda: "Inter Milan", escudo: "https://r2.thesportsdb.com/images/media/team/badge/ryhu6d1617113103.png" },
    { nombre: "Napoli", busqueda: "Napoli", escudo: "https://r2.thesportsdb.com/images/media/team/badge/l8qyxv1742982541.png" },
    { nombre: "Paris Saint-Germain", busqueda: "Paris Saint-Germain", escudo: "https://r2.thesportsdb.com/images/media/team/badge/has8b01763050866.png" },
    { nombre: "Olympique de Marsella", busqueda: "Marseille", escudo: "https://r2.thesportsdb.com/images/media/team/badge/c6bazh1779212287.png" },
    { nombre: "Ajax", busqueda: "Ajax", escudo: "https://r2.thesportsdb.com/images/media/team/badge/zg9tii1755495289.png" },
    { nombre: "PSV Eindhoven", busqueda: "PSV Eindhoven", escudo: "https://r2.thesportsdb.com/images/media/team/badge/xfsz6i1721297428.png" },
    { nombre: "Benfica", busqueda: "Benfica", escudo: "https://r2.thesportsdb.com/images/media/team/badge/s5kxf01794325225.png" },
    { nombre: "FC Porto", busqueda: "Porto", escudo: "https://r2.thesportsdb.com/images/media/team/badge/xu47rb1628855600.png" },
    { nombre: "Sporting CP", busqueda: "Sporting CP", escudo: "https://r2.thesportsdb.com/images/media/team/badge/5hiuk71783137875.png" },
    { nombre: "Celtic", busqueda: "Celtic", escudo: "https://r2.thesportsdb.com/images/media/team/badge/3uv1641758780002.png" },
    { nombre: "Galatasaray", busqueda: "Galatasaray", escudo: "https://r2.thesportsdb.com/images/media/team/badge/io7jk21767941298.png" },
    { nombre: "Flamengo", busqueda: "Flamengo", escudo: "https://r2.thesportsdb.com/images/media/team/badge/syptwx1473538074.png" },
    { nombre: "Palmeiras", busqueda: "Palmeiras", escudo: "https://r2.thesportsdb.com/images/media/team/badge/vsqwqp1473538105.png" },
    { nombre: "Santos", busqueda: "Santos", escudo: "https://r2.thesportsdb.com/images/media/team/badge/j8xk9g1679447486.png" },
    { nombre: "Corinthians", busqueda: "Corinthians", escudo: "https://r2.thesportsdb.com/images/media/team/badge/vvuvps1473538042.png" },
    { nombre: "Club América", busqueda: "América", escudo: "https://r2.thesportsdb.com/images/media/team/badge/amy1xs1581857392.png" }
];

const CLUBES_ARG = [
    { nombre: "Aldosivi", busqueda: "Aldosivi", escudo: "https://r2.thesportsdb.com/images/media/team/badge/nqrjqb1517767667.png" },
    { nombre: "Argentinos Juniors", busqueda: "Argentinos Juniors", escudo: "https://r2.thesportsdb.com/images/media/team/badge/uqfjuo1769234850.png" },
    { nombre: "Atlético Tucumán", busqueda: "Atlético Tucumán", escudo: "https://r2.thesportsdb.com/images/media/team/badge/m5i2q21775755577.png" },
    { nombre: "Banfield", busqueda: "Banfield", escudo: "https://r2.thesportsdb.com/images/media/team/badge/c2ea011775756104.png" },
    { nombre: "Barracas Central", busqueda: "Barracas Central", escudo: "https://r2.thesportsdb.com/images/media/team/badge/rbkjba1707458543.png" },
    { nombre: "Belgrano", busqueda: "Belgrano", escudo: "https://r2.thesportsdb.com/images/media/team/badge/0twgzi1517768087.png" },
    { nombre: "Boca Juniors", busqueda: "Boca Juniors", escudo: "https://r2.thesportsdb.com/images/media/team/badge/bm7krb1775741582.png" },
    { nombre: "Central Córdoba", busqueda: "Central Córdoba de Santiago del Estero", escudo: "https://r2.thesportsdb.com/images/media/team/badge/d62xkc1576101576.png" },
    { nombre: "Defensa y Justicia", busqueda: "Defensa y Justicia", escudo: "https://r2.thesportsdb.com/images/media/team/badge/3guvlh1775778978.png" },
    { nombre: "Deportivo Riestra", busqueda: "Deportivo Riestra", escudo: "https://r2.thesportsdb.com/images/media/team/badge/332h0l1578824392.png" },
    { nombre: "Estudiantes de La Plata", busqueda: "Estudiantes de La Plata", escudo: "https://r2.thesportsdb.com/images/media/team/badge/pf08dq1760634366.png" },
    { nombre: "Estudiantes de Río Cuarto", busqueda: "Estudiantes de Río Cuarto", escudo: "https://r2.thesportsdb.com/images/media/team/badge/391thp1775793121.png" },
    { nombre: "Gimnasia de La Plata", busqueda: "Gimnasia y Esgrima de La Plata", escudo: "https://r2.thesportsdb.com/images/media/team/badge/dtqto61775838814.png" },
    { nombre: "Godoy Cruz", busqueda: "Godoy Cruz", escudo: "https://r2.thesportsdb.com/images/media/team/badge/n5cud21794092197.png" },
    { nombre: "Huracán", busqueda: "Huracán", escudo: "https://r2.thesportsdb.com/images/media/team/badge/kppi2b1775776550.png" },
    { nombre: "Independiente", busqueda: "Independiente", escudo: "https://r2.thesportsdb.com/images/media/team/badge/eki4nd1580842605.png" },
    { nombre: "Independiente Rivadavia", busqueda: "Independiente Rivadavia", escudo: "https://r2.thesportsdb.com/images/media/team/badge/qgzi2b1769406125.png" },
    { nombre: "Instituto", busqueda: "Instituto", escudo: "https://r2.thesportsdb.com/images/media/team/badge/jup59w1578825794.png" },
    { nombre: "Lanús", busqueda: "Lanús", escudo: "https://r2.thesportsdb.com/images/media/team/badge/ddty0w1769146364.png" },
    { nombre: "Newell's Old Boys", busqueda: "Newell's Old Boys", escudo: "https://r2.thesportsdb.com/images/media/team/badge/23aftf1580842633.png" },
    { nombre: "Platense", busqueda: "Platense", escudo: "https://r2.thesportsdb.com/images/media/team/badge/lbs14n1769317149.png" },
    { nombre: "Racing Club", busqueda: "Racing Club", escudo: "https://r2.thesportsdb.com/images/media/team/badge/vi4mu41695734959.png" },
    { nombre: "River Plate", busqueda: "River Plate", escudo: "https://r2.thesportsdb.com/images/media/team/badge/03dmi31645539717.png" },
    { nombre: "Rosario Central", busqueda: "Rosario Central", escudo: "https://r2.thesportsdb.com/images/media/team/badge/y6q1ds1769660256.png" },
    { nombre: "San Lorenzo", busqueda: "San Lorenzo", escudo: "https://r2.thesportsdb.com/images/media/team/badge/37wke41775741605.png" },
    { nombre: "Sarmiento", busqueda: "Sarmiento", escudo: "https://r2.thesportsdb.com/images/media/team/badge/xxofu71677634191.png" },
    { nombre: "Talleres", busqueda: "Talleres de Córdoba", escudo: "https://r2.thesportsdb.com/images/media/team/badge/7hum2t1769310938.png" },
    { nombre: "Tigre", busqueda: "Tigre", escudo: "https://r2.thesportsdb.com/images/media/team/badge/krryg71765858882.png" },
    { nombre: "Unión", busqueda: "Unión", escudo: "https://r2.thesportsdb.com/images/media/team/badge/btnx6q1734587495.png" },
    { nombre: "Vélez Sarsfield", busqueda: "Vélez Sarsfield", escudo: "https://r2.thesportsdb.com/images/media/team/badge/jo98m71517769587.png" }
];

// Escudo desde TheSportsDB (con caché en localStorage). Devuelve "" si falla.
async function getEscudo(busqueda) {
    const key = 'escudo:' + busqueda;
    const cached = localStorage.getItem(key);
    if (cached) return cached;
    try {
        const r = await fetch('https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=' + encodeURIComponent(busqueda));
        const j = await r.json();
        const t = (j.teams || []).find(x => x.strSport === 'Soccer' && x.strBadge);
        if (t) {
            localStorage.setItem(key, t.strBadge);
            return t.strBadge;
        }
    } catch (e) { /* sin conexión o límite de la API: se muestra solo el nombre */ }
    return '';
}
