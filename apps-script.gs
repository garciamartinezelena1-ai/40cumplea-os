/**
 * Cumple 40 de Gonso: guarda cada confirmación en esta Hoja de Google
 * y te envía un correo con la respuesta.
 *
 * INSTALACIÓN (una sola vez, unos 3 minutos)
 * 1. Crea una Hoja de cálculo de Google nueva (sheets.new) y ponle nombre, p. ej. "Invitados Gonso 40".
 * 2. Menú Extensiones > Apps Script. Borra lo que haya, pega este código y guarda (icono del disquete).
 * 3. (Opcional) Cambia EMAIL abajo si quieres los avisos en otro correo.
 *    Si lo dejas vacío, llegan al correo de la cuenta de Google con la que creas la hoja.
 * 4. Botón azul "Implementar" > "Nueva implementación".
 *    - Tipo (icono del engranaje): "Aplicación web".
 *    - Ejecutar como: "Yo".
 *    - Quién tiene acceso: "Cualquier usuario".
 *    Pulsa "Implementar" y acepta los permisos (Google avisará de que la app no está verificada:
 *    "Configuración avanzada" > "Ir a ... (no seguro)". Es tu propio script).
 * 5. Copia la "URL de la aplicación web" (termina en /exec) y pégala en index.html,
 *    en la línea:  const SHEET_URL = "AQUÍ";
 *
 * La hoja se puede descargar como Excel en Archivo > Descargar > Microsoft Excel (.xlsx).
 */

const EMAIL = "varioslvm@gmail.com";   // correo que recibe los avisos
const HOJA = "Invitados";
const RESUMEN = "Resumen";
const COLUMNAS = ["Fecha", "Nombre", "Asistencia", "Disfraz", "Intolerancias", "Mensaje para Gonso"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    const limpio = v => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, 400);
    const fila = [new Date(), limpio(d.nombre), limpio(d.asiste), limpio(d.disfraz), limpio(d.intolerancias), limpio(d.mensaje)];

    const hoja = prepararHoja_();
    hoja.appendRow(fila);
    prepararResumen_();
    avisar_(fila);

    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

function prepararHoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = ss.getSheetByName(HOJA);
  if (!hoja) {
    hoja = ss.getSheets()[0];
    hoja.setName(HOJA);
  }
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold").setBackground("#efe6e0");
    hoja.setFrozenRows(1);
    hoja.getRange("A:A").setNumberFormat("dd/mm/yyyy hh:mm");
    hoja.setColumnWidths(1, COLUMNAS.length, 170);
    hoja.setColumnWidth(6, 320);
  }
  return hoja;
}

function prepararResumen_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss.getSheetByName(RESUMEN)) return;
  const r = ss.insertSheet(RESUMEN);
  const h = "'" + HOJA + "'";
  r.getRange("A1:B1").setValues([["Resumen", "Total"]]).setFontWeight("bold").setBackground("#efe6e0");
  r.getRange("A2:B7").setFormulas([
    ["=\"Respuestas\"", "=COUNTA(" + h + "!B2:B)"],
    ["=\"Vienen\"", "=COUNTIF(" + h + "!C2:C,\"Sí\")"],
    ["=\"No vienen\"", "=COUNTIF(" + h + "!C2:C,\"No\")"],
    ["=\"Disfraz: Los Simpsons\"", "=COUNTIF(" + h + "!D2:D,\"Los Simpsons\")"],
    ["=\"Disfraz: Dragon Ball\"", "=COUNTIF(" + h + "!D2:D,\"Dragon Ball\")"],
    ["=\"Con alguna intolerancia\"", "=COUNTIFS(" + h + "!C2:C,\"Sí\"," + h + "!E2:E,\"<>Ninguna\"," + h + "!E2:E,\"<>\")"]
  ]);
  r.getRange("A9").setValue("Si alguien responde dos veces, verás dos filas: borra la antigua en la pestaña Invitados.").setFontStyle("italic");
  r.setColumnWidth(1, 230);
}

function avisar_(fila) {
  const para = EMAIL || Session.getEffectiveUser().getEmail();
  if (!para) return;
  const [, nombre, asiste, disfraz, intol, mensaje] = fila;
  const asunto = "Cumple Gonso 40: " + nombre + (asiste === "Sí" ? " viene" : " no viene");
  let cuerpo = "Nueva confirmación\n\n"
    + "Nombre: " + nombre + "\n"
    + "Asistencia: " + asiste + "\n";
  if (asiste === "Sí") cuerpo += "Disfraz: " + disfraz + "\nIntolerancias: " + intol + "\n";
  if (mensaje) cuerpo += "Mensaje para Gonso: " + mensaje + "\n";
  cuerpo += "\nLista completa: " + SpreadsheetApp.getActiveSpreadsheet().getUrl();
  MailApp.sendEmail(para, asunto, cuerpo);
}
