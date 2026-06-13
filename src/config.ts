// ============================================================
// KONFIGURAZIOA / CONFIGURACIÓN
// Aldatu hemen festa xehetasunak / Edita aquí los datos de la fiesta
// ============================================================

export const config = {
  // Neskatoaren izena / Nombre de la niña
  childName: "Adele",

  // Festaren data eta ordua / Fecha y hora de la fiesta
  // Formatua / Formato: "YYYY-MM-DDTHH:MM:SS"
  eventDate: new Date("2026-06-21T16:30:00"),

  // Kokapena / Ubicación
  location: {
    name: "UK Skatepark",
    address: "Berango, Bizkaia",
    // Koordinatuak Google Maps-etik / Coordenadas de Google Maps
    // Eskuratu hemen / Obtenerlas en: maps.google.com → botón derecho → "¿Qué hay aquí?"
    lat: 43.37243215734914,
    lng: -2.998344718135413,
    zoom: 15,
  },
};
