import { cta, icon } from './lib.mjs';

// Calculadora «¿Cuánto te cuesta hacerlo a mano?»: herramienta comercial (lead magnet)
export function calcManual() {
  return `<div class="calc" data-calc>
<div class="calc-in">
<div><span class="eyebrow">Calculadora</span><h2 class="h2">¿Cuánto te cuesta <em>hacerlo a mano?</em></h2><p class="lead">Mueve los controles con tus números. En 10 segundos ves cuánto margen se te va en tareas que una automatización resuelve.</p></div>
<div class="fields">
<div class="fld"><label for="k-per">Personas que hacen la tarea <output id="k-per-o">3</output></label><input id="k-per" type="range" min="1" max="30" step="1" value="3"></div>
<div class="fld"><label for="k-hrs">Horas por semana, por persona <output id="k-hrs-o">10</output></label><input id="k-hrs" type="range" min="1" max="40" step="1" value="10"></div>
<div class="row2"><div class="fld"><label for="k-cur">Moneda</label><select class="in-t" id="k-cur"><option value="CLP">CLP · Chile</option><option value="USD">USD</option><option value="MXN">MXN · México</option><option value="COP">COP · Colombia</option><option value="PEN">PEN · Perú</option></select></div>
<div class="fld"><label for="k-cost">Costo por hora</label><input class="in-t" id="k-cost" type="number" inputmode="numeric" min="0" step="1" value="8000"></div></div>
<div class="fld"><label for="k-red">Parte que se puede automatizar <output id="k-red-o">60%</output></label><input id="k-red" type="range" min="20" max="90" step="5" value="60"></div>
</div>
<div class="kout" aria-live="polite">
<div class="kk">Hoy te cuesta cada mes</div><div class="kbig r" id="k-now">$0</div>
<div class="kk">Podrías recuperar al año</div><div class="kbig g" id="k-save">$0</div>
<div class="kmeta"><span class="chip green">${icon('clock', 'width="14" height="14"')} <b id="k-hrsfree">0</b> horas libres al mes</span></div>
${cta('Cotizar esta automatización', { loc: 'calculadora', need: 'otro', intro: 'Hola Strata Factory, usé la calculadora y quiero cotizar la automatización de este proceso.', cls: 'btn btn-wa btn-block', id: 'k-cta' })}
<p class="note">Estimación con tus propios datos. El valor real se mide contra tu línea base antes de implementar.</p>
</div></div></div>`;
}
