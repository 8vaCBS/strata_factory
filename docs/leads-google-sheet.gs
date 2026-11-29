/**
 * Recibe los leads del sitio stratafactory.cl y los guarda en la hoja "Strata Leads" (pestaña "Leads").
 *
 * Qué hace esta versión (v3):
 *  - Respeta las columnas que ya existen (A a O) y agrega al final las que faltan:
 *    País, Canal, Botón, gclid, Estado, Próxima acción, Fecha próxima acción, Notas.
 *  - Escribe cada dato en su columna por NOMBRE de encabezado, así puedes reordenar columnas sin romper nada.
 *  - Estado arranca en "Nuevo" y la columna queda con lista desplegable.
 *  - Evita duplicados: el mismo WhatsApp dentro de 10 minutos no crea otra fila.
 *  - Freno anti-spam: máximo 120 leads por hora.
 *  - Neutraliza fórmulas maliciosas (celdas que empiezan con = + - @).
 *  - Avisa por correo a NOTIFY con un enlace para responder por WhatsApp.
 *
 * Instalación / actualización (Andrés, ~5 minutos):
 *  1. Abre la hoja "Strata Leads" > menú Extensiones > Apps Script.
 *  2. Borra el código que hay, pega este archivo completo y presiona Guardar (icono de disquete).
 *  3. Menú Implementar > Administrar implementaciones > icono de lápiz (Editar) sobre la implementación existente.
 *  4. En "Versión" elige "Nueva versión" y presiona Implementar. (Así la URL /exec NO cambia y el sitio sigue funcionando.)
 *  5. La primera vez Google pide permisos (hoja y correo): acéptalos.
 *  6. Prueba: envía el formulario del sitio y revisa que aparezca la fila nueva con Estado "Nuevo" y que llegue el correo.
 *  7. Borra las filas de prueba (las que dicen "PRUEBA").
 */
var SHEET_NAME = 'Leads';
var NOTIFY = 'contacto@stratafactory.cl'; // correo que recibe el aviso de cada lead; deja '' para desactivarlo
var DEDUPE_MINUTES = 10;
var MAX_PER_HOUR = 120;
var ESTADOS = ['Nuevo', 'Contactado', 'Cotizado', 'Ganado', 'Perdido'];

// Orden de columnas. Las primeras 15 son las que ya existen en la hoja; el resto se agrega a la derecha si falta.
var HEADERS = ['Fecha', 'Nombre', 'WhatsApp', 'Rubro', 'Email', 'Página de entrada', 'Referrer',
               'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
               'Necesidad', 'Detalle', 'Contexto',
               'País', 'Canal', 'Botón', 'gclid', 'Estado', 'Próxima acción', 'Fecha próxima acción', 'Notas'];

function clean(v) {
  v = (v === undefined || v === null) ? '' : String(v).trim().slice(0, 2000);
  return /^[=+\-@]/.test(v) ? "'" + v : v; // evita que una celda se interprete como fórmula
}

function ensureHeaders(sh) {
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  var lastCol = Math.max(sh.getLastColumn(), 1);
  var row = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  HEADERS.forEach(function (h) {
    if (row.indexOf(h) === -1) {
      sh.getRange(1, row.length + 1).setValue(h);
      row.push(h);
    }
  });
  var estadoCol = row.indexOf('Estado') + 1;
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).setAllowInvalid(true).build();
  sh.getRange(2, estadoCol, 2000, 1).setDataValidation(rule);
  return row;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var o = d.origen || {};

    var nombre = clean(d.nombre);
    var digits = String(d.whatsapp || '').replace(/\D/g, '');
    if (!nombre || digits.length < 8 || digits.length > 15) return json({ ok: false, error: 'datos inválidos' });

    // Freno anti-spam por hora y control de duplicados por WhatsApp
    var cache = CacheService.getScriptCache();
    var hourKey = 'h' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHH');
    var count = Number(cache.get(hourKey) || 0);
    if (count >= MAX_PER_HOUR) return json({ ok: false, error: 'límite' });
    var dupKey = 'p' + digits;
    if (cache.get(dupKey)) return json({ ok: true, duplicado: true });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    var header = ensureHeaders(sh);

    var values = {
      'Fecha': new Date(d.fecha || Date.now()),
      'Nombre': nombre,
      'WhatsApp': "'" + '+' + digits,
      'Rubro': clean(d.rubro) || 'general',
      'Email': clean(d.email),
      'Página de entrada': clean(o.landing),
      'Referrer': clean(o.referrer),
      'utm_source': clean(o.utm_source), 'utm_medium': clean(o.utm_medium), 'utm_campaign': clean(o.utm_campaign),
      'utm_term': clean(o.utm_term), 'utm_content': clean(o.utm_content),
      'Necesidad': clean(d.necesidad),
      'Detalle': clean(d.detalle),
      'Contexto': clean(d.contexto), // mismo texto que se envió por WhatsApp
      'País': clean(d.pais),
      'Canal': clean(d.canal) || 'miniform',
      'Botón': clean(d.boton),
      'gclid': clean(o.gclid),
      'Estado': 'Nuevo'
    };
    sh.appendRow(header.map(function (h) { return values.hasOwnProperty(h) ? values[h] : ''; }));
    cache.put(hourKey, String(count + 1), 3700); // se marca solo si la fila se guardó
    cache.put(dupKey, '1', DEDUPE_MINUTES * 60);

    if (NOTIFY) {
      MailApp.sendEmail(NOTIFY, 'Nuevo lead: ' + nombre + ' (' + (d.pais || '—') + ')',
        'Nombre: ' + nombre +
        '\nWhatsApp: +' + digits + '  →  responder: https://wa.me/' + digits +
        '\nPaís: ' + (d.pais || '-') +
        '\nNecesita: ' + (d.necesidad || '-') +
        '\nProyecto: ' + (d.detalle || '-') +
        '\nCorreo: ' + (d.email || '-') +
        '\nRubro: ' + (d.rubro || '-') +
        '\nPágina / botón: ' + (d.pagina || '-') + ' / ' + (d.boton || '-') +
        '\nOrigen: ' + (o.utm_source || o.referrer || o.landing || '-') +
        '\n\nHoja: ' + ss.getUrl());
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
