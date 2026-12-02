/**
 * Guarda las respuestas del quiz en una Google Sheet.
 *
 * Cómo usarlo:
 * 1. Crea una Google Sheet en tu cuenta (https://sheets.new).
 * 2. En la hoja: Extensiones > Apps Script.
 * 3. Borra el contenido y pega este código; guarda.
 * 4. Implementar > Nueva implementación > Aplicación web.
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 *    - Autoriza el permiso cuando lo pida.
 * 5. Copia la URL "URL de la aplicación web" y pégala en index.html:
 *       const CONFIG = { hoja: "AQUI_LA_URL", ... }
 *
 * Cada envío agrega una fila con evento, fecha, datos del asistente,
 * calificación, puntaje, sugerencia para próximos eventos y el detalle
 * de las 6 respuestas del quiz.
 */

function doPost(e) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (hoja.getLastRow() === 0) {
    hoja.appendRow([
      "Evento",
      "Fecha",
      "Nombre",
      "Celular",
      "Correo",
      "Calificación",
      "Puntaje",
      "Mejora para próximos eventos",
      "Detalle de respuestas"
    ]);
    hoja.getRange(1, 1, 1, 9).setFontWeight("bold");
  }

  let datos;
  try {
    datos = JSON.parse(e.parameter.data);
  } catch (error) {
    datos = { error: "Datos no válidos" };
  }

  hoja.appendRow([
    datos.evento || "Conexión Empresarial",
    new Date(),
    datos.nombre || "",
    datos.numero || "",
    datos.correo || "",
    datos.calificacion || "",
    datos.puntaje || "",
    datos.mejora || "",
    JSON.stringify(datos.respuestas || [])
  ]);

  return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
}

/** Solo para probar: abre la URL del Web App y debe mostrar "OK". */
function doGet() {
  return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
}
