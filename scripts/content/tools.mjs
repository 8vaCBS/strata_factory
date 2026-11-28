// Micro-herramientas interactivas (la lógica vive en assets/app.js).
import { waHref, WA_ICON } from '../lib/layout.mjs';

// Tarifa de servicio por mensaje entregado (USD), según el informe de mercado de Strata (oct 2026).
export const WA_RATES = [
  ['Chile', 0.02], ['Perú', 0.03], ['Argentina', 0.026], ['México', 0.0085], ['Colombia', 0.0008], ['Brasil', 0.0068],
  ['Ecuador', 0.0113], ['Costa Rica', 0.0113], ['Panamá', 0.0113], ['Uruguay', 0.0113], ['Otro país de Latinoamérica', 0.0113]
];

const range = (id, label, min, max, step, val, suffixId) => `<div>
  <div class="flex items-baseline justify-between gap-3"><label for="${id}" class="fld-lbl !mb-0">${label}</label><output id="${suffixId}" class="font-display font-extrabold text-lg"></output></div>
  <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">
</div>`;

export function waCalcHTML(compact = false) {
  const opts = WA_RATES.map(([n, r]) => `<option value="${r}"${n === 'Chile' ? ' selected' : ''}>${n}</option>`).join('');
  return `<div id="waCalc" data-wa-calc class="grid gap-5">
  <div>
    <label for="w-pais" class="fld-lbl">¿En qué país están tus clientes?</label>
    <select id="w-pais" class="fld">${opts}</select>
  </div>
  ${range('w-conv', 'Conversaciones al mes', 500, 20000, 500, 3000, 'w-conv-v')}
  ${range('w-msgs', 'Mensajes que envía hoy tu bot por consulta', 2, 12, 1, 7, 'w-msgs-v')}
  ${compact ? '' : `<div><label for="w-util" class="fld-lbl">Avisos de utilidad al mes <span class="font-normal text-slate2">(plantillas enviadas dentro de la ventana de 24 horas)</span></label><input id="w-util" type="number" inputmode="numeric" min="0" max="500000" value="2000" class="fld"></div>`}
  <div class="bg-ink text-white rounded-xl p-5" aria-live="polite">
    <p class="text-slate-300 text-sm">Con tu bot actual pagas al año</p>
    <p class="font-display font-extrabold text-3xl md:text-4xl" id="w-hoy">–</p>
    <div class="grid grid-cols-2 gap-4 mt-4 text-sm">
      <div><p class="text-slate-300">Con respuestas consolidadas (2,5 mensajes por consulta)</p><p class="font-display font-bold text-xl" id="w-nuevo">–</p></div>
      <div><p class="text-slate-300">Ahorro anual posible</p><p class="font-display font-bold text-xl text-[#ff8a8a]" id="w-ahorro">–</p></div>
    </div>
    <p class="mt-3 text-sm text-slate-300" id="w-pct"></p>
  </div>
  <p class="text-xs text-slate2">Cálculo ilustrativo en dólares con la tarifa de servicio de referencia por país (octubre de 2026) y 1.000 mensajes de servicio gratis al mes por número. Confirma la tarifa vigente en la página oficial de Meta. Los mensajes que envía el cliente no se cobran.</p>
  <a id="w-cta" href="${waHref('Hola Strata Factory, usé la calculadora de WhatsApp API.')}" data-open-form data-need="finops" data-track="form_open" data-loc="calc-wa" class="btn-wa" rel="noopener">${WA_ICON}<span>Quiero bajar mi factura</span></a>
</div>`;
}

export function manualCalcHTML() {
  return `<div id="calc" class="grid gap-5">
  ${range('c-personas', 'Personas que hacen la tarea', 1, 30, 1, 3, 'c-personas-v')}
  ${range('c-horas', 'Horas por semana, por persona', 1, 40, 1, 8, 'c-horas-v')}
  <div><label for="c-costo" class="fld-lbl">Costo por hora de esa persona (CLP)</label><input id="c-costo" type="number" inputmode="numeric" min="0" value="9000" class="fld"></div>
  ${range('c-red', 'Reducción de horas que quieres evaluar', 10, 90, 5, 50, 'c-red-v')}
  <div class="bg-ink text-white rounded-xl p-5" aria-live="polite">
    <p class="text-slate-300 text-sm">Hoy esa tarea te cuesta al mes</p>
    <p class="font-display font-extrabold text-3xl md:text-4xl" id="c-mensual">–</p>
    <div class="grid grid-cols-2 gap-4 mt-4 text-sm">
      <div><p class="text-slate-300">Ahorro mensual en el escenario</p><p class="font-display font-bold text-xl" id="c-ahorro">–</p></div>
      <div><p class="text-slate-300">Ahorro anual en el escenario</p><p class="font-display font-bold text-xl text-[#ff8a8a]" id="c-anual">–</p></div>
    </div>
  </div>
  <p class="text-xs text-slate2">El costo sale de tus datos; el ahorro es un escenario que tú ajustas, no una promesa. Para medirlo de verdad fijamos una línea base en el diagnóstico.</p>
  <a id="c-cta" href="${waHref('Hola Strata Factory, usé la calculadora de costo manual.')}" data-open-form data-need="diagnostico" data-track="form_open" data-loc="calc-manual" class="btn-wa" rel="noopener">${WA_ICON}<span>Validar este número con Strata</span></a>
</div>`;
}

const radio = (name, label, score) => `<label class="flex items-start gap-3 p-3.5 rounded-lg border border-slate-300 bg-white cursor-pointer has-[:checked]:border-brand has-[:checked]:bg-red-50 min-h-[52px]">
  <input type="radio" name="${name}" required data-s='${JSON.stringify(score)}' class="mt-1 w-5 h-5 shrink-0 accent-[#cc0000]"><span>${label}</span></label>`;

export function testHTML() {
  return `<form id="pilotTest" class="grid gap-7" novalidate>
  <fieldset class="grid gap-2.5"><legend class="font-display font-bold text-lg mb-2">1. ¿Qué pasa hoy con tu piloto de IA?</legend>
    ${radio('q1', 'Responde mal, inventa datos o se equivoca con precios y plazos', { rescate: 3 })}
    ${radio('q1', 'No ve los datos de mi ERP o los ve desactualizados', { erp: 3 })}
    ${radio('q1', 'Mi equipo usa IA por su cuenta y no sé con qué datos', { cumpl: 3 })}
    ${radio('q1', 'Funciona, pero la factura de WhatsApp o de IA subió', { finops: 3 })}
    ${radio('q1', 'Está listo, pero mi equipo casi no lo usa', { equipo: 3 })}
    ${radio('q1', 'Funciona, pero no sé cuánto ahorra', { diag: 3 })}
  </fieldset>
  <fieldset class="grid gap-2.5"><legend class="font-display font-bold text-lg mb-2">2. ¿Dónde vive el piloto?</legend>
    ${radio('q2', 'En WhatsApp', { finops: 1, rescate: 1 })}
    ${radio('q2', 'Conectado a mi ERP o a la facturación electrónica', { erp: 2 })}
    ${radio('q2', 'En herramientas que cada persona usa por su cuenta', { cumpl: 2 })}
    ${radio('q2', 'No tengo un piloto todavía', { diag: 2 })}
  </fieldset>
  <fieldset class="grid gap-2.5"><legend class="font-display font-bold text-lg mb-2">3. ¿Puedes medir hoy cuánto ahorra o cuánto cuesta?</legend>
    ${radio('q3', 'No', { diag: 2 })}
    ${radio('q3', 'Solo una parte', { diag: 1 })}
    ${radio('q3', 'Sí, con números claros', {})}
  </fieldset>
  <fieldset class="grid gap-2.5"><legend class="font-display font-bold text-lg mb-2">4. ¿Qué te urge más?</legend>
    ${radio('q4', 'Cumplir una ley o responder a una fiscalización', { cumpl: 2 })}
    ${radio('q4', 'Bajar costos', { finops: 2 })}
    ${radio('q4', 'Que funcione y se note en resultados', { rescate: 1, diag: 1 })}
    ${radio('q4', 'Que mi equipo la adopte', { equipo: 2 })}
  </fieldset>
  <button type="submit" class="btn-red w-full sm:w-auto">Ver mi recomendación</button>
  <div id="testResult" class="hidden rounded-xl bg-ink text-white p-6" aria-live="polite" tabindex="-1">
    <p class="text-slate-300 text-sm">Tu mejor primer paso</p>
    <p class="font-display font-extrabold text-2xl md:text-3xl mt-1" id="testName"></p>
    <p class="mt-3 text-slate-200" id="testWhy"></p>
    <div class="mt-5 flex flex-col sm:flex-row gap-3">
      <a id="testLink" href="/servicios" class="btn-line">Ver el servicio</a>
      <a id="testCta" href="${waHref('Hola Strata Factory, hice el test de pilotos de IA.')}" data-open-form data-need="diagnostico" data-track="form_open" data-loc="test-piloto" class="btn-wa" rel="noopener">${WA_ICON}<span>Hablar de mi caso</span></a>
    </div>
  </div>
</form>`;
}
