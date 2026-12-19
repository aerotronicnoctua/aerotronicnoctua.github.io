/* =====================================================================
   BITÁCORA DE AVANCES — Aerotronic Noctua
   ---------------------------------------------------------------------
   Para agregar un avance, copia uno de los bloques { ... }, pégalo
   ARRIBA de todos (el más reciente va primero) y cambia sus datos.

   fecha  : texto libre, por ejemplo "Enero 2027" o "15 de enero de 2027".
            Si la dejas vacía ("") se mostrará "Fecha por confirmar".
   titulo : frase corta de lo que pasó.
   texto  : 1 a 3 líneas explicando el avance.
   foto   : ruta de la imagen dentro de la carpeta img/ (o "" si no hay).
   pie    : descripción corta de la foto (la leen los lectores de pantalla).

   No olvides la coma entre bloques.
   ===================================================================== */

const BITACORA = [
  {
    fecha: "", // EDITAR: fecha del maquinado
    titulo: "Maquinado de las piezas del motor",
    texto: "Empezamos a fabricar en el taller de la facultad la carcasa del motor y la tobera de Ignis II, trabajando en torno a partir de barra de aluminio.",
    foto: "img/taller-torno.jpg",
    pie: "Integrantes del equipo trabajando en el torno del taller"
  },
  {
    fecha: "Septiembre 2026",
    titulo: "Diseño preliminar de Ignis II",
    texto: "Cerramos el diseño preliminar: motor de KNSB con 1277 N·s de impulso total, recuperación redundante mecánica-neumática y telemetría con ESP32 y LoRa, validados con simulaciones de flujo y de vuelo.",
    foto: "img/infografia-ignis2.jpg",
    pie: "Infografía del diseño preliminar de Ignis II"
  },
  {
    fecha: "19 de mayo de 2026",
    titulo: "Primer Encuentro de Escuderías y Capítulos Estudiantiles",
    texto: "Presentamos nuestro trabajo en Ciudad Universitaria, invitados por la Facultad de Ingeniería de la UNAM, que nos entregó un agradecimiento por nuestra participación.",
    foto: "img/escuderias-equipo.jpg",
    pie: "Integrantes de Aerotronic Noctua en el Encuentro de Escuderías 2026"
  },
  {
    fecha: "18 al 21 de noviembre de 2025",
    titulo: "Primer lugar en ENMICE 2025 con Ignis I",
    texto: "Con nuestro primer cohete ganamos el primer lugar en la categoría de Presentación de Proyecto del Encuentro Mexicano de Ingeniería en Cohetería Experimental, en Jalisco.",
    foto: "img/enmice-grupo.jpg",
    pie: "El equipo con el reconocimiento de ENMICE 2025 en la Laguna de Sayula"
  }
];
