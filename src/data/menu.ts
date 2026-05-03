export interface Product {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  ingredientes: string;
  precio: number;
  alergenos: string[];
  disponible: boolean;
  imagen_url: string;
}

export const menuData: Product[] = [
  {
    "id": "1",
    "categoria": "Entrantes",
    "nombre": "Jamón Ibérico de Bellota",
    "descripcion": "Jamón 100% ibérico cortado a cuchillo (80g)",
    "ingredientes": "Jamón ibérico, AOVE, picos",
    "precio": 26,
    "alergenos": [
      "Gluten"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "2",
    "categoria": "Entrantes",
    "nombre": "Tabla de Quesos Nacionales",
    "descripcion": "Selección de 4 quesos con membrillo y nueces",
    "ingredientes": "Manchego, Idiazábal, Mahón, Cabrales",
    "precio": 18.5,
    "alergenos": [
      "Lácteos",
      "Frutos de cáscara"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "3",
    "categoria": "Entrantes",
    "nombre": "Croquetas de Jamón (6 ud)",
    "descripcion": "Cremosas y crujientes siguiendo receta tradicional",
    "ingredientes": "Leche, harina, jamón, huevo",
    "precio": 12,
    "alergenos": [
      "Gluten",
      "Lácteos",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "4",
    "categoria": "Entrantes",
    "nombre": "Croquetas de Boletus (6 ud)",
    "descripcion": "Sabor intenso a setas de temporada",
    "ingredientes": "Leche, harina, boletus edulis",
    "precio": 12,
    "alergenos": [
      "Gluten",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "5",
    "categoria": "Entrantes",
    "nombre": "Bravas Orange",
    "descripcion": "Patatas triple cocción con alioli cítrico y brava",
    "ingredientes": "Patatas, ajo, naranja, pimentón",
    "precio": 9.5,
    "alergenos": [
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "6",
    "categoria": "Entrantes",
    "nombre": "Pulpo a la Brasa",
    "descripcion": "Sobre crema de patata trufada y pimentón",
    "ingredientes": "Pulpo, patata, aceite de trufa",
    "precio": 22.5,
    "alergenos": [
      "Moluscos",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "7",
    "categoria": "Entrantes",
    "nombre": "Calamares a la Romana",
    "descripcion": "Anillas de calamar fresco con rebozado ligero",
    "ingredientes": "Calamar, harina, limón",
    "precio": 15,
    "alergenos": [
      "Gluten",
      "Moluscos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "8",
    "categoria": "Entrantes",
    "nombre": "Gambas al Ajillo",
    "descripcion": "Gamba blanca con ajos laminados y guindilla",
    "ingredientes": "Gambas, ajo, guindilla, AOVE",
    "precio": 16.5,
    "alergenos": [
      "Crustáceos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "9",
    "categoria": "Entrantes",
    "nombre": "Ensaladilla Rusa Premium",
    "descripcion": "Con ventresca de atún y regañás",
    "ingredientes": "Patata, huevo, ventresca, mayonesa",
    "precio": 11,
    "alergenos": [
      "Huevos",
      "Pescado",
      "Gluten"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "10",
    "categoria": "Entrantes",
    "nombre": "Pimientos de Padrón",
    "descripcion": "Algunos pican y otros no, fritos con sal gorda",
    "ingredientes": "Pimientos, sal gorda",
    "precio": 7.5,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "11",
    "categoria": "Cuchara",
    "nombre": "Gazpacho Andaluz",
    "descripcion": "Sopa fría de tomate con toque de naranja",
    "ingredientes": "Tomate, pepino, naranja, pimiento",
    "precio": 7,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "12",
    "categoria": "Cuchara",
    "nombre": "Salmorejo Cordobés",
    "descripcion": "Con virutas de jamón y huevo duro",
    "ingredientes": "Tomate, pan, AOVE, jamón, huevo",
    "precio": 8.5,
    "alergenos": [
      "Gluten",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "13",
    "categoria": "Cuchara",
    "nombre": "Fabada Asturiana",
    "descripcion": "Receta tradicional con compango artesano",
    "ingredientes": "Alubias, chorizo, morcilla, lacón",
    "precio": 14.5,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "14",
    "categoria": "Cuchara",
    "nombre": "Crema de Calabaza y Naranja",
    "descripcion": "Suave y sedosa con semillas de calabaza",
    "ingredientes": "Calabaza, naranja, jengibre",
    "precio": 7.5,
    "alergenos": [
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "15",
    "categoria": "Ensaladas",
    "nombre": "Ensalada de Tomate y Ventresca",
    "descripcion": "Tomate rosa con ventresca de atún y cebolla",
    "ingredientes": "Tomate, ventresca, cebolla roja",
    "precio": 13,
    "alergenos": [
      "Pescado"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "16",
    "categoria": "Ensaladas",
    "nombre": "Ensalada de Queso de Cabra",
    "descripcion": "Mix de brotes, frutos secos y vinagreta de miel",
    "ingredientes": "Brotes, queso cabra, nueces, miel",
    "precio": 12.5,
    "alergenos": [
      "Lácteos",
      "Frutos de cáscara"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "17",
    "categoria": "Arroces",
    "nombre": "Paella de Marisco",
    "descripcion": "Arroz bomba con gambas, calamar y mejillón",
    "ingredientes": "Arroz, gambas, calamar, mejillón",
    "precio": 21,
    "alergenos": [
      "Crustáceos",
      "Moluscos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "18",
    "categoria": "Arroces",
    "nombre": "Paella Valenciana",
    "descripcion": "Pollo, conejo y verdura de la huerta",
    "ingredientes": "Arroz, pollo, conejo, judía verde",
    "precio": 19.5,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "19",
    "categoria": "Arroces",
    "nombre": "Arroz del Senyoret",
    "descripcion": "Todo pelado, listo para comer",
    "ingredientes": "Arroz, gambas, calamar, pescado",
    "precio": 22,
    "alergenos": [
      "Crustáceos",
      "Pescado"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "20",
    "categoria": "Arroces",
    "nombre": "Arroz Negro",
    "descripcion": "Con sepia y alioli de su tinta",
    "ingredientes": "Arroz, sepia, tinta, ajo",
    "precio": 20,
    "alergenos": [
      "Moluscos",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "21",
    "categoria": "Arroces",
    "nombre": "Fideuá de Gandía",
    "descripcion": "Fideo fino con marisco y fondo de pescado",
    "ingredientes": "Fideos, gambas, cigalas",
    "precio": 19,
    "alergenos": [
      "Gluten",
      "Crustáceos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "22",
    "categoria": "Arroces",
    "nombre": "Arroz de Verduras",
    "descripcion": "De temporada con alcachofas y espárragos",
    "ingredientes": "Arroz, alcachofas, espárragos",
    "precio": 17.5,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "23",
    "categoria": "Carnes",
    "nombre": "Solomillo de Ternera",
    "descripcion": "A la brasa con sal maldon y patatas",
    "ingredientes": "Solomillo ternera, patata",
    "precio": 24.5,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "24",
    "categoria": "Carnes",
    "nombre": "Entrecot de Vaca Madurada",
    "descripcion": "350g de carne con 30 días de maduración",
    "ingredientes": "Lomo alto de vaca",
    "precio": 22,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "25",
    "categoria": "Carnes",
    "nombre": "Chuletón de Ávila (1kg)",
    "descripcion": "Ideal para compartir, a la piedra",
    "ingredientes": "Chuletón de ternera",
    "precio": 58,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "26",
    "categoria": "Carnes",
    "nombre": "Carrilleras al Vino Tinto",
    "descripcion": "Cocinadas a baja temperatura (12 horas)",
    "ingredientes": "Carrilleras cerdo, vino tinto",
    "precio": 18,
    "alergenos": [
      "Sulfitos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "27",
    "categoria": "Carnes",
    "nombre": "Cordero Lechal Asado",
    "descripcion": "Pierna o paletilla con patatas panadera",
    "ingredientes": "Cordero, patatas, ajo",
    "precio": 26,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "28",
    "categoria": "Carnes",
    "nombre": "Cachopo Asturiano",
    "descripcion": "Relleno de jamón y queso de oscos",
    "ingredientes": "Ternera, jamón, queso, pan rallado",
    "precio": 23.5,
    "alergenos": [
      "Gluten",
      "Lácteos",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "29",
    "categoria": "Carnes",
    "nombre": "Secreto Ibérico",
    "descripcion": "Con reducción de naranja y miel",
    "ingredientes": "Cerdo ibérico, naranja, miel",
    "precio": 19,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "30",
    "categoria": "Carnes",
    "nombre": "Hamburguesa Orange",
    "descripcion": "200g buey, queso manchego y cebolla naranja",
    "ingredientes": "Buey, manchego, brioche",
    "precio": 16,
    "alergenos": [
      "Gluten",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "31",
    "categoria": "Pescados",
    "nombre": "Lubina a la Sal",
    "descripcion": "Elaboración mínima 20 min, pieza entera",
    "ingredientes": "Lubina, sal marina",
    "precio": 21,
    "alergenos": [
      "Pescado"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "32",
    "categoria": "Pescados",
    "nombre": "Merluza a la Pincho",
    "descripcion": "A la plancha o en salsa verde",
    "ingredientes": "Merluza, almejas, perejil",
    "precio": 22.5,
    "alergenos": [
      "Pescado",
      "Moluscos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "33",
    "categoria": "Pescados",
    "nombre": "Bacalao al Pil-Pil",
    "descripcion": "Lomo confitado en emulsión de AOVE y ajo",
    "ingredientes": "Bacalao, aceite, ajo",
    "precio": 20,
    "alergenos": [
      "Pescado"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "34",
    "categoria": "Pescados",
    "nombre": "Salmón a la Naranja",
    "descripcion": "Filete a la plancha con glaseado cítrico",
    "ingredientes": "Salmón, naranja, soja",
    "precio": 18.5,
    "alergenos": [
      "Pescado",
      "Soja"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "35",
    "categoria": "Pescados",
    "nombre": "Atún Rojo de Almadraba",
    "descripcion": "Vuelta y vuelta con sésamo",
    "ingredientes": "Atún rojo, sésamo, soja",
    "precio": 26,
    "alergenos": [
      "Pescado",
      "Sésamo"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "36",
    "categoria": "Pescados",
    "nombre": "Rodaballo Salvaje",
    "descripcion": "Al horno con refrito de ajos",
    "ingredientes": "Rodaballo, ajos, guindilla",
    "precio": 25,
    "alergenos": [
      "Pescado"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "37",
    "categoria": "Vegetariano",
    "nombre": "Lasaña de Verduras",
    "descripcion": "Con bechamel ligera y queso gratinado",
    "ingredientes": "Pasta, calabacín, berenjena, leche",
    "precio": 14,
    "alergenos": [
      "Gluten",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "38",
    "categoria": "Vegetariano",
    "nombre": "Berenjenas con Miel",
    "descripcion": "Crujientes con miel de caña",
    "ingredientes": "Berenjena, harina, miel",
    "precio": 10.5,
    "alergenos": [
      "Gluten"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "39",
    "categoria": "Vegetariano",
    "nombre": "Parrillada de Verduras",
    "descripcion": "De la huerta a la brasa con romesco",
    "ingredientes": "Verduras variadas, salsa romesco",
    "precio": 13.5,
    "alergenos": [
      "Frutos de cáscara"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "40",
    "categoria": "Infantiles",
    "nombre": "Fingers de Pollo Caseros",
    "descripcion": "Pechuga de pollo empanada con patatas",
    "ingredientes": "Pollo, pan rallado, patatas",
    "precio": 9,
    "alergenos": [
      "Gluten",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "41",
    "categoria": "Postres",
    "nombre": "Tarta de Queso Fluida",
    "descripcion": "La especialidad de la casa, muy cremosa",
    "ingredientes": "Queso crema, huevos, azúcar",
    "precio": 7.5,
    "alergenos": [
      "Lácteos",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "42",
    "categoria": "Postres",
    "nombre": "Torrija Caramelizada",
    "descripcion": "Brioche empapado en leche con helado",
    "ingredientes": "Pan brioche, leche, azúcar",
    "precio": 8,
    "alergenos": [
      "Gluten",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "43",
    "categoria": "Postres",
    "nombre": "Crema Catalana",
    "descripcion": "Con azúcar quemado al momento",
    "ingredientes": "Leche, yema huevo, canela",
    "precio": 6.5,
    "alergenos": [
      "Lácteos",
      "Huevos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "44",
    "categoria": "Postres",
    "nombre": "Coulant de Chocolate",
    "descripcion": "Corazón fundido con helado de vainilla",
    "ingredientes": "Chocolate, mantequilla, harina",
    "precio": 7,
    "alergenos": [
      "Gluten",
      "Lácteos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "45",
    "categoria": "Postres",
    "nombre": "Sorbete de Naranja y Cava",
    "descripcion": "Refrescante y digestivo",
    "ingredientes": "Naranja, cava, azúcar",
    "precio": 6,
    "alergenos": [
      "Sulfitos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1551024506-0efabc4158c8?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "46",
    "categoria": "Bebidas",
    "nombre": "Vino Tinto (Copa)",
    "descripcion": "Rioja Crianza",
    "ingredientes": "Uva Tempranillo",
    "precio": 4,
    "alergenos": [
      "Sulfitos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "47",
    "categoria": "Bebidas",
    "nombre": "Vino Blanco (Copa)",
    "descripcion": "Albariño Rias Baixas",
    "ingredientes": "Uva Albariño",
    "precio": 4.2,
    "alergenos": [
      "Sulfitos"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "48",
    "categoria": "Bebidas",
    "nombre": "Cerveza de Grifo",
    "descripcion": "Caña 33cl Lager",
    "ingredientes": "Agua, malta, lúpulo",
    "precio": 3,
    "alergenos": [
      "Gluten"
    ],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "49",
    "categoria": "Bebidas",
    "nombre": "Refresco Orange",
    "descripcion": "Zumo de naranja natural recién exprimido",
    "ingredientes": "Naranjas 100%",
    "precio": 3.8,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    "id": "50",
    "categoria": "Bebidas",
    "nombre": "Café / Infusión",
    "descripcion": "Café arábica 100% o selección de tés",
    "ingredientes": "Café o hierbas",
    "precio": 2.2,
    "alergenos": [],
    "disponible": true,
    "imagen_url": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"
  }
];
