/**
 * ARTGUN — Archivo de datos del catálogo
 * =========================================
 * Para agregar, editar o eliminar productos,
 * simplemente modifica este array de objetos.
 *
 * Campos de cada producto:
 *  - id: número único del producto
 *  - nombre: nombre del cuadro
 *  - descripcion: descripción breve
 *  - categoria: "cine-musica" | "cine" | "otros" | "ajedrez" | "futbol" | "f1" | "motogp" | "politica" | "arte"
 *  - variantes: array de objetos { medida, precio, tipo, coloresMarco }
 *  - imagenPrincipal: ruta a la imagen principal (relativa a la raíz)
 *  - imagenSecundaria: ruta a una segunda imagen, si está disponible
 *  - disponible: true | false
 *
 * TIPOS DE MARCO:
 *  - "plastico"   → 30x40 cm · $28.900 · Colores: rojo, azul, blanco, negro
 *  - "enchapado"  → 40x50 cm · temporalmente sin stock
 */

const VARIANTES = {
  plastico: {
    medida: "30x40 cm",
    precio: 28900,
    tipo: "Marco de plástico",
    coloresMarco: ["Rojo", "Azul", "Blanco", "Negro"]
  },
  enchapado: {
    medida: "40x50 cm",
    precio: 35000,
    tipo: "Marco enchapado",
    coloresMarco: ["Dorado", "Plateado"],
    disponible: false
  }
};

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Babasónicos",
    descripcion: "Póster editorial en blanco y negro de la banda argentina Babasónicos. Tipografía bold con código Spotify integrado.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Babasonicos_3.webp",
    imagenSecundaria: "img/optimizadas/productos/Babasonicos_1.webp",
    disponible: true
  },
  {
    id: 2,
    nombre: "Charly — Say No More",
    descripcion: "Diseño neon de Charly García con estética urbana. Tipografía violeta y tono azul intenso. Edición especial.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/charly neon 3.webp",
    imagenSecundaria: "img/optimizadas/productos/charly neon.webp",
    disponible: true
  },
  {
    id: 3,
    nombre: "Eminem",
    descripcion: "Póster icónico de Eminem en blanco y negro con marco rojo. Tipografía espejada característica del artista.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/eminem 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Eminem.webp",
    disponible: true
  },
  {
    id: 4,
    nombre: "Freezer — The End of Namek",
    descripcion: "Lámina estilo vintage de Dragon Ball Z. La épica batalla en el Planeta Namek. Arte de colección para fanáticos.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/feezer cabeza 3.webp",
    imagenSecundaria: "img/optimizadas/productos/feezer cabeza.webp",
    disponible: true
  },
  {
    id: 5,
    nombre: "Gohan SSJ2",
    descripcion: "Arte digital de Gohan Super Saiyan 2 en su mítica transformación. Colores intensos y composición dinámica.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/gohan se enoja_3.webp",
    imagenSecundaria: "img/optimizadas/productos/gohan enojado.webp",
    disponible: true
  },
  {
    id: 6,
    nombre: "Haunter #093",
    descripcion: "Póster estilo manga japonés del Pokémon Haunter. Diseño retro con tipografía bold y paleta violeta y rosa.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/hunter 3.webp",
    imagenSecundaria: "img/optimizadas/productos/hunter.webp",
    disponible: true
  },
  {
    id: 7,
    nombre: "Michael Jackson — White Edition",
    descripcion: "Diseño editorial minimalista de Michael Jackson en traje blanco. Gran tipografía sobre fondo claro. Elegante.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/michael jackson blancoo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/michael jackson blanco.webp",
    disponible: true
  },
  {
    id: 8,
    nombre: "King of Pop — Red Edition",
    descripcion: "Póster de Michael Jackson estilo afiche clásico. Fondo rojo impactante con silueta icónica. King of Pop.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/michael rojoo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/michael rojo.webp",
    disponible: true
  },
  {
    id: 9,
    nombre: "Luca Prodan",
    descripcion: "Homenaje a Luca Prodan y Sumo con estética rockera en rojo, blanco y negro.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Luca Prodan 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Luca Prodan.webp",
    disponible: true
  },
  {
    id: 10,
    nombre: "Bad Bunny — DeBÍ TiRAR MáS FOToS",
    descripcion: "Póster inspirado en DeBÍ TiRAR MáS FOToS, con composición fotográfica y paleta verde.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Bad_Bunny_DeBi_Tirar_Mas_Fotos_3.webp",
    imagenSecundaria: "img/optimizadas/productos/Bad_Bunny_DeBi_Tirar_Mas_Fotos.webp",
    disponible: true
  },
  {
    id: 11,
    nombre: "Messi — La Tribuna",
    descripcion: "Lionel Messi en el campo de juego, frente a una tribuna celeste y blanca.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/messi tribuna 3.webp",
    imagenSecundaria: "img/optimizadas/productos/messi tribuna 1.webp",
    disponible: true
  },
  {
    id: 12,
    nombre: "Michael Jackson — Gold Edition",
    descripcion: "Homenaje a Michael Jackson con estética de concierto y detalles dorados.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/michael gold mockup 3.webp",
    disponible: true
  },
  {
    id: 13,
    nombre: "Kurt Cobain — Nirvana",
    descripcion: "Homenaje a Kurt Cobain con un retrato en blanco y negro y el icónico símbolo de Nirvana.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/kurt 3.webp",
    imagenSecundaria: "img/optimizadas/productos/kurt.webp",
    disponible: true
  },
  {
    id: 14,
    nombre: "Lionel Messi — Copa del Mundo",
    descripcion: "Lionel Messi celebrando junto a la Copa del Mundo, en una escena de festejo celeste y blanco.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Lionel_Messi_Copa_Del_Mundo_3.webp",
    imagenSecundaria: "img/optimizadas/productos/Lionel_Messi_Copa_Del_Mundo_1.webp",
    disponible: true
  },
  {
    id: 15,
    nombre: "Pink Floyd — Wish You Were Here",
    descripcion: "Homenaje a Pink Floyd y al álbum Wish You Were Here, con una estética clásica y nostálgica.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pink floyd 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pink floyd 1.webp",
    disponible: true
  },
  {
    id: 16,
    nombre: "Patricio Rey y sus Redonditos de Ricota",
    descripcion: "Póster dedicado a Patricio Rey y sus Redonditos de Ricota, con arte en blanco, negro y rojo.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pr 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pr1.webp",
    disponible: true
  },
  {
    id: 17,
    nombre: "Bad Bunny — Un Verano Sin Ti",
    descripcion: "Póster inspirado en Un Verano Sin Ti, con colores vibrantes y una ilustración veraniega.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Un Verano Sin Ti - Bad Bunny 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Un Verano Sin Ti - Bad Bunny  1.webp",
    disponible: true
  },
  {
    id: 18,
    nombre: "Perón y Evita — La patria es el otro",
    descripcion: "Lámina de Juan Domingo Perón y Eva Perón con los colores celeste y blanco y la frase «La patria es el otro».",
    categoria: "politica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Peron_Evita_La_Patria_Es_El_Otro_3.webp",
    imagenSecundaria: "img/optimizadas/productos/Peron_Evita_La_Patria_Es_El_Otro_.webp",
    disponible: true
  },
  {
    id: 19,
    nombre: "Bad Bunny — Benito",
    descripcion: "Póster de Bad Bunny con la frase «The only thing more powerful than hate is love» y la bandera de Puerto Rico.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/bad bunny benito 3.webp",
    imagenSecundaria: "img/optimizadas/productos/bad bunny benito.webp",
    disponible: true
  },
  {
    id: 20,
    nombre: "La Bombonera",
    descripcion: "Lámina ilustrada del estadio Alberto J. Armando, ícono del fútbol y de la ciudad de Buenos Aires.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/La_Bombonera_3.webp",
    imagenSecundaria: "img/optimizadas/productos/La_Bombonera_1.webp",
    disponible: true
  },
  {
    id: 21,
    nombre: "Lionel Messi — Ídolo",
    descripcion: "Póster homenaje a Lionel Messi y su historia con la Selección Argentina.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/messi poster 3.webp",
    imagenSecundaria: "img/optimizadas/productos/messi poster.webp",
    disponible: true
  },
  {
    id: 22,
    nombre: "Babasónicos — Disco",
    descripcion: "Póster editorial dedicado a Babasónicos, con retratos de la banda y diseño inspirado en un disco.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/babasonicos disco 3.webp",
    imagenSecundaria: "img/optimizadas/productos/babasonicos disco 1.webp",
    disponible: true
  },
  {
    id: 23,
    nombre: "Cristina Fernández de Kirchner",
    descripcion: "Lámina homenaje a Cristina Fernández de Kirchner con retrato y estética celeste y blanca.",
    categoria: "politica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cristina_Fernandez_de_Kirchner_3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cristina_Fernandez_de_Kirchner_1.webp",
    disponible: true
  },
  {
    id: 24,
    nombre: "Duki — SSJ",
    descripcion: "Póster de Duki con estética inspirada en Dragon Ball y su etapa musical SSJ.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Duki SSJ Poster 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Duki SSJ Poster 1.webp",
    disponible: true
  },
  {
    id: 25,
    nombre: "Los Redondos — Preso de la ilusión",
    descripcion: "Lámina inspirada en Los Redondos y la frase «Preso de la ilusión, vas a bailar».",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Poster Los Redondos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Poster Los Redondos 1.webp",
    disponible: true
  },
  {
    id: 26,
    nombre: "Los Redondos — Ángel de la soledad",
    descripcion: "Póster inspirado en «Ángel de la soledad», canción de Patricio Rey y sus Redonditos de Ricota.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/angel de la soledad 3.webp",
    imagenSecundaria: "img/optimizadas/productos/angel de la soledad.webp",
    disponible: true
  },
  {
    id: 27,
    nombre: "Daddy Yankee — Leyenda del reguetón",
    descripcion: "Homenaje a Daddy Yankee y su trayectoria como una de las grandes leyendas del reguetón.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Leyenda del reguetón_ Daddy Yankee 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Leyenda del reguetón_ Daddy Yankee.webp",
    disponible: true
  },
  {
    id: 28,
    nombre: "Javier Milei",
    descripcion: "Lámina de Javier Milei con los colores y el sol de la bandera argentina.",
    categoria: "politica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/milei 3.webp",
    imagenSecundaria: "img/optimizadas/productos/milei 1.webp",
    disponible: true
  },
  {
    id: 29,
    nombre: "Babasónicos — Desde 1991",
    descripcion: "Póster editorial de Babasónicos con estética grunge, desde 1991.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Babasonicos poster 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Babasonicos poster 1.webp",
    disponible: true
  },
  {
    id: 30,
    nombre: "Estadio Monumental",
    descripcion: "Ilustración editorial del Estadio Monumental, símbolo del fútbol argentino.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Estadio Monumental 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Estadio Monumental.webp",
    disponible: true
  },
  {
    id: 31,
    nombre: "Freddie Mercury — Queen",
    descripcion: "Póster homenaje a Freddie Mercury y Queen, con una estética clásica del rock.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/freddie mercury 3.webp",
    imagenSecundaria: "img/optimizadas/productos/freddie mercury 1.webp",
    disponible: true
  },
  {
    id: 32,
    nombre: "Nirvana",
    descripcion: "Póster vintage de Nirvana con retrato de la banda y estética rock alternativo.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/nirvana 3.webp",
    imagenSecundaria: "img/optimizadas/productos/nirvana 1.webp",
    disponible: true
  },
  {
    id: 33,
    nombre: "Charly García — 1949-2025",
    descripcion: "Homenaje ilustrado a Charly García que recorre distintas etapas y discos de su carrera.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Charly García 1949 - 2025 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Charly García 1949 - 2025 13.webp",
    disponible: true
  },
  {
    id: 34,
    nombre: "Monza — Gran Premio de Italia",
    descripcion: "Póster del Autódromo Nacional de Monza con el trazado y datos históricos del circuito.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Monza 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Monza 1.webp",
    disponible: true
  },
  {
    id: 35,
    nombre: "Oktubre — Patricio Rey y sus Redonditos de Ricota",
    descripcion: "Homenaje al álbum Oktubre, con su arte icónico y referencias a las canciones del disco.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Oktubre 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Oktubre 1.webp",
    disponible: true
  },
  {
    id: 36,
    nombre: "Sex Pistols — Never Mind the Bollocks",
    descripcion: "Póster de Sex Pistols con estética punk, colores vibrantes y letras recortadas.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Sex pistols 3.webp",
    imagenSecundaria: "img/optimizadas/productos/sex pistols 1.webp",
    disponible: true
  },
  {
    id: 37,
    nombre: "AC/DC",
    descripcion: "Póster de AC/DC con estética de rock clásico y un retrato iluminado por un rayo rojo.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/acdc 3.webp",
    imagenSecundaria: "img/optimizadas/productos/acdc.webp",
    disponible: true
  },
  {
    id: 38,
    nombre: "Ayrton Senna — 1960-1994",
    descripcion: "Homenaje a Ayrton Senna con un retrato junto a su monoplaza y su historia en la Fórmula 1.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/ayrton senna 3.webp",
    imagenSecundaria: "img/optimizadas/productos/ayrton senna.webp",
    disponible: true
  },
  {
    id: 39,
    nombre: "24 Horas de Le Mans — 1968",
    descripcion: "Póster de estilo vintage de las 24 Horas de Le Mans, con autos clásicos y ambiente de época.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/lemans 3.webp",
    imagenSecundaria: "img/optimizadas/productos/lemans.webp",
    disponible: true
  },
  {
    id: 40,
    nombre: "Mónaco — Grand Prix",
    descripcion: "Póster del circuito callejero de Mónaco con su trazado y datos históricos.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/monaco 3.webp",
    imagenSecundaria: "img/optimizadas/productos/monaco 1.webp",
    disponible: true
  },
  {
    id: 41,
    nombre: "Monza — Gran Premio d'Italia Retro",
    descripcion: "Ilustración retro del Gran Premio de Italia en Monza, con un monoplaza clásico de Ferrari.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/monza retro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/monza retro.webp",
    disponible: true
  },
  {
    id: 42,
    nombre: "Ayrton Senna — McLaren MP4/4",
    descripcion: "Póster de Ayrton Senna con el McLaren MP4/4 de 1988, en una composición gráfica roja y blanca.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/senna3.webp",
    imagenSecundaria: "img/optimizadas/productos/senna.webp",
    disponible: true
  },
  {
    id: 43,
    nombre: "El Cilindro — Racing Club",
    descripcion: "Ilustración del Estadio Presidente Perón, El Cilindro, hogar de Racing Club en Avellaneda.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/El_Cilindro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/El_Cilindro.webp",
    disponible: true
  },
  {
    id: 44,
    nombre: "Marc Márquez",
    descripcion: "Póster de Marc Márquez sobre su motocicleta, con una composición deportiva en tonos rojos.",
    categoria: "motogp",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Marc_Marquez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Marc_Marquez.webp",
    disponible: true
  },
  {
    id: 45,
    nombre: "MotoGP — Número 46",
    descripcion: "Diseño de motociclismo inspirado en el icónico número 46 y los colores de carrera.",
    categoria: "motogp",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/MotoGP_46 3.webp",
    imagenSecundaria: "img/optimizadas/productos/MotoGP_46.webp",
    disponible: true
  },
  {
    id: 46,
    nombre: "Valentino Rossi — 46",
    descripcion: "Póster de Valentino Rossi y su número 46, con colores vibrantes inspirados en su trayectoria.",
    categoria: "motogp",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Valentino Rossi 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Valentino Rossi.webp",
    disponible: true
  },
  {
    id: 47,
    nombre: "Fórmula 1 — Racing Lineup",
    descripcion: "Póster de Fórmula 1 con una colección de monoplazas y el icónico trazado rojo.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Póster Formula 1 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Póster Formula 1.webp",
    disponible: true
  },
  {
    id: 48,
    nombre: "Marc Márquez — Ducati Lenovo",
    descripcion: "Póster de Marc Márquez con su indumentaria y motocicleta Ducati en una composición roja.",
    categoria: "motogp",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/mar marquez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/mar marque.webp",
    disponible: true
  },
  {
    id: 49,
    nombre: "Diego Maradona — El Pibe de Oro",
    descripcion: "Homenaje a Diego Maradona con la camiseta argentina, el número 10 y una ilustración de su carrera.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/dmaradona 3.webp",
    imagenSecundaria: "img/optimizadas/productos/dmaradona.webp",
    disponible: true
  },
  {
    id: 50,
    nombre: "Harry Potter — La Orden del Fénix",
    descripcion: "Póster inspirado en Harry Potter y la Orden del Fénix, con una escena de duelo mágico.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/HP3.webp",
    imagenSecundaria: "img/optimizadas/productos/HP.webp",
    disponible: true
  },
  {
    id: 51,
    nombre: "Breaking Bad",
    descripcion: "Póster inspirado en la serie Breaking Bad, con una composición gráfica de alto contraste.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/breakingbad 3.webp",
    imagenSecundaria: "img/optimizadas/productos/breakingbad.webp",
    disponible: true
  },
  {
    id: 52,
    nombre: "Fight Club",
    descripcion: "Póster inspirado en Fight Club con retrato en blanco y negro y tipografía editorial.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/fight club 3.webp",
    imagenSecundaria: "img/optimizadas/productos/fight club.webp",
    disponible: true
  },
  {
    id: 53,
    nombre: "Harry Potter — Quidditch",
    descripcion: "Diseño inspirado en el campo de Quidditch de Hogwarts, entre montañas y niebla.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/harry potter Quidditch 3.webp",
    imagenSecundaria: "img/optimizadas/productos/harry potter Quidditch.webp",
    disponible: true
  },
  {
    id: 54,
    nombre: "Harry Potter — Expreso de Hogwarts",
    descripcion: "Póster inspirado en el Expreso de Hogwarts y el viaje al mundo mágico.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/hptren3.webp",
    imagenSecundaria: "img/optimizadas/productos/hptren.webp",
    disponible: true
  },
  {
    id: 55,
    nombre: "Lionel Messi — Retro",
    descripcion: "Póster retro de Lionel Messi con la camiseta argentina y el número 10.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/messi retro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/messi retro.webp",
    disponible: true
  },
  {
    id: 56,
    nombre: "Racing Club",
    descripcion: "Póster de Racing Club con el escudo celeste y blanco y una ilustración de El Cilindro.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/racingclub3.webp",
    imagenSecundaria: "img/optimizadas/productos/racingclub.webp",
    disponible: true
  },
  {
    id: 57,
    nombre: "Sex Pistols — Edición maximalista",
    descripcion: "Póster de Sex Pistols con estética punk, colores intensos y composición maximalista.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/sex pistols maximalista 3.webp",
    imagenSecundaria: "img/optimizadas/productos/sex pistols maximalista.webp",
    disponible: true
  },
  {
    id: 58,
    nombre: "The Beatles — Legendary Four",
    descripcion: "Póster de The Beatles con retratos de la banda y una composición gráfica en amarillo y negro.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/thebeatles 3.webp",
    imagenSecundaria: "img/optimizadas/productos/thebeatles.webp",
    disponible: true
  },
  {
    id: 59,
    nombre: "Los Piojos — 3er Arco",
    descripcion: "Homenaje visual a Los Piojos con una estética rock nacional intensa.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/3r arco los piojos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/3r arco los piojos.webp",
    disponible: true
  },
  {
    id: 60,
    nombre: "Ay Ay Ay — Los Piojos",
    descripcion: "Póster inspirado en Ay Ay Ay, con la identidad del rock argentino de Los Piojos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/ay ay ay los piojos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/ay ay ay los piojos.webp",
    disponible: true
  },
  {
    id: 61,
    nombre: "Los Piojos — Ay Ay Ay",
    descripcion: "Lámina de edición especial inspirada en el álbum Ay Ay Ay de Los Piojos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/ay ay ay los piojos poster 3.webp",
    imagenSecundaria: "img/optimizadas/productos/ay ay ay los piojos poster.webp",
    disponible: true
  },
  {
    id: 62,
    nombre: "Caballo Azul — Ajedrez",
    descripcion: "Composición artística de ajedrez con un caballo azul como pieza protagonista.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Caballo azul ajedrez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Caballo azul ajedrez.webp",
    disponible: true
  },
  {
    id: 63,
    nombre: "Gustavo Cerati — Concierto",
    descripcion: "Homenaje a Gustavo Cerati y la energía de sus conciertos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cerati concierto 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cerati concierto.webp",
    disponible: true
  },
  {
    id: 64,
    nombre: "Gustavo Cerati — Neon",
    descripcion: "Retrato visual de Gustavo Cerati con estética neón y luces eléctricas.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cerati neon 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cerati neon.webp",
    disponible: true
  },
  {
    id: 65,
    nombre: "Gustavo Cerati — En Tránsito",
    descripcion: "Póster homenaje a Gustavo Cerati inspirado en viajes, trenes y luces nocturnas.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cerati tren 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cerati tren.webp",
    disponible: true
  },
  {
    id: 66,
    nombre: "Gustavo Cerati — Siempre es Hoy",
    descripcion: "Lámina inspirada en la obra de Cerati y el universo visual de Siempre es Hoy.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/cerati siempre es hoy 3.webp",
    imagenSecundaria: "img/optimizadas/productos/cerati siempre es hoy.webp",
    disponible: true
  },
  {
    id: 67,
    nombre: "Ajedrez — Juego de Reyes",
    descripcion: "Diseño artístico inspirado en el ajedrez y la estrategia.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/chess 3.webp",
    imagenSecundaria: "img/optimizadas/productos/chess.webp",
    disponible: true
  },
  {
    id: 68,
    nombre: "Los Piojos — Civilización",
    descripcion: "Póster inspirado en la música y la obra visual de Los Piojos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/civilizacion los piojos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/civilizacion los piojos.webp",
    disponible: true
  },
  {
    id: 69,
    nombre: "David Bowie",
    descripcion: "Homenaje gráfico al legado musical y visual de David Bowie.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/david bowie cara 3.webp",
    imagenSecundaria: "img/optimizadas/productos/david bowie cara.webp",
    disponible: true
  },
  {
    id: 70,
    nombre: "Interestelar — El Arte del Espacio",
    descripcion: "Póster inspirado en la aventura espacial y el viaje entre mundos.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/interestelar arte 3.webp",
    imagenSecundaria: "img/optimizadas/productos/interestelar arte.webp",
    disponible: true
  },
  {
    id: 71,
    nombre: "Los Piojos — Póster",
    descripcion: "Lámina editorial dedicada a Los Piojos y al rock nacional.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/los piojos poster  3.webp",
    imagenSecundaria: "img/optimizadas/productos/los piojos poster.webp",
    disponible: true
  },
  {
    id: 72,
    nombre: "Majin Boo vs Gotenks",
    descripcion: "Póster de Dragon Ball con el enfrentamiento entre Majin Boo y Gotenks.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/majin boo vs gotenks 3.webp",
    imagenSecundaria: "img/optimizadas/productos/majin boo vs gotenks.webp",
    disponible: true
  },
  {
    id: 73,
    nombre: "Nirvana — Nevermind",
    descripcion: "Póster inspirado en el álbum Nevermind y la estética del grunge.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Nevermind nirvana 3.webp",
    imagenSecundaria: "img/optimizadas/productos/nevermind nirvana.webp",
    disponible: true
  },
  {
    id: 74,
    nombre: "Oktubre — Póster",
    descripcion: "Diseño inspirado en el álbum Oktubre y su estética ligada al rock argentino.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/oktubre poster  3.webp",
    imagenSecundaria: "img/optimizadas/productos/oktubre poster.webp",
    disponible: true
  },
  {
    id: 75,
    nombre: "Peón vs Rey",
    descripcion: "Composición artística de ajedrez que enfrenta al peón con el rey.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/peon vs rey 3.webp",
    imagenSecundaria: "img/optimizadas/productos/peon vs rey.webp",
    disponible: true
  },
  {
    id: 76,
    nombre: "Rey Blanco entre Peones Negros",
    descripcion: "Póster minimalista inspirado en el contraste dramático del ajedrez.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Rey blanco entre peones negros 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Rey blanco entre peones negros.webp",
    disponible: true
  },
  {
    id: 77,
    nombre: "Sombras de Ajedrez",
    descripcion: "Arte en blanco y negro inspirado en las sombras y formas del ajedrez.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/sombras ajedrez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/sombras ajedrez.webp",
    disponible: true
  },
  {
    id: 78,
    nombre: "Think — Ajedrez",
    descripcion: "Póster conceptual sobre estrategia, concentración y ajedrez.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/think ajedrez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/think ajedrez.webp",
    disponible: true
  },
  {
    id: 79,
    nombre: "Los Piojos — Paisaje Verde",
    descripcion: "Póster de Los Piojos con una composición verde de paisaje y ensueño.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Verde paisaje del infierno los piojos3.webp",
    imagenSecundaria: "img/optimizadas/productos/Verde paisaje del infierno los piojos.webp",
    disponible: true
  },
  {
    id: 80,
    nombre: "You vs You — Ajedrez",
    descripcion: "Póster inspirado en la estrategia y el desafío personal del ajedrez.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/you vs you ajedrez 3.webp",
    imagenSecundaria: "img/optimizadas/productos/you vs you ajedrez.webp",
    disponible: true
  },
  {
    id: 81,
    nombre: "Coliseo Bajo las Estrellas",
    descripcion: "El Coliseo romano iluminado bajo un cielo estrellado, en una escena nocturna de tonos intensos.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Coliseo Bajo las Estrellas3.webp",
    imagenSecundaria: "img/optimizadas/productos/Coliseo Bajo las Estrellas.webp",
    disponible: true
  },
  {
    id: 82,
    nombre: "Cometa sobre la Cumbre",
    descripcion: "Un cometa cruza el cielo del atardecer sobre una cumbre nevada.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cometa sobre la Cumbre3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cometa sobre la Cumbre.webp",
    disponible: true
  },
  {
    id: 83,
    nombre: "Crepúsculo en Fuji",
    descripcion: "El monte Fuji y una pagoda japonesa al anochecer, en una composición de tonos oscuros.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Crepúsculo en Fuji3.webp",
    imagenSecundaria: "img/optimizadas/productos/Crepúsculo en Fuji.webp",
    disponible: true
  },
  {
    id: 84,
    nombre: "Cumbre Encendida",
    descripcion: "Una cumbre nevada iluminada por tonos rojizos bajo un cielo nocturno.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cumbre Encendida3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cumbre Encendida.webp",
    disponible: true
  },
  {
    id: 85,
    nombre: "Entrelazados",
    descripcion: "Composición abstracta de figuras entrelazadas en tonos cálidos y turquesa.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Entrelazados3.webp",
    imagenSecundaria: "img/optimizadas/productos/Entrelazados.webp",
    disponible: true
  },
  {
    id: 86,
    nombre: "Malvinas desde el Cielo",
    descripcion: "Vista aérea de las Islas Malvinas en una composición pictórica de tonos azules.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Malvinas desde el Cielo3.webp",
    imagenSecundaria: "img/optimizadas/productos/Malvinas desde el Cielo.webp",
    disponible: true
  },
  {
    id: 87,
    nombre: "Mujer",
    descripcion: "Retrato artístico de una mujer con una composición de líneas que cubren su mirada.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Mujer3.webp",
    imagenSecundaria: "img/optimizadas/productos/mujer.webp",
    disponible: true
  },
  {
    id: 88,
    nombre: "Ocaso Clásico",
    descripcion: "Arquitectura clásica bajo la luz cálida del atardecer, en tonos dorados y oscuros.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Ocaso Clásico3.webp",
    imagenSecundaria: "img/optimizadas/productos/Ocaso Clásico.webp",
    disponible: true
  },
  {
    id: 89,
    nombre: "Bosque Peace",
    descripcion: "Un bosque en penumbra atravesado por rayos de luz, con la palabra Peace en el centro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/bosque peace3.webp",
    imagenSecundaria: "img/optimizadas/productos/bosque peace.webp",
    disponible: true
  },
  {
    id: 90,
    nombre: "Faro",
    descripcion: "Un faro encendido junto al mar, reflejado sobre el agua en una escena nocturna.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/faro3.webp",
    imagenSecundaria: "img/optimizadas/productos/faro.webp",
    disponible: true
  },
  {
    id: 91,
    nombre: "Golden Gate",
    descripcion: "El puente Golden Gate entre la niebla, con tonos cálidos y azules.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/golden gate3.webp",
    imagenSecundaria: "img/optimizadas/productos/golden gate.webp",
    disponible: true
  },
  {
    id: 92,
    nombre: "Van Gogh Empañado",
    descripcion: "Una composición inspirada en la paleta y las pinceladas de Van Gogh.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/van gogh empañado3.webp",
    imagenSecundaria: "img/optimizadas/productos/van gogh empañado.webp",
    disponible: true
  },
  {
    id: 93,
    nombre: "Boca — El Corazón del Templo",
    descripcion: "Homenaje a Boca Juniors y a la pasión de la Bombonera, con sus colores azul y oro.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca El Corazón del Templo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca El Corazón del Templo.webp",
    disponible: true
  },
  {
    id: 94,
    nombre: "Gladiator — Sun & Arena",
    descripcion: "Póster inspirado en Gladiator, con una escena épica en tonos cálidos.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Gladiator – Sun & Arena 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Gladiator – Sun & Arena.webp",
    disponible: true
  },
  {
    id: 95,
    nombre: "Lewis Hamilton — Siete Veces Campeón",
    descripcion: "Retrato de Lewis Hamilton con su casco de Mercedes-AMG y un homenaje a sus siete títulos.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Hamilton Siete Veces Campeón 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Hamilton Siete Veces Campeón.webp",
    disponible: true
  },
  {
    id: 96,
    nombre: "Miedo y asco en Las Vegas — Clásico",
    descripcion: "Diseño inspirado en la película Miedo y asco en Las Vegas, con sus protagonistas.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Locura y panico en las vegas 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Locura y panico en las vegas.webp",
    disponible: true
  },
  {
    id: 97,
    nombre: "Miedo y asco en Las Vegas — A toda velocidad",
    descripcion: "Una escena inspirada en la película, con uno de sus protagonistas a bordo de un convertible.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/locura y panico en las vegas - auto3.webp",
    imagenSecundaria: "img/optimizadas/productos/locura y panico en las vegas - auto.webp",
    disponible: true
  },
  {
    id: 98,
    nombre: "Maradona — Pura Magia",
    descripcion: "Diego Maradona ejecutando una volea con la camiseta argentina.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Maradona Pura Magia3.webp",
    imagenSecundaria: "img/optimizadas/productos/Maradona Pura Magia.webp",
    disponible: true
  },
  {
    id: 99,
    nombre: "American Psycho — Rojo",
    descripcion: "Retrato de Patrick Bateman en una composición gráfica de alto contraste.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Psycho 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Psycho.webp",
    disponible: true
  },
  {
    id: 100,
    nombre: "The Odyssey — Nolan’s Epic",
    descripcion: "Diseño inspirado en la película The Odyssey, con una composición de tonos oscuros.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/The Odyssey – Nolan’s Epic 3.webp",
    imagenSecundaria: "img/optimizadas/productos/The Odyssey – Nolan’s Epic.webp",
    disponible: true
  },
  {
    id: 101,
    nombre: "The Wolf of Wall Street — Edición Motivacional",
    descripcion: "Diseño inspirado en The Wolf of Wall Street, en una edición de estilo motivacional.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/The Wolf of Wall Street (Edición Motivacional) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/The Wolf of Wall Street (Edición Motivacional).webp",
    disponible: true
  },
  {
    id: 102,
    nombre: "Ajedrez Distorsionado",
    descripcion: "Tablero de ajedrez distorsionado en tonos azules, con las piezas en primer plano.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/ajedrez distorsionado 3.webp",
    imagenSecundaria: "img/optimizadas/productos/ajedrez distorsionado.webp",
    disponible: true
  },
  {
    id: 103,
    nombre: "Diego Maradona — USA 94",
    descripcion: "Retrato de Diego Maradona con la camiseta argentina durante el Mundial de 1994.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/diegocara 3.webp",
    imagenSecundaria: "img/optimizadas/productos/diego ara.webp",
    disponible: true
  },
  {
    id: 104,
    nombre: "Diego Maradona — Legado Eterno",
    descripcion: "Homenaje gráfico a Diego Maradona y a su legado en el fútbol.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/diego v2 3.webp",
    imagenSecundaria: "img/optimizadas/productos/diego v2.webp",
    disponible: true
  },
  {
    id: 105,
    nombre: "Interestelar — Un Mundo Distante",
    descripcion: "Diseño inspirado en Interestelar, entre paisajes terrestres y un cielo cósmico.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/interesetelar 3.webp",
    imagenSecundaria: "img/optimizadas/productos/interesetelar.webp",
    disponible: true
  },
  {
    id: 106,
    nombre: "Messi — GOAT",
    descripcion: "Homenaje a Lionel Messi y su trayectoria, presentado con el lema GOAT.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/messi goat 3.webp",
    imagenSecundaria: "img/optimizadas/productos/messi goat.webp",
    disponible: true
  },
  {
    id: 107,
    nombre: "Pulp Fiction — Desde Abajo",
    descripcion: "Composición gráfica inspirada en Pulp Fiction, con una perspectiva baja.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pulp fiction desde abajo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pulp fiction desde abajo.webp",
    disponible: true
  },
  {
    id: 108,
    nombre: "Pulp Fiction — Retro",
    descripcion: "Diseño alternativo de Pulp Fiction con una estética retro.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pulp fiction retro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pulp fiction retro.webp",
    disponible: true
  },
  {
    id: 109,
    nombre: "Pulp Fiction — Versión 1",
    descripcion: "Una reinterpretación gráfica de Pulp Fiction.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pulp fiction version 1 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pulp fiction version 1.webp",
    disponible: true
  },
  {
    id: 110,
    nombre: "Pulp Fiction — Versión 2",
    descripcion: "Otra versión del diseño inspirado en Pulp Fiction.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/pulp fiction version 2 3.webp",
    imagenSecundaria: "img/optimizadas/productos/pulp fiction version 2.webp",
    disponible: true
  },
  {
    id: 111,
    nombre: "Se7en",
    descripcion: "Diseño de tonos oscuros inspirado en el thriller Se7en.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/se7en3.webp",
    imagenSecundaria: "img/optimizadas/productos/se7en.webp",
    disponible: true
  },
  {
    id: 112,
    nombre: "El Resplandor — The Shining",
    descripcion: "Diseño inspirado en la película de terror The Shining.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/the shinning 3.webp",
    imagenSecundaria: "img/optimizadas/productos/the shinning.webp",
    disponible: true
  },
  {
    id: 113,
    nombre: "Boca — Curva Azul y Oro",
    descripcion: "Una composición azul y dorada inspirada en Boca Juniors y la identidad de La Bombonera.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Curva Azul y Oro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Curva Azul y Oro.webp",
    disponible: true
  },
  {
    id: 114,
    nombre: "Boca — Dibujo Azul y Oro",
    descripcion: "Ilustración con los colores tradicionales de Boca Juniors y detalles editoriales.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Dibujo azul y oro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Dibujo azul y oro.webp",
    disponible: true
  },
  {
    id: 115,
    nombre: "Boca — Fiesta en La Bombonera",
    descripcion: "La energía de una noche en La Bombonera convertida en una lámina deportiva.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Fiesta en La Bombonera 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Fiesta en La Bombonera.webp",
    disponible: true
  },
  {
    id: 116,
    nombre: "Boca — Paredes y la Copa",
    descripcion: "Homenaje artístico al fútbol argentino con Boca, sus colores y una copa.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Paredes y la copa 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Paredes y la copa.webp",
    disponible: true
  },
  {
    id: 117,
    nombre: "Boca — Paredes y la Copa Azul y Oro",
    descripcion: "Una edición azul y dorada dedicada a la copa y a la pasión xeneize.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Paredes y la copa Azul y Oro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Paredes y la copa Azul y Oro.webp",
    disponible: true
  },
  {
    id: 118,
    nombre: "Boca — Sombra Xeneize",
    descripcion: "Composición oscura con siluetas, estadio y la identidad azul y oro.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Sombra Xeneize 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Sombra Xeneize.webp",
    disponible: true
  },
  {
    id: 119,
    nombre: "Boca — Topo Gigio",
    descripcion: "Una reinterpretación de Boca Juniors con estética gráfica divertida y reconocible.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca - Topo gigio 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca - Topo gigio.webp",
    disponible: true
  },
  {
    id: 120,
    nombre: "Boca — Vía Láctea sobre el Templo",
    descripcion: "La noche celeste de La Bombonera bajo una vía láctea en una escena cósmica.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Boca – Vía Láctea sobre e3l Templo.webp",
    imagenSecundaria: "img/optimizadas/productos/Boca – Vía Láctea sobre el Templo.webp",
    disponible: true
  },
  {
    id: 121,
    nombre: "Callejón Oasis",
    descripcion: "Paisaje surrealista de un oasis oculto entre calles y arquitectura cálida.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Callejón Oasis 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Callejón Oasis.webp",
    disponible: true
  },
  {
    id: 122,
    nombre: "Cielos de Arena",
    descripcion: "Una postal desértica atravesada por arena, luz y cielos de tonos intensos.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cielos de Arena 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cielos de Arena.webp",
    disponible: true
  },
  {
    id: 123,
    nombre: "Django — Edición Invernal",
    descripcion: "Póster inspirado en Django con una estética invernal y cinematográfica.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Django Sin Cadenas (Edición Invernal).webp",
    disponible: true
  },
  {
    id: 124,
    nombre: "Jordan — Suspensión Clásica",
    descripcion: "Homenaje al baloncesto clásico con Michael Jordan y una composición aérea.",
    categoria: "basquet",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Jordan - Suspensión Clásica  3.webp",
    imagenSecundaria: "img/optimizadas/productos/Jordan - Suspensión Clásica.webp",
    disponible: true
  },
  {
    id: 125,
    nombre: "La Bombonera — Templo del Fútbol",
    descripcion: "Lámina dedicada a La Bombonera como uno de los templos más reconocibles del fútbol.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/La Bombonera_ Templo del Fútbol 3.webp",
    imagenSecundaria: "img/optimizadas/productos/La Bombonera_ Templo del Fútbol.webp",
    disponible: true
  },
  {
    id: 126,
    nombre: "Maradona — La Diez en Azul y Oro",
    descripcion: "Homenaje a Diego Maradona con los colores de Boca, la camiseta azul y oro y su legado.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Maradona – La Diez en Azul y Oro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Maradona – La Diez en Azul y Oro.webp",
    disponible: true
  },
  {
    id: 127,
    nombre: "Messi — Celebración",
    descripcion: "Lionel Messi festejando con la Selección Argentina en una composición vibrante.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi - Celebracion.webp",
    disponible: true
  },
  {
    id: 128,
    nombre: "Messi — Entre Rivales",
    descripcion: "Lionel Messi rodeado de rivales en una composición deportiva de alto contraste.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi – Entre Rivales 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi – Entre Rivales.webp",
    disponible: true
  },
  {
    id: 129,
    nombre: "Messi — Equilibrio B&N",
    descripcion: "Retrato monocromático de Lionel Messi donde la elegancia convive con el dinamismo.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi – Equilibrio B&N 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi – Equilibrio B&N.webp",
    disponible: true
  },
  {
    id: 130,
    nombre: "Messi — Sol de Mayo",
    descripcion: "Lionel Messi junto a los símbolos de Argentina y el Sol de Mayo.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi – Sol de Mayo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi – Sol de Mayo.webp",
    disponible: true
  },
  {
    id: 131,
    nombre: "Multiverso del Diez — Messi",
    descripcion: "Lionel Messi recreado en distintos universos visuales alrededor del número 10.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Multiverso del Diez – Messi 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Multiverso del Diez – Messi.webp",
    disponible: true
  },
  {
    id: 132,
    nombre: "Patricio Rey — Homenaje a Mi Genio Amor",
    descripcion: "Lámina homenaje al legado de Patricio Rey y los Redonditos de Ricota.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Patricio Rey (Homenaje a Mi Genio Amor) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Patricio Rey (Homenaje a Mi Genio Amor).webp",
    disponible: true
  },
  {
    id: 133,
    nombre: "Patricio Rey — Oktubre Manifiesto",
    descripcion: "Diseño inspirado en Oktubre y la iconografía del rock nacional argentino.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Patricio Rey – Oktubre Manifiesto 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Patricio Rey – Oktubre Manifiesto.webp",
    disponible: true
  },
  {
    id: 134,
    nombre: "Pink Floyd — Dark Side Prism",
    descripcion: "Interpretación gráfica de Dark Side of the Moon basada en luz, prisma y geometría.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pink Floyd – Dark Side Prism 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pink Floyd – Dark Side Prism.webp",
    disponible: true
  },
  {
    id: 135,
    nombre: "San Lorenzo — Bandera",
    descripcion: "Homenaje a San Lorenzo y a su hinchada con una bandera azulgrana.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz-  bandera 3.webp",
    imagenSecundaria: "img/optimizadas/productos/San lorenz- bandera.webp",
    disponible: true
  },
  {
    id: 136,
    nombre: "San Lorenzo — Collage",
    descripcion: "Collage azulgrana dedicado a la historia y símbolos de San Lorenzo.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz- collage 3.webp",
    imagenSecundaria: "img/optimizadas/productos/San lorenz- collage.webp",
    disponible: true
  },
  {
    id: 137,
    nombre: "San Lorenzo — Escudo Derretido",
    descripcion: "El escudo de San Lorenzo reinterpretado con una composición azulgrana derretida.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz- escudo derretido 3.webp",
    imagenSecundaria: "img/optimizadas/productos/San lorenz- Escudo derretido.webp",
    disponible: true
  },
  {
    id: 138,
    nombre: "San Lorenzo — Hinchada",
    descripcion: "La pasión de la hinchada azulgrana representada en una escena de estadio.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz- hinchada 3.webp",
    imagenSecundaria: "img/optimizadas/productos/San lorenz- hinchada.webp",
    disponible: true
  },
  {
    id: 139,
    nombre: "San Lorenzo — Nuevo Gasómetro",
    descripcion: "Homenaje al Nuevo Gasómetro y a la historia futbolística de San Lorenzo.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz- nuevo gasometro.webp",
    disponible: true
  },
  {
    id: 140,
    nombre: "Selección Argentina — Campeones del Mundo",
    descripcion: "La Selección Argentina campeona del mundo celebrada en una lámina celeste y blanca.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Selección Argentina – Campeones del Mundo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Selección Argentina – Campeones del Mundo.webp",
    disponible: true
  },
  {
    id: 141,
    nombre: "The Beatles — Yellow Submarine Psicodélico",
    descripcion: "Diseño psicodélico inspirado en The Beatles y el universo de Yellow Submarine.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/The Beatles – Yellow Submarine Psicodélico 3.webp",
    imagenSecundaria: "img/optimizadas/productos/The Beatles – Yellow Submarine Psicodélico.webp",
    disponible: true
  },
  {
    id: 142,
    nombre: "Vuelo 23 — Jordan",
    descripcion: "Lámina inspirada en Michael Jordan, el vuelo y la estética del baloncesto clásico.",
    categoria: "basquet",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Vuelo 23 - Jordan  3.webp",
    imagenSecundaria: "img/optimizadas/productos/Vuelo 23 - Jordan.webp",
    disponible: true
  },

  {
    id: 144,
    nombre: "San Lorenzo — Escudo Editorial",
    descripcion: "El escudo azulgrana presentado con una estética editorial y envolvente.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/San lorenz- escudo derretido 3.webp",
    disponible: true
  },
  {
    id: 145,
    nombre: "Airbag — Energía en Vivo",
    descripcion: "Airbag en escena, con una composición energética inspirada en el rock argentino.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Energía en Vivo.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Energía en Vivo.webp",
    disponible: true
  },
  {
    id: 146,
    nombre: "Airbag — Guido Sardelli",
    descripcion: "Retrato musical de Guido Sardelli con estética de póster y escenario.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Guido Sardelli 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Guido Sardelli.webp",
    disponible: true
  },
  {
    id: 147,
    nombre: "Airbag — Máscara Roja",
    descripcion: "Retrato de Airbag con máscaras rojas y una estética intensa de póster.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Máscara Roja 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Máscara Roja.webp",
    disponible: true
  },
  {
    id: 148,
    nombre: "Airbag — Noche en el Escenario",
    descripcion: "Airbag iluminado por las luces del escenario en una composición nocturna.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airag - Noche en el Escenario 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Noche en el Escenario.webp",
    disponible: true
  },
  {
    id: 149,
    nombre: "Airbag — Pato Sardelli v1",
    descripcion: "Retrato editorial de Pato Sardelli con estética urbana y contemporánea.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Pato Sardelli v1 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Pato Sardelli v1.webp",
    disponible: true
  },
  {
    id: 150,
    nombre: "Airbag — Pato Sardelli v2",
    descripcion: "Nueva edición fotográfica de Pato Sardelli con una composición de concierto.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Pato Sardelli v2 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Pato Sardelli v2.webp",
    disponible: true
  },
  {
    id: 151,
    nombre: "Airbag — Patricio Sardelli",
    descripcion: "Retrato de Patricio Sardelli con un diseño gráfico inspirado en el rock.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag - Patricio Sardelli  3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag - Patricio Sardelli.webp",
    disponible: true
  },
  {
    id: 152,
    nombre: "Airbag — Hermandad en Blanco y Negro",
    descripcion: "La banda de los tres hermanos presentada en una composición monocromática.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag – Hermandad en Blanco y Negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag – Hermandad en Blanco y Negro.webp",
    disponible: true
  },
  {
    id: 153,
    nombre: "Airbag — Riff en Vivo",
    descripcion: "Una escena de concierto en blanco y negro dedicada a la energía de Airbag.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag – Riff en Vivo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag – Riff en Vivo.webp",
    disponible: true
  },
  {
    id: 154,
    nombre: "Airbag — Solo de Luces",
    descripcion: "Retrato escénico de Airbag atravesado por una intensa composición lumínica.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Airbag – Solo de Luces 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Airbag – Solo de Luces.webp",
    disponible: true
  },
  {
    id: 155,
    nombre: "Fórmula 1 — Curvas y Velocidad",
    descripcion: "Póster deportivo dedicado a las curvas, los circuitos y la velocidad de Fórmula 1.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Formula 1 - Curvas y Velocidad 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Formula 1 - Curvas y Velocidad.webp",
    disponible: true
  },
  {
    id: 156,
    nombre: "Harry Potter — Carta para Harry",
    descripcion: "Homenaje mágico a la carta que cambia el destino de Harry Potter.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Harry Potter - Carta para Harry 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Harry Potter - Carta para Harry.webp",
    disponible: true
  },
  {
    id: 157,
    nombre: "Harry Potter — Hogwarts",
    descripcion: "El castillo de Hogwarts representado como una lámina cinematográfica y mágica.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Harry Potter - Hogwarts 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Harry Potter - Hogwarts.webp",
    disponible: true
  },
  {
    id: 158,
    nombre: "Harry Potter — Las Reliquias de la Muerte",
    descripcion: "Diseño inspirado en las Reliquias de la Muerte y el universo de Harry Potter.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Harry Potter - Las Reliquias de la Muerte 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Harry Potter - Las Reliquias de la Muerte.webp",
    disponible: true
  },
  {
    id: 159,
    nombre: "Indio Solari — Ji Ji Ji y el Pogo",
    descripcion: "Homenaje al Indio Solari y a la energía clásica de Los Redondos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Indio Solari – Ji Ji Ji y el Pogo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Indio Solari – Ji Ji Ji y el Pogo.webp",
    disponible: true
  },
  {
    id: 160,
    nombre: "Las Malvinas son Argentinas",
    descripcion: "Lámina homenaje a las Islas Malvinas y su vínculo histórico con Argentina.",
    categoria: "politica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Las malvinas son argentinas 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Las malvinas son argentinas.webp",
    disponible: true
  },
  {
    id: 161,
    nombre: "Led Zeppelin — Dirigible en Haz Rojo",
    descripcion: "Ilustración inspirada en el universo de Led Zeppelin y su simbología clásica.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Led Zeppelin – Dirigible en Haz Rojo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Led Zeppelin – Dirigible en Haz Rojo.webp",
    disponible: true
  },
  {
    id: 162,
    nombre: "Messi — Postales de una Leyenda",
    descripcion: "Lionel Messi reunido en una serie de postales de una carrera extraordinaria.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi - Postales de una Leyenda 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi - Postales de una Leyenda.webp",
    disponible: true
  },
  {
    id: 163,
    nombre: "Messi — Selección Argentina, Mosaico de Gloria",
    descripcion: "Messi y la Selección Argentina celebrados en un mosaico celeste y blanco.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi - Selección Argentina – Mosaico de Gloria 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi - Selección Argentina – Mosaico de Gloria.webp",
    disponible: true
  },
  {
    id: 164,
    nombre: "Messi — Un Último Baile",
    descripcion: "Una composición artística inspirada en Lionel Messi y su trayectoria.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi - un ultimo baile 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi - un ultimo baile.webp",
    disponible: true
  },
  {
    id: 165,
    nombre: "Messi — Marea Celeste y Blanca",
    descripcion: "Lionel Messi rodeado por una marea gráfica celeste y blanca.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi -Marea Celeste y Blanca 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi -Marea Celeste y Blanca.webp",
    disponible: true
  },
  {
    id: 166,
    nombre: "Messi — Abrazo de Gol",
    descripcion: "Messi convertido en una celebración editorial de emoción y triunfo.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi – Abrazo de Gol 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi – Abrazo de Gol.webp",
    disponible: true
  },
  {
    id: 167,
    nombre: "One Piece — Barbablanca",
    descripcion: "Homenaje a Barbablanca con una estética épica inspirada en One Piece.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/One Piece - Barbablanca 3.webp",
    imagenSecundaria: "img/optimizadas/productos/One Piece - Barbablanca.webp",
    disponible: true
  },
  {
    id: 168,
    nombre: "Patricio Rey — Esa Estrella Era Mi Lujo",
    descripcion: "Lámina inspirada en la canción y la estética emblemática de Los Redondos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Patricio Rey – Esa Estrella Era Mi Lujo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Patricio Rey – Esa Estrella Era Mi Lujo.webp",
    disponible: true
  },
  {
    id: 169,
    nombre: "Patricio Rey — Mientras Tanto el Sol se Muere",
    descripcion: "Diseño dedicado al universo poético y musical de Patricio Rey.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Patricio Rey – Mientras Tanto el Sol se Muere.webp",
    imagenSecundaria: "img/optimizadas/productos/Patricio Rey – Mientras Tanto el Sol se Muere.webp",
    disponible: true
  },
  {
    id: 170,
    nombre: "Patricio Rey — Oktubre Historia y Temas",
    descripcion: "Póster dedicado al álbum Oktubre y sus temas icónicos.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Patricio Rey – Oktubre Historia y Temas 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Patricio Rey – Oktubre Historia y Temas.webp",
    disponible: true
  },
  {
    id: 171,
    nombre: "Pink Floyd — Luna",
    descripcion: "Composición psicodélica inspirada en Pink Floyd y su universo lunar.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pink Floyd - Luna 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pink Floyd - Luna.webp",
    disponible: true
  },
  {
    id: 172,
    nombre: "Ronaldinho — Joga Bonito",
    descripcion: "Homenaje a Ronaldinho y su forma de jugar al fútbol con arte y alegría.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Ronaldinho - Joga bonito 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Ronaldinho - Joga bonito.webp",
    disponible: true
  },
  {
    id: 173,
    nombre: "Slam Dunk — Hanamichi Sakuragi",
    descripcion: "Póster deportivo inspirado en Hanamichi Sakuragi y el manga Slam Dunk.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Slam Dunk - Hanamichi Sakuragi 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Slam Dunk - Hanamichi Sakuragi.webp",
    disponible: true
  },
  {
    id: 174,
    nombre: "Slam Dunk — Volcada de Hanamichi",
    descripcion: "Lámina dinámica dedicada a la potencia y el salto de Hanamichi Sakuragi.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Slam Dunk - Hanamichi Sakuragi Volcada 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Slam Dunk - Hanamichi Sakuragi Volcada.webp",
    disponible: true
  },
  {
    id: 175,
    nombre: "Akatsuki — Círculo Grupal",
    descripcion: "Los miembros de la Akatsuki vistos desde abajo en una composición circular e intimidante.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Akatsuki — Círculo grupal desde abajo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Akatsuki — Círculo grupal desde abajo.webp",
    disponible: true
  },
  {
    id: 176,
    nombre: "Ataque de Titanes — Titán Fundador",
    descripcion: "El Titán Fundador emerge entre nubes con su esqueleto colosal en una escena apocalíptica.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Ataque de titanes - Titán Fundador — Esqueleto colosal entre nubes 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Ataque de titanes - Titán Fundador — Esqueleto colosal entre nubes.webp",
    disponible: true
  },
  {
    id: 177,
    nombre: "Attack on Titan — Titanes Tsukuyomi",
    descripcion: "Composición oscura y épica de los titanes bajo una luna roja estilo Tsukuyomi.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Attack on Titan – Titanes Tsukuyomi 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Attack on Titan – Titanes Tsukuyomi.webp",
    disponible: true
  },
  {
    id: 178,
    nombre: "Babasónicos — Pasado, Presente y Futuro",
    descripcion: "Póster editorial que recorre la historia de Babasónicos a través de sus distintas etapas.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Babasónicos - Pasado, presente y futuro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Babasónicos - Pasado, presente y futuro.webp",
    disponible: true
  },
  {
    id: 179,
    nombre: "Better Call Saul — It's All Good Man",
    descripcion: "Póster inspirado en Better Call Saul con la icónica frase y estética de abogado de barrio.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Better Call Saul – It’s All Good Man 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Better Call Saul – It’s All Good Man.webp",
    disponible: true
  },
  {
    id: 180,
    nombre: "Better Call Saul — Showtime",
    descripcion: "Diseño cinematográfico de Better Call Saul con la estética visual de la serie.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Better Call Saul – Showtime 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Better Call Saul – Showtime.webp",
    disponible: true
  },
  {
    id: 181,
    nombre: "Billie Eilish — Retrato Gris",
    descripcion: "Retrato de Billie Eilish con reproductores flotantes en una composición editorial de tono gris.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Billie Eilish — Retrato con reproductores flotantes en tono gris 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Billie Eilish — Retrato con reproductores flotantes en tono gris.webp",
    disponible: true
  },
  {
    id: 182,
    nombre: "Bruno Mars — Póster Rosa",
    descripcion: "Bruno Mars con campera de cuero y rayos en un póster de fondo rosa vibrante.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Bruno Mars — Póster rosa con campera de cuero y rayos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Bruno Mars — Póster rosa con campera de cuero y rayos.webp",
    disponible: true
  },
  {
    id: 183,
    nombre: "Callejeros — Pato Fontanet",
    descripcion: "Retrato editorial de Pato Fontanet, voz y alma de Callejeros, con estética de rock nacional.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Callejeros - Pato fontanet 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Callejeros - Pato fontanet.webp",
    disponible: true
  },
  {
    id: 184,
    nombre: "Callejeros — Retrato B&N",
    descripcion: "Retrato en blanco y negro de Callejeros con sombrero tramado y sombras sobre el rostro.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Callejeros - Retrato B&N — Sombrero tramado y sombras sobre el rostro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Callejeros - Retrato B&N — Sombrero tramado y sombras sobre el rostro.webp",
    disponible: true
  },
  {
    id: 185,
    nombre: "Charly García — Humo Celeste",
    descripcion: "Retrato de Charly García envuelto en humo celeste, con una estética mística y rockera.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Charly García – Humo Celeste 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Charly García – Humo Celeste.webp",
    disponible: true
  },
  {
    id: 186,
    nombre: "Coraje, el Perro Cobarde — Villanos de Ningún Lugar",
    descripcion: "Los villanos más icónicos de Coraje, el Perro Cobarde reunidos en una composición de terror retro.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Coraje, el perro cobarde - Villanos de Ningún Lugar 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Coraje, el perro cobarde - Villanos de Ningún Lugar.webp",
    disponible: true
  },
  {
    id: 187,
    nombre: "El Niño con el Pijama de Rayas — Alambrada y Color",
    descripcion: "Escena emotiva de El Niño con el Pijama de Rayas con alambrada y destellos de color.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/El Niño con el Pijama de Rayas – Alambrada y Color 3.webp",
    imagenSecundaria: "img/optimizadas/productos/El Niño con el Pijama de Rayas – Alambrada y Color.webp",
    disponible: true
  },
  {
    id: 188,
    nombre: "El Padrino — Hilos del Poder",
    descripcion: "Composición inspirada en El Padrino con la metáfora de los hilos que mueven el poder.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/El Padrino – Hilos del Poder 3.webp",
    imagenSecundaria: "img/optimizadas/productos/El Padrino – Hilos del Poder.webp",
    disponible: true
  },
  {
    id: 189,
    nombre: "Escaleras — Silueta Solitaria",
    descripcion: "Silueta solitaria en una estructura geométrica de escaleras en blanco y negro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Escaleras — Silueta solitaria en estructura geométrica B&N 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Escaleras — Silueta solitaria en estructura geométrica B&N.webp",
    disponible: true
  },
  {
    id: 190,
    nombre: "Harry Potter — Bosque de Azkaban",
    descripcion: "Escena oscura y mágica del bosque de Azkaban con una estética cinematográfica.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Harry Potter – Bosque de Azkaban 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Harry Potter – Bosque de Azkaban.webp",
    disponible: true
  },
  {
    id: 191,
    nombre: "Harry Potter — La Cámara Secreta",
    descripcion: "Póster inspirado en La Cámara Secreta con una composición mágica y misteriosa.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Harry Potter – La Cámara Secreta poster 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Harry Potter – La Cámara Secreta poster.webp",
    disponible: true
  },
  {
    id: 192,
    nombre: "Her — Es un Nuevo Mundo",
    descripcion: "Escena de la película Her con la frase \"Es un nuevo mundo\" y una estética futurista y melancólica.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Her - Es un nuevo mundo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Her - Es un nuevo mundo.webp",
    disponible: true
  },
  {
    id: 193,
    nombre: "Her — Banca de Concreto",
    descripcion: "Escena de Her con el protagonista en una banca de concreto, en una composición urbana y solitaria.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Her (banca de concreto) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Her (banca de concreto).webp",
    disponible: true
  },
  {
    id: 194,
    nombre: "Intoxicados — Llamada de Medianoche",
    descripcion: "Póster de Intoxicados inspirado en la canción No tengo gas, con estética de rock urbano.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Intoxicados – Llamada de Medianoche (No tengo gas) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Intoxicados – Llamada de Medianoche (No tengo gas).webp",
    disponible: true
  },
  {
    id: 195,
    nombre: "Itachi — En el Tejado con Luna Roja",
    descripcion: "Itachi Uchiha sobre un tejado bajo una luna roja rodeado de cuervos en una escena nocturna.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Itachi — En el tejado con luna roja y cuervos 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Itachi — En el tejado con luna roja y cuervos.webp",
    disponible: true
  },
  {
    id: 196,
    nombre: "Itachi — Perfil Oscuro con Destello Arcoíris",
    descripcion: "Perfil de Itachi Uchiha en sombras con un destello arcoíris que atraviesa la composición.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Itachi — Perfil oscuro con destello arcoíris 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Itachi — Perfil oscuro con destello arcoíris.webp",
    disponible: true
  },
  {
    id: 197,
    nombre: "Itachi — Póster Rojo y Negro con Cuervos",
    descripcion: "Póster de Itachi Uchiha en rojo y negro con cuervos y luna, de estética intensa y oscura.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Itachi — Póster rojo y negro con cuervos y luna 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Itachi — Póster rojo y negro con cuervos y luna.webp",
    disponible: true
  },
  {
    id: 198,
    nombre: "Jordan — The GOAT",
    descripcion: "Homenaje a Michael Jordan como el mejor de todos los tiempos, con una composición deportiva y editorial.",
    categoria: "basquet",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Jordan – The GOAT 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Jordan – The GOAT.webp",
    disponible: true
  },
  {
    id: 199,
    nombre: "Jordan — Versión Cómic",
    descripcion: "Michael Jordan reinterpretado con estética de cómic y colores vibrantes.",
    categoria: "basquet",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/jordan – Versión cómic 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Jordan – Versión cómic.webp",
    disponible: true
  },
  {
    id: 200,
    nombre: "La Lista de Schindler — Memoria en Blanco y Negro",
    descripcion: "Homenaje a La Lista de Schindler con una composición en blanco y negro de gran impacto emocional.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/La Lista de Schindler – Memoria en Blanco y Negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/La Lista de Schindler – Memoria en Blanco y Negro.webp",
    disponible: true
  },
  {
    id: 201,
    nombre: "Los Piojos — Civilización en Vivo",
    descripcion: "Los Piojos en escena durante Civilización, capturados en una composición de concierto.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Los Piojos – Civilización en Vivo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Los Piojos – Civilización en Vivo.webp",
    disponible: true
  },
  {
    id: 202,
    nombre: "Los Piojos — Ritual Celeste",
    descripcion: "Los Piojos en una composición de tonos celestes que evoca la mística de sus recitales.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Los Piojos – Ritual Celeste 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Los Piojos – Ritual Celeste.webp",
    disponible: true
  },
  {
    id: 203,
    nombre: "Los Soprano — Edición Especial",
    descripcion: "Póster de Los Soprano con los personajes principales en una composición de edición especial.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Los Soprano – Edición Especial 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Los Soprano – Edición Especial.webp",
    disponible: true
  },
  {
    id: 204,
    nombre: "Messi y Maradona — Herencia",
    descripcion: "Composición que une a Messi y Maradona en un homenaje a la herencia del fútbol argentino.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Messi y Maradona - Herencia 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Messi y Maradona - Herencia.webp",
    disponible: true
  },
  {
    id: 205,
    nombre: "Metallica — Abducción en Vancouver",
    descripcion: "Póster de Metallica inspirado en su concierto en Vancouver con una estética de abducción.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Metallica – Abducción en Vancouver 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Metallica – Abducción en Vancouver.webp",
    disponible: true
  },
  {
    id: 206,
    nombre: "Mónaco — Gran Premio Retro",
    descripcion: "Póster retro del Gran Premio de Mónaco con una estética vintage de los años dorados de la F1.",
    categoria: "f1",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Mónaco - Gran Premio Retro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Mónaco - Gran Premio Retro.webp",
    disponible: true
  },
  {
    id: 207,
    nombre: "Mosaico Musical — Esfera Digital",
    descripcion: "Composición abstracta de una esfera digital formada por elementos musicales y visuales.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Mosaico Musical - Esfera Digital 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Mosaico Musical - Esfera Digital.webp",
    disponible: true
  },
  {
    id: 208,
    nombre: "Nana — Black Stones en Tokyo Dome",
    descripcion: "Homenaje al anime Nana con los Black Stones tocando en el Tokyo Dome, en una escena épica.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Nana – Black Stones en Tokyo Dome 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Nana – Black Stones en Tokyo Dome.webp",
    disponible: true
  },
  {
    id: 209,
    nombre: "Naruto — Itachi en la Nieve (Horizontal)",
    descripcion: "Itachi Uchiha en una composición horizontal bajo la nieve, con una estética fría y melancolólica.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi en la Nieve (Horizontal) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi en la Nieve (Horizontal).webp",
    disponible: true
  },
  {
    id: 210,
    nombre: "Naruto — Itachi Uchiha (Capa Akatsuki)",
    descripcion: "Itachi Uchiha con la capa de la Akatsuki en una composición oscura y poderosa.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha (Capa Akatsuki) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha (Capa Akatsuki).webp",
    disponible: true
  },
  {
    id: 211,
    nombre: "Naruto — Itachi Uchiha (Invocación de Cuervos)",
    descripcion: "Itachi invocando cuervos en una escena de gran intensidad visual y narrativa.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha (Invocación de Cuervos) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha (Invocación de Cuervos).webp",
    disponible: true
  },
  {
    id: 212,
    nombre: "Naruto — Itachi Uchiha (Retrato Oscuro)",
    descripcion: "Retrato oscuro de Itachi Uchiha con una composición de alto contraste y profundidad.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha (Retrato Oscuro) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha (Retrato Oscuro).webp",
    disponible: true
  },
  {
    id: 213,
    nombre: "Naruto — Itachi Uchiha (Revista Ikigai)",
    descripcion: "Itachi Uchiha presentado con estética de revista Ikigai, entre filosofía y poder.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha (Revista Ikigai) 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha (Revista Ikigai).webp",
    disponible: true
  },
  {
    id: 214,
    nombre: "Naruto — Itachi Uchiha & Susanoo",
    descripcion: "Itachi Uchiha invocando a Susanoo en una composición épica de tonos rojos y azules.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha & Susanoo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha & Susanoo.webp",
    disponible: true
  },
  {
    id: 215,
    nombre: "Naruto — Itachi Uchiha",
    descripcion: "Póster clásico de Itachi Uchiha con una composición editorial y estética de anime.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Itachi Uchiha 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Itachi Uchiha.webp",
    disponible: true
  },
  {
    id: 216,
    nombre: "Naruto — Pain Ciudad de la Lluvia",
    descripcion: "Pain en la Ciudad de la Lluvia, con una composición oscura y lluviosa de gran impacto visual.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Naruto – Pain Ciudad de la Lluvia 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Naruto – Pain Ciudad de la Lluvia.webp",
    disponible: true
  },
  {
    id: 217,
    nombre: "Nirvana — Amarillo",
    descripcion: "Póster de Nirvana con una estética amarilla vibrante y tipografía bold del rock alternativo.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Nirvana - Amarillo 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Nirvana - Amarillo.webp",
    disponible: true
  },
  {
    id: 218,
    nombre: "One Piece — Luffy con Casco Vikingo",
    descripcion: "Luffy con capa roja y casco vikingo en la nieve, en una composición aventurera y colorida.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/One piece -Luffy — Capa roja con casco vikingo en la nieve 3.webp",
    imagenSecundaria: "img/optimizadas/productos/One piece -Luffy — Capa roja con casco vikingo en la nieve.webp",
    disponible: true
  },
  {
    id: 219,
    nombre: "One Piece — Rumbo a las Nubes",
    descripcion: "Composición épica de One Piece con los personajes rumbo a las nubes en una aventura sin límites.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/One Piece – Rumbo a las Nubes 3.webp",
    imagenSecundaria: "img/optimizadas/productos/One Piece – Rumbo a las Nubes.webp",
    disponible: true
  },
  {
    id: 220,
    nombre: "One Piece — Zoro Cristal Roto",
    descripcion: "Zoro de One Piece en una composición de cristal roto con tonos intensos y dinámicos.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/One Piece – Zoro Cristal Roto 3.webp",
    imagenSecundaria: "img/optimizadas/productos/One Piece – Zoro Cristal Roto.webp",
    disponible: true
  },
  {
    id: 221,
    nombre: "Pain — Mirada Rinnegan",
    descripcion: "Pain con su mirada Rinnegan asomando tras el cuello de la capa Akatsuki, en una escena oscura.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pain — Mirada Rinnegan tras el cuello Akatsuki 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pain — Mirada Rinnegan tras el cuello Akatsuki.webp",
    disponible: true
  },
  {
    id: 222,
    nombre: "Pain — Tendo con Rinnegan y Escombros",
    descripcion: "Pain Tendo con los ojos Rinnegan entre escombros en una composición devastadora.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pain — Tendo con Rinnegan y escombros 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pain — Tendo con Rinnegan y escombros.webp",
    disponible: true
  },
  {
    id: 223,
    nombre: "Pánico y Locura en Las Vegas — Ilustración Retro",
    descripcion: "Ilustración retro inspirada en Miedo y Asco en Las Vegas con una estética psicodélica de época.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pánico y locura en Las Vegas - Ilustración Retro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pánico y locura en Las Vegas - Ilustración Retro.webp",
    disponible: true
  },
  {
    id: 224,
    nombre: "Pánico y Locura en Las Vegas — Psicodelia",
    descripcion: "Versión psicodélica de Miedo y Asco en Las Vegas con colores explosivos y composición alucinante.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pánico y locura en Las Vegas - Psicodelia 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pánico y locura en Las Vegas - Psicodelia.webp",
    disponible: true
  },
  {
    id: 225,
    nombre: "Pink Floyd — Collage Psicodélico",
    descripcion: "Collage psicodélico de Pink Floyd con imágenes icónicas de la banda y su universo visual.",
    categoria: "cine-musica",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pink Floyd – Collage Psicodélico 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pink Floyd – Collage Psicodélico.webp",
    disponible: true
  },
  {
    id: 226,
    nombre: "Puente — Arquitectura Atirantada",
    descripcion: "Composición en blanco y negro de un puente atirantado con líneas geométricas y elegancia estructural.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Puente — Arquitectura atirantada en blanco y negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Puente — Arquitectura atirantada en blanco y negro.webp",
    disponible: true
  },
  {
    id: 227,
    nombre: "Retrato B&N — Sombrero Tramado",
    descripcion: "Retrato en blanco y negro con sombrero tramado y sombras sobre el rostro, de estética cinematográfica.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato B&N — Sombrero tramado y sombras sobre el rostro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato B&N — Sombrero tramado y sombras sobre el rostro.webp",
    disponible: true
  },
  {
    id: 228,
    nombre: "Ryu — Street Fighter",
    descripcion: "Póster de Ryu de Street Fighter con una composición de combate y estética de videojuego clásico.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Ryu – Street Fighter 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Ryu – Street Fighter.webp",
    disponible: true
  },
  {
    id: 229,
    nombre: "Scarface — Imperio Neón",
    descripcion: "Tony Montana en una composición neón que evoca el poder y la caída del imperio de Scarface.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Scarface – Imperio Neón 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Scarface – Imperio Neón.webp",
    disponible: true
  },
  {
    id: 230,
    nombre: "Slam Dunk — Shohoku",
    descripcion: "El equipo Shohoku de Slam Dunk en una composición grupal dinámica y llena de energía.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Slam Dunk – Shohoku 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Slam Dunk – Shohoku.webp",
    disponible: true
  },
  {
    id: 231,
    nombre: "Fotografía sin título",
    descripcion: "Imagen sin metadatos disponibles.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/20261219_230111_063.webp",
    imagenSecundaria: "img/optimizadas/productos/20261219_230111_063.webp",
    disponible: true
  },
  {
    id: 232,
    nombre: "Pasillo de arcos en blanco y negro",
    descripcion: "Pasillo de arcos con luces cenitales en composición arquitectónica monocromática.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Arquitectura - Pasillo de arcos en blanco y negro con luces cenitales 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Arquitectura - Pasillo de arcos en blanco y negro con luces cenitales.webp",
    disponible: true
  },
  {
    id: 233,
    nombre: "Figura con halo rojo y esfera",
    descripcion: "Arte conceptual con figura, halo rojo y esfera sobre fondo gris.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Arte conceptual - Figura con halo rojo y esfera sobre fondo gris 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Arte conceptual - Figura con halo rojo y esfera sobre fondo gris.webp",
    disponible: true
  },
  {
    id: 234,
    nombre: "Busto con corona de espinas",
    descripcion: "Arte sacro: busto con corona de espinas dorada sobre fondo ocre.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Arte sacro - Busto con corona de espinas dorada sobre fondo ocre 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Arte sacro - Busto con corona de espinas dorada sobre fondo ocre.webp",
    disponible: true
  },
  {
    id: 235,
    nombre: "Bandada en movimiento",
    descripcion: "Bandada en movimiento, barrido monocromático.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Bandada en movimiento – Barrido monocromático 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Bandada en movimiento – Barrido monocromático.webp",
    disponible: true
  },
  {
    id: 236,
    nombre: "Better Call Saul – Saul Goodman",
    descripcion: "Saul Goodman en pose con manos arriba, formato horizontal.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Better Call Saul - Saul Goodman en pose con manos arriba en formato horizontal 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Better Call Saul - Saul Goodman en pose con manos arriba en formato horizontal.webp",
    disponible: true
  },
  {
    id: 237,
    nombre: "Bleach – Ichigo Kurosaki",
    descripcion: "Ichigo Kurosaki con máscara hollow y sol carmesí entre ruinas.",
    categoria: "anime",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Bleach -Ichigo Kurosaki -Ruinas con máscara hollow y sol carmesí 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Bleach -Ichigo Kurosaki -Ruinas con máscara hollow y sol carmesí.webp",
    disponible: true
  },
  {
    id: 238,
    nombre: "Brida carmesí – Perfil ecuestre",
    descripcion: "Perfil ecuestre en estudio, brida carmesí.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Brida carmesí – Perfil ecuestre en estudio 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Brida carmesí – Perfil ecuestre en estudio.webp",
    disponible: true
  },
  {
    id: 239,
    nombre: "Caballo de ajedrez",
    descripcion: "Sombra de guerrero a caballo sobre fondo gris.",
    categoria: "ajedrez",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Caballo de ajedrez - Sombra de guerrero a caballo sobre fondo gris_mockup 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Caballo de ajedrez - Sombra de guerrero a caballo sobre fondo gris_mockup.webp",
    disponible: true
  },
  {
    id: 240,
    nombre: "Caballo vendado",
    descripcion: "Caballo vendado, horizonte de niebla roja.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Caballo vendado – Horizonte de niebla roja 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Caballo vendado – Horizonte de niebla roja.webp",
    disponible: true
  },
  {
    id: 241,
    nombre: "Cielo turquesa",
    descripcion: "Cielo turquesa, impulso hacia las nubes.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cielo turquesa – Impulso hacia las nubes 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cielo turquesa – Impulso hacia las nubes.webp",
    disponible: true
  },
  {
    id: 242,
    nombre: "Cometa al viento",
    descripcion: "Cometa al viento, sombras sobre cal.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Cometa al viento – Sombras sobre cal 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Cometa al viento – Sombras sobre cal.webp",
    disponible: true
  },
  {
    id: 243,
    nombre: "Maradona – Saludo y beso en el Bosque",
    descripcion: "Diego Maradona saluda y besa en el Bosque con la campera de Gimnasia.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Diego Maradona - Saludo y beso en el Bosque con campera de Gimnasia_mockup 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Diego Maradona - Saludo y beso en el Bosque con campera de Gimnasia_mockup.webp",
    disponible: true
  },
  {
    id: 244,
    nombre: "Dragon Ball – Vegeta",
    descripcion: "Vegeta mirando hacia la lluvia bajo cielo tormentoso.",
    categoria: "anime",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Dragon Ball - egeta - Mirando hacia la lluvia bajo cielo tormentoso 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Dragon Ball - egeta - Mirando hacia la lluvia bajo cielo tormentoso.webp",
    disponible: true
  },
  {
    id: 245,
    nombre: "El Resplandor – Wendy Torrance",
    descripcion: "Wendy Torrance tras la puerta rota en tonos azules.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/El Resplandor - Wendy Torrance tras la puerta rota en tonos azules 3.webp",
    imagenSecundaria: "img/optimizadas/productos/El Resplandor - Wendy Torrance tras la puerta rota en tonos azules.webp",
    disponible: true
  },
  {
    id: 246,
    nombre: "Elefantes – Encuentro de trompas",
    descripcion: "Encuentro de trompas de elefantes.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Elefantes – Encuentro de trompas 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Elefantes – Encuentro de trompas.webp",
    disponible: true
  },
  {
    id: 247,
    nombre: "Escalera brutalista",
    descripcion: "Perspectiva en vacío de escalera brutalista.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Escalera brutalista – Perspectiva en el vacío 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Escalera brutalista – Perspectiva en el vacío.webp",
    disponible: true
  },
  {
    id: 248,
    nombre: "Estadio Juan Carmelo Zerillo – Panorámica",
    descripcion: "Panorámica del Estadio Juan Carmelo Zerillo con cielo despejado y humo azul.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Estadio Juan Carmelo Zerillo - Panorámica con cielo despejado y humo azul_mockup 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Estadio Juan Carmelo Zerillo - Panorámica con cielo despejado y humo azul_mockup.webp",
    disponible: true
  },
  {
    id: 249,
    nombre: "Estadio Juan Carmelo Zerillo – Vista aérea",
    descripcion: "Vista aérea del Estadio Juan Carmelo Zerillo con humo azul y blanco.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Estadio Juan Carmelo Zerillo - Vista aérea con humo azul y blanco 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Estadio Juan Carmelo Zerillo - Vista aérea con humo azul y blanco.webp",
    disponible: true
  },
  {
    id: 250,
    nombre: "Evangelion – Lilith",
    descripcion: "Lilith sobre cruz roja con lanza y tipografía Evangelion.",
    categoria: "anime",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Evangelion -Lilith - Póster sobre cruz roja con lanza y tipografía Evangelion 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Evangelion -Lilith - Póster sobre cruz roja con lanza y tipografía Evangelion.webp",
    disponible: true
  },
  {
    id: 251,
    nombre: "Imagen generada",
    descripcion: "Imagen generada por IA.",
    categoria: "otros",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Gemini_Generated_Image_89fc05997228ac32.webp",
    imagenSecundaria: "img/optimizadas/productos/Gemini_Generated_Image_89fc05997228ac32.webp",
    disponible: true
  },
  {
    id: 252,
    nombre: "Gimnasia – Detalle de escudo",
    descripcion: "Detalle de escudo bordado en camiseta azul y blanca de Gimnasia.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Gimnasia - Detalle de escudo bordado en camiseta azul y blanca 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Gimnasia - Detalle de escudo bordado en camiseta azul y blanca.webp",
    disponible: true
  },
  {
    id: 253,
    nombre: "Gimnasia – Hinchada Lobo",
    descripcion: "Hinchada Lobo de Gimnasia.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Gimnasia - Hinchada lobo.webp",
    imagenSecundaria: "img/optimizadas/productos/Gimnasia - Hinchada lobo.webp",
    disponible: true
  },
  {
    id: 254,
    nombre: "Gimnasia – Hinchada y lobo",
    descripcion: "Hinchada y lobo de Gimnasia.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Gimnasia - Hinchada y lobo3.webp",
    imagenSecundaria: "img/optimizadas/productos/Gimnasia - Hinchada y lobo3.webp",
    disponible: true
  },
  {
    id: 255,
    nombre: "Grilla urbana",
    descripcion: "Silueta en contrapicado sobre grilla urbana.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Grilla urbana – Silueta en contrapicado 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Grilla urbana – Silueta en contrapicado.webp",
    disponible: true
  },
  {
    id: 256,
    nombre: "Figura femenina y gacela",
    descripcion: "Ilustración editorial: figura femenina y gacela en tonos terracota.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Ilustración editorial - Figura femenina y gacela en tonos terracota 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Ilustración editorial - Figura femenina y gacela en tonos terracota.webp",
    disponible: true
  },
  {
    id: 257,
    nombre: "Gimnasia – Hinchada y bandera del Lobo",
    descripcion: "Hinchada y bandera del Lobo detrás del arco.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/imnasia - Hinchada y bandera del Lobo detrás del arco 3.webp",
    imagenSecundaria: "img/optimizadas/productos/imnasia - Hinchada y bandera del Lobo detrás del arco.webp",
    disponible: true
  },
  {
    id: 258,
    nombre: "Jaula y libertad",
    descripcion: "Contraste en blanco y negro: jaula y libertad.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Jaula y libertad – Contraste en blanco y negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Jaula y libertad – Contraste en blanco y negro.webp",
    disponible: true
  },
  {
    id: 259,
    nombre: "Lechuza común",
    descripcion: "Plumas de lechuza común en contraluz.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Lechuza común – Plumas en contraluz 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Lechuza común – Plumas en contraluz.webp",
    disponible: true
  },
  {
    id: 260,
    nombre: "Léon – Póster minimalista",
    descripcion: "Póster minimalista en crema con silueta roja.",
    categoria: "cine",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Leon - Póster minimalista en crema con silueta roja 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Leon - Póster minimalista en crema con silueta roja.webp",
    disponible: true
  },
  {
    id: 261,
    nombre: "Leopardo – Descenso en espiral",
    descripcion: "Descenso en espiral del leopardo.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Leopardo – Descenso en espiral 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Leopardo – Descenso en espiral.webp",
    disponible: true
  },
  {
    id: 262,
    nombre: "Arco de piedra con luna llena",
    descripcion: "Arco de piedra iluminado con luna llena.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Paisaje natural - Arco de piedra iluminado con luna llena 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Paisaje natural - Arco de piedra iluminado con luna llena.webp",
    disponible: true
  },
  {
    id: 263,
    nombre: "Pura sangre negro",
    descripcion: "Retrato sobre carmín de pura sangre negro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Pura sangre negro – Retrato sobre carmín 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Pura sangre negro – Retrato sobre carmín.webp",
    disponible: true
  },
  {
    id: 264,
    nombre: "Perfil con turbante estampado",
    descripcion: "Retrato artístico: perfil con turbante estampado y sol ocre.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato artístico - Perfil con turbante estampado y sol ocre 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato artístico - Perfil con turbante estampado y sol ocre.webp",
    disponible: true
  },
  {
    id: 265,
    nombre: "Rostro con serpiente blanca",
    descripcion: "Retrato conceptual: rostro con serpiente blanca y pecas.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato conceptual - Rostro con serpiente blanca y pecas 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato conceptual - Rostro con serpiente blanca y pecas.webp",
    disponible: true
  },
  {
    id: 266,
    nombre: "Retrato cromático",
    descripcion: "Iluminación azul y dorada sobre fondo cobalto.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato cromático - Iluminación azul y dorada sobre fondo cobalto 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato cromático - Iluminación azul y dorada sobre fondo cobalto.webp",
    disponible: true
  },
  {
    id: 267,
    nombre: "Retrato de perfil",
    descripcion: "Doble exposición en blanco y negro con movimiento.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato de perfil - Doble exposición en blanco y negro con movimiento 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato de perfil - Doble exposición en blanco y negro con movimiento.webp",
    disponible: true
  },
  {
    id: 268,
    nombre: "Rostrofemenino con luz naranja",
    descripcion: "Retrato editorial: rostro femenino con barrido de luz naranja.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato editorial - Rostro femenino con barrido de luz naranja 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato editorial - Rostro femenino con barrido de luz naranja.webp",
    disponible: true
  },
  {
    id: 269,
    nombre: "Retrato en movimiento - Mirada fragmentada en blanco y negro",
    descripcion: "Retrato en movimiento: mirada fragmentada en blanco y negro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato en movimiento - Mirada fragmentada en blanco y negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato en movimiento - Mirada fragmentada en blanco y negro.webp",
    disponible: true
  },
  {
    id: 270,
    nombre: "Retrato lumínico",
    descripcion: "Proyección geométrica de puntos y líneas sobre rostro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato lumínico - Proyección geométrica de puntos y líneas sobre rostro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato lumínico - Proyección geométrica de puntos y líneas sobre rostro.webp",
    disponible: true
  },
  {
    id: 271,
    nombre: "Retrato urbano",
    descripcion: "Gafas reflectantes bajo cúpula geométrica en blanco y negro.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Retrato urbano - Gafas reflectantes bajo cúpula geométrica en blanco y negro 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Retrato urbano - Gafas reflectantes bajo cúpula geométrica en blanco y negro.webp",
    disponible: true
  },
  {
    id: 272,
    nombre: "Sede Gimnasia y Esgrima La Plata",
    descripcion: "Fachada y escudo de la Sede Gimnasia y Esgrima La Plata con bandera al viento.",
    categoria: "futbol",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Sede Gimnasia y Esgrima La Plata - Fachada y escudo con bandera al viento_mockup 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Sede Gimnasia y Esgrima La Plata - Fachada y escudo con bandera al viento_mockup.webp",
    disponible: true
  },
  {
    id: 273,
    nombre: "Vacas holando",
    descripcion: "Mirada tras el poste de vacas holando.",
    categoria: "arte",
    variantes: [VARIANTES.plastico, VARIANTES.enchapado],
    imagenPrincipal: "img/optimizadas/productos/Vacas holando – Mirada tras el poste 3.webp",
    imagenSecundaria: "img/optimizadas/productos/Vacas holando – Mirada tras el poste.webp",
    disponible: true
  }
];

PRODUCTOS.forEach(producto => {
  producto.variantes = producto.variantes.filter(variante => variante.disponible !== false);
});
