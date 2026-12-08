/**
 * Google Apps Script para guardar las confirmaciones del cumple de Gonso en una hoja.
 * 1. Crea una Hoja de cálculo de Google nueva.
 * 2. Extensiones > Apps Script. Borra lo que haya y pega este código. Guarda.
 * 3. Implementar > Nueva implementación > Tipo: Aplicación web.
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 * 4. Copia la URL que termina en /exec y pégala en SHEET_URL dentro de index.html.
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Fecha", "Nombre", "Asistencia", "Intolerancias", "Disfraz", "Mensaje"]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  const d = JSON.parse(e.postData.contents);
  const clean = v => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, 400);
  sheet.appendRow([clean(d.fecha), clean(d.nombre), clean(d.asiste), clean(d.intolerancias), clean(d.disfraz), clean(d.mensaje)]);
  return ContentService.createTextOutput("ok");
}
