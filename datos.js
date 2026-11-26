// ====== Datos locales (antes venían de MockAPI) ======
// Jugadores y cartas con su imagen. Se generó una sola vez desde la API.

const JUGADORES_ARG = [
 {
  "nombre": "Emiliano Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/dibu.png"
 },
 {
  "nombre": "Franco Armani",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/armani.png"
 },
 {
  "nombre": "Agustin Rossi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/rossi.png"
 },
 {
  "nombre": "Guido Herrera",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/herrera.png"
 },
 {
  "nombre": "Facundo Cambeses",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/cambeses.png"
 },
 {
  "nombre": "Sergio Romero",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/chiquito.png"
 },
 {
  "nombre": "Marcos Acuña",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/acuña.png"
 },
 {
  "nombre": "Nicolas Tagliafico",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/tagliafico.png"
 },
 {
  "nombre": "Valentin Barco",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/barco.png"
 },
 {
  "nombre": "Gonzalo Montiel",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/montiel.png"
 },
 {
  "nombre": "Nahuel Molina",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/molina.png"
 },
 {
  "nombre": "Agustin Giay",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/giay.png"
 },
 {
  "nombre": "Cristian Romero",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/cuti.png"
 },
 {
  "nombre": "Nicolas Otamendi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/otamendi.png"
 },
 {
  "nombre": "Lisandro Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/licha.png"
 },
 {
  "nombre": "German Pezzella",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/pezzella.png"
 },
 {
  "nombre": "Lucas Martinez Quarta",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/martinez%20quarta.png"
 },
 {
  "nombre": "Marcos Rojo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/rojo.png"
 },
 {
  "nombre": "Enzo Fernandez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/enzofernandez.png"
 },
 {
  "nombre": "Enzo Perez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/enzoperez.png"
 },
 {
  "nombre": "Leandro Paredes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/paredes.png"
 },
 {
  "nombre": "Rodrigo De Paul",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/depaul.png"
 },
 {
  "nombre": "Exequiel Palacios",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/palacios.png"
 },
 {
  "nombre": "Guido Rodriguez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/guidorodriguez.png"
 },
 {
  "nombre": "Alexis Mac Allister",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/macallister.png"
 },
 {
  "nombre": "Alan Varela",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/varela.png"
 },
 {
  "nombre": "Thiago Almada",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/almada.png"
 },
 {
  "nombre": "Ezequiel Fernandez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/equifernandez.png"
 },
 {
  "nombre": "Angel Di Maria",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/dimaria.png"
 },
 {
  "nombre": "Nicolas Gonzalez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/nicogonzalez.png"
 },
 {
  "nombre": "Matias Soule",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/matiassoule.png"
 },
 {
  "nombre": "Pablo Solari",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/solari.png"
 },
 {
  "nombre": "Gonzalo Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/pity.png"
 },
 {
  "nombre": "Alan Velasco",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/velasco.png"
 },
 {
  "nombre": "Lionel Messi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/messi.png"
 },
 {
  "nombre": "Lautaro Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/lautaro.png"
 },
 {
  "nombre": "Julian Alvarez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/julian.png"
 },
 {
  "nombre": "Paulo Dybala",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/dybala.png"
 },
 {
  "nombre": "Mauro Icardi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/icardi.png"
 },
 {
  "nombre": "Facundo Colidio",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/colidio.png"
 },
 {
  "nombre": "Exequiel Zeballos",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/zeballos.png"
 },
 {
  "nombre": "Lautaro Rivero",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/rivero.png"
 },
 {
  "nombre": "Maxi Salas",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/salas.png"
 },
 {
  "nombre": "Sebastian Driussi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/driussi.png"
 },
 {
  "nombre": "Agustin Marchesin",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/marchesin.png"
 },
 {
  "nombre": "Nico Paz",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/nicopaz.png"
 },
 {
  "nombre": "Gianluca Prestianni",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/prestianni.png"
 },
 {
  "nombre": "Joaquin Panichelli",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/panichelli.png"
 },
 {
  "nombre": "Adrian Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/maravilla.png"
 },
 {
  "nombre": "Maher Carrizo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-arg/main/maher.png"
 }
];

const JUGADORES_MUNDO = [
 {
  "nombre": "Gianluigi Donnarumma",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/donnaruma.png"
 },
 {
  "nombre": "Alisson Becker",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/alisson.png"
 },
 {
  "nombre": "Thibaut Courtois",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/courtois.png"
 },
 {
  "nombre": "Marc-Andre ter Stegen",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/terstegen.png"
 },
 {
  "nombre": "Jan Oblak",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/oblak.png"
 },
 {
  "nombre": "Mike Maignan",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/maignan.png"
 },
 {
  "nombre": "Keylor Navas",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/navas.png"
 },
 {
  "nombre": "Andre Onana",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/onana.png"
 },
 {
  "nombre": "Virgil van Dijk",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/vandijk.png"
 },
 {
  "nombre": "Ruben Dias",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/rubendias.png"
 },
 {
  "nombre": "Marquinhos",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/marquinhos.png"
 },
 {
  "nombre": "Eder Militao",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/militao.png"
 },
 {
  "nombre": "Ronald Araujo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/araujo.png"
 },
 {
  "nombre": "Theo Hernandez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/theohernandez.png"
 },
 {
  "nombre": "Federico Dimarco",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/dimarco.png"
 },
 {
  "nombre": "Achraf Hakimi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/hakimi.png"
 },
 {
  "nombre": "Trent Alexander-Arnold",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/arnold.png"
 },
 {
  "nombre": "Andrew Robertson",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/robertson.png"
 },
 {
  "nombre": "Reece James",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/james.png"
 },
 {
  "nombre": "Nuno Mendes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/nunomendes.png"
 },
 {
  "nombre": "Marcos Acuña",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/acuña.png"
 },
 {
  "nombre": "Lisandro Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/licha.png"
 },
 {
  "nombre": "Jeremie Frimpong",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/frimpong.png"
 },
 {
  "nombre": "Pau Cubarsi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/cubarsi.png"
 },
 {
  "nombre": "Rodri Hernandez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/rodri.png"
 },
 {
  "nombre": "Frenkie De Jong",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/dejong.png"
 },
 {
  "nombre": "Joshua Kimmich",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/kimmich.png"
 },
 {
  "nombre": "Declan Rice",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/rice.png"
 },
 {
  "nombre": "Bernardo Silva",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/bernardo.png"
 },
 {
  "nombre": "Bruno Fernandes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/brunofernandes.png"
 },
 {
  "nombre": "Casemiro",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/casemiro.png"
 },
 {
  "nombre": "N Golo Kante",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/kante.png"
 },
 {
  "nombre": "Jamal Musiala",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/musiala.png"
 },
 {
  "nombre": "Nicolo Barella",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/barella.png"
 },
 {
  "nombre": "Federico Valverde",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/valverde.png"
 },
 {
  "nombre": "Alexis Mac Allister",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/alexis.png"
 },
 {
  "nombre": "Leandro Paredes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/paredes.png"
 },
 {
  "nombre": "Eduardo Camavinga",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/camavinga.png"
 },
 {
  "nombre": "Aurelien Tchouameni",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/tchouameni.png"
 },
 {
  "nombre": "Bruno Guimaraes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/guimaraes.png"
 },
 {
  "nombre": "Vitinha",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/vitinha.png"
 },
 {
  "nombre": "Dani Olmo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/daniolmo.png"
 },
 {
  "nombre": "Kevin Castaño",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/castaño.png"
 },
 {
  "nombre": "Lionel Messi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/messi.png"
 },
 {
  "nombre": "Neymar Jr",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/neymar.png"
 },
 {
  "nombre": "Vinicius Junior",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/vini.png"
 },
 {
  "nombre": "Raphinha",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/raphinha.png"
 },
 {
  "nombre": "Lamine Yamal",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/lamine.png"
 },
 {
  "nombre": "Bukayo Saka",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/saka.png"
 },
 {
  "nombre": "Martin Odegaard",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/odegaard.png"
 },
 {
  "nombre": "Jude Bellingham",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/beliingham.png"
 },
 {
  "nombre": "Ousmane Dembele",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/dembele.png"
 },
 {
  "nombre": "Khvicha Kvaratskhelia",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/kvaratskhelia.png"
 },
 {
  "nombre": "Luis Diaz",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/luisdiaz.png"
 },
 {
  "nombre": "Kingsley Coman",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/coman.png"
 },
 {
  "nombre": "Serge Gnabry",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/gnabry.png"
 },
 {
  "nombre": "Leroy Sane",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/sane.png"
 },
 {
  "nombre": "Phil Foden",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/foden.png"
 },
 {
  "nombre": "Florian Wirtz",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/wirtz.png"
 },
 {
  "nombre": "Kai Havertz",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/havertz.png"
 },
 {
  "nombre": "Gabriel Martinelli",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/martinelli.png"
 },
 {
  "nombre": "Marco Reus",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/reus.png"
 },
 {
  "nombre": "Dominik Szoboszlai",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/szoboszlai.png"
 },
 {
  "nombre": "Gavi",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/gavi.png"
 },
 {
  "nombre": "Nico Williams",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/nicowilliams.png"
 },
 {
  "nombre": "Alejandro Garnacho",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/garnacho.png"
 },
 {
  "nombre": "Christian Pulisic",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/pulisic.png"
 },
 {
  "nombre": "Jeremy Doku",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/doku.png"
 },
 {
  "nombre": "Ferran Torres",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/ferran.png"
 },
 {
  "nombre": "Cole Palmer",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/palmer.png"
 },
 {
  "nombre": "Arda Guler",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/guler.png"
 },
 {
  "nombre": "Pedri",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/pedri.png"
 },
 {
  "nombre": "Angel Di Maria",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/dimaria.png"
 },
 {
  "nombre": "Kylian Mbappe",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/mbappe.png"
 },
 {
  "nombre": "Erling Haaland",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/haaland.png"
 },
 {
  "nombre": "Harry Kane",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/kane.png"
 },
 {
  "nombre": "Mohamed Salah",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/salah.png"
 },
 {
  "nombre": "Robert Lewandowski",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/lewandowski.png"
 },
 {
  "nombre": "Cristiano Ronaldo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/ronaldo.png"
 },
 {
  "nombre": "Karim Benzema",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/benzema.png"
 },
 {
  "nombre": "Victor Osimhen",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/osimhen.png"
 },
 {
  "nombre": "Riyad Mahrez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/mahrez.png"
 },
 {
  "nombre": "Julian Alvarez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/alvarez.png"
 },
 {
  "nombre": "Lautaro Martinez",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/lautaro.png"
 },
 {
  "nombre": "Paulo Dybala",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/dybala.png"
 },
 {
  "nombre": "Rodrygo Goes",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/rodrygo.png"
 },
 {
  "nombre": "De Bruyne",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/debruyne.png"
 },
 {
  "nombre": "Alexander Isak",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/isak.png"
 },
 {
  "nombre": "Gabriel Jesus",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/gabrieljesus.png"
 },
 {
  "nombre": "Marcus Rashford",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/rashford.png"
 },
 {
  "nombre": "Son Heung-min",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/son.png"
 },
 {
  "nombre": "Viktor Gyokeres",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/gyokeres.png"
 },
 {
  "nombre": "Miguel Merentiel",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/merentiel.png"
 },
 {
  "nombre": "Miguel Borja",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/borja.png"
 },
 {
  "nombre": "Edinson Cavani",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/cavani.png"
 },
 {
  "nombre": "Moisés Caicedo",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/caicedo.png"
 },
 {
  "nombre": "Dusan Vlahovic",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/vlahovic.png"
 },
 {
  "nombre": "Jules Koundé",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/kounde.png"
 },
 {
  "nombre": "Antoine Griezmann",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/griezmann.png"
 },
 {
  "nombre": "Rafael Leao",
  "imagen": "https://raw.githubusercontent.com/Luchetoo08/jugadores-mundo/main/leao.png"
 }
];

const CARTAS_CLASH = [
 {
  "nombre": "Esqueletos",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/skeletons.png"
 },
 {
  "nombre": "Espíritu de Fuego",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/fire-spirit.png"
 },
 {
  "nombre": "Espíritu Eléctrico",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/electro-spirit.png"
 },
 {
  "nombre": "Espíritu de Hielo",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/ice-spirit.png"
 },
 {
  "nombre": "Duendes",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblins.png"
 },
 {
  "nombre": "Duendes con Lanza",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/spear-goblins.png"
 },
 {
  "nombre": "Bombardero",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/bomber.png"
 },
 {
  "nombre": "Murciélagos",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/bats.png"
 },
 {
  "nombre": "Descarga",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/zap.png"
 },
 {
  "nombre": "Bola de Nieve",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/giant-snowball.png"
 },
 {
  "nombre": "Berserker",
  "rareza": "Común",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/berserker.png"
 },
 {
  "nombre": "Caballero",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/knight.png"
 },
 {
  "nombre": "Arqueras",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/archers.png"
 },
 {
  "nombre": "Esbirros",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/minions.png"
 },
 {
  "nombre": "Flechas",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/arrows.png"
 },
 {
  "nombre": "Cañón",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/cannon.png"
 },
 {
  "nombre": "Pandilla de Duendes",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-gang.png"
 },
 {
  "nombre": "Barril de Esqueletos",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/skeleton-barrel.png"
 },
 {
  "nombre": "Lanzafuegos",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/firecracker.png"
 },
 {
  "nombre": "Paquete Real",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/royal-delivery.png"
 },
 {
  "nombre": "Dragones Esqueleto",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/skeleton-dragons.png"
 },
 {
  "nombre": "Mortero",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mortar.png"
 },
 {
  "nombre": "Torre Tesla",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/tesla.png"
 },
 {
  "nombre": "Bárbaros",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/barbarians.png"
 },
 {
  "nombre": "Horda de Esbirros",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/minion-horde.png"
 },
 {
  "nombre": "Pillos",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/rascals.png"
 },
 {
  "nombre": "Gigante Noble",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/royal-giant.png"
 },
 {
  "nombre": "Bárbaros de Élite",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/elite-barbarians.png"
 },
 {
  "nombre": "Reclutas Reales",
  "rareza": "Común",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/royal-recruits.png"
 },
 {
  "nombre": "Trío de Mosqueteras",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/three-musketeers.png"
 },
 {
  "nombre": "Recolector de Elixir",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/elixir-collector.png"
 },
 {
  "nombre": "Choza de Bárbaros",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/barbarian-hut.png"
 },
 {
  "nombre": "Cohete",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/rocket.png"
 },
 {
  "nombre": "Torre Infernal",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/inferno-tower.png"
 },
 {
  "nombre": "Mago",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/wizard.png"
 },
 {
  "nombre": "Gigante",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/giant.png"
 },
 {
  "nombre": "Demoledor Duende",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-cage.png"
 },
 {
  "nombre": "Horno",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/furnace.png"
 },
 {
  "nombre": "Zappies",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/zappies.png"
 },
 {
  "nombre": "Curandera",
  "rareza": "Especial",
  "imagen": "https://github.com/RoyaleAPI/cr-api-assets/blob/master/cards/battle-healer.png?raw=true"
 },
 {
  "nombre": "Máquina Voladora",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/flying-machine.png"
 },
 {
  "nombre": "Montapuercos",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/hog-rider.png"
 },
 {
  "nombre": "Torre Bombardera",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/bomb-tower.png"
 },
 {
  "nombre": "Ariete de Batalla",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/battle-ram.png"
 },
 {
  "nombre": "Valquiria",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/valkyrie.png"
 },
 {
  "nombre": "Bola de Fuego",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/fireball.png"
 },
 {
  "nombre": "Jaula del Forzudo",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-cage.png"
 },
 {
  "nombre": "Choza de Duendes",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-hut.png"
 },
 {
  "nombre": "Mini P.E.K.K.A.",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mini-pekka.png"
 },
 {
  "nombre": "Mosquetera",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/musketeer.png"
 },
 {
  "nombre": "Gólem de Elixir",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/elixir-golem.png"
 },
 {
  "nombre": "Terremoto",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/earthquake.png"
 },
 {
  "nombre": "Duende Lanzadardos",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/dart-goblin.png"
 },
 {
  "nombre": "Megaesbirro",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mega-minion.png"
 },
 {
  "nombre": "Lápida",
  "rareza": "Especial",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/tombstone.png"
 },
 {
  "nombre": "Espejo",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mirror.png"
 },
 {
  "nombre": "Barril de Bárbaros",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/barbarian-barrel.png"
 },
 {
  "nombre": "Rompemuros",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/wall-breakers.png"
 },
 {
  "nombre": "Furia",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/rage.png"
 },
 {
  "nombre": "Maldición Duende",
  "rareza": "Épica",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/goblin-curse.png"
 },
 {
  "nombre": "Ejército de Esqueletos",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/skeleton-army.png"
 },
 {
  "nombre": "Guardias",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/guards.png"
 },
 {
  "nombre": "Barril de Duendes",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-barrel.png"
 },
 {
  "nombre": "Enredaderas",
  "rareza": "Épica",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/vines.png"
 },
 {
  "nombre": "Tornado",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/tornado.png"
 },
 {
  "nombre": "Clon",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/clone.png"
 },
 {
  "nombre": "Vacío",
  "rareza": "Épica",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/void.png"
 },
 {
  "nombre": "Bebé Dragón",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/baby-dragon.png"
 },
 {
  "nombre": "Príncipe Oscuro",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/dark-prince.png"
 },
 {
  "nombre": "Hielo",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/freeze.png"
 },
 {
  "nombre": "Gigante Rúnica",
  "rareza": "Épica",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/rune-giant.png"
 },
 {
  "nombre": "Veneno",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/poison.png"
 },
 {
  "nombre": "Cazador",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/hunter.png"
 },
 {
  "nombre": "Excavadora",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-drill.png"
 },
 {
  "nombre": "Bruja",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/witch.png"
 },
 {
  "nombre": "Globo Bombástico",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/balloon.png"
 },
 {
  "nombre": "Príncipe",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/prince.png"
 },
 {
  "nombre": "Lanzarrocas",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/bowler.png"
 },
 {
  "nombre": "Verdugo",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/executioner.png"
 },
 {
  "nombre": "Cañón con Ruedas",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/cannon-cart.png"
 },
 {
  "nombre": "Esqueleto Gigante",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/giant-skeleton.png"
 },
 {
  "nombre": "Rayo",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/lightning.png"
 },
 {
  "nombre": "Duende Gigante",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/goblin-giant.png"
 },
 {
  "nombre": "Ballesta",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/x-bow.png"
 },
 {
  "nombre": "P.E.K.K.A.",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/pekka.png"
 },
 {
  "nombre": "Gigante Eléctrico",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/electro-giant.png"
 },
 {
  "nombre": "Gólem",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/golem.png"
 },
 {
  "nombre": "Dragón Eléctrico",
  "rareza": "Épica",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/electro-dragon.png"
 },
 {
  "nombre": "Tronco",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/the-log.png"
 },
 {
  "nombre": "Princesa",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/princess.png"
 },
 {
  "nombre": "Minero",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/miner.png"
 },
 {
  "nombre": "Mago de Hielo",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/ice-wizard.png"
 },
 {
  "nombre": "Fantasma Real",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/royal-ghost.png"
 },
 {
  "nombre": "Bandida",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/bandit.png"
 },
 {
  "nombre": "Pescador",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/fisherman.png"
 },
 {
  "nombre": "Dragón Infernal",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/inferno-dragon.png"
 },
 {
  "nombre": "Mago Eléctrico",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/electro-wizard.png"
 },
 {
  "nombre": "Ave Fénix",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/phoenix.png"
 },
 {
  "nombre": "Arquero Mágico",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/magic-archer.png"
 },
 {
  "nombre": "Leñador",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/lumberjack.png"
 },
 {
  "nombre": "Bruja Nocturna",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/night-witch.png"
 },
 {
  "nombre": "Montacarneros",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/ram-rider.png"
 },
 {
  "nombre": "Cementerio",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/graveyard.png"
 },
 {
  "nombre": "Máquina Duende",
  "rareza": "Legendaria",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/goblin-machine.png"
 },
 {
  "nombre": "Chispitas",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/sparky.png"
 },
 {
  "nombre": "Emperatriz",
  "rareza": "Legendaria",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/spirit-empress.png"
 },
 {
  "nombre": "Megacaballero",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mega-knight.png"
 },
 {
  "nombre": "Sabueso de Lava",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/lava-hound.png"
 },
 {
  "nombre": "Bruja Madre",
  "rareza": "Legendaria",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mother-witch.png"
 },
 {
  "nombre": "Principito",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/little-prince.png"
 },
 {
  "nombre": "Rey Esqueleto",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/skeleton-king.png"
 },
 {
  "nombre": "Caballero Dorado",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/golden-knight.png"
 },
 {
  "nombre": "Gran Minero",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/mighty-miner.png"
 },
 {
  "nombre": "Reina Arquera",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/archer-queen.png"
 },
 {
  "nombre": "Monje",
  "rareza": "Campeón",
  "imagen": "https://raw.githubusercontent.com/RoyaleAPI/cr-api-assets/master/cards/monk.png"
 },
 {
  "nombre": "Bandida Líder",
  "rareza": "Campeón",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/boss-bandit.png"
 },
 {
  "nombre": "Duendestein",
  "rareza": "Campeón",
  "imagen": "https://cdns3.royaleapi.com/cdn-cgi/image/w=150,h=180,format=auto/static/img/cards/v8-7d088998/goblinstein.png"
 }
];

// Comidas argentinas (categoría propia)
const COMIDAS_ARG = [
    "Asado", "Empanada", "Milanesa", "Locro", "Humita", "Tamal", "Choripán", "Matambre",
    "Mondongo", "Puchero", "Pizza a la piedra", "Fainá", "Chipá", "Alfajor", "Dulce de leche",
    "Churros", "Facturas", "Medialunas", "Tarta de jamón y queso", "Sorrentinos", "Ñoquis",
    "Milanesa napolitana", "Carbonada", "Guiso de lentejas", "Revuelto gramajo", "Sándwich de miga",
    "Mate cocido", "Bondiola", "Morcilla", "Provoleta", "Chimichurri", "Vitel toné", "Torta frita",
    "Pastafrola", "Budín de pan", "Flan con dulce de leche", "Garrapiñada", "Pionono", "Sopa paraguaya"
];
