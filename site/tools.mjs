import { QUIZ_PILOTO, QUIZ_CUMPL } from './content.mjs';
import { icon, cta, WA_SVG } from './lib.mjs';

const COUNTRIES = [['CL', 'Chile', 0.02], ['PE', 'Perú', 0.03], ['AR', 'Argentina', 0.026], ['MX', 'México', 0.0085], ['BR', 'Brasil', 0.0068], ['CO', 'Colombia', 0.0008], ['XX', 'Ecuador, Uruguay, Costa Rica, Panamá u otro', 0.0113]];

function calc() {
  return `<div class="tool" data-calc>
<div style="display:grid;gap:18px;align-content:start">
<div><h3>¿Cuánto te cuesta tu bot de WhatsApp?</h3><p class="hint">Tarifas de Meta vigentes desde el 1 de octubre de 2026. Mueve los controles con tus números.</p></div>
<div class="fld"><label for="c-pais">País del número de WhatsApp</label><select class="in-t" id="c-pais" name="pais">${COUNTRIES.map(([c, n, r]) => `<option value="${c}" data-rate="${r}">${n}</option>`).join('')}</select></div>
<div class="fld"><label for="c-conv">Conversaciones al mes <output id="c-conv-o">3.000</output></label><input id="c-conv" type="range" min="500" max="20000" step="100" value="3000"></div>
<div class="fld"><label for="c-msg">Mensajes que envía tu bot por conversación <output id="c-msg-o">7</output></label><input id="c-msg" type="range" min="2" max="12" step="1" value="7"></div>
<div class="fld"><label for="c-util">Avisos de utilidad al mes (recordatorios, estados) <output id="c-util-o">2.000</output></label><input id="c-util" type="range" min="0" max="10000" step="100" value="2000"></div>
</div>
<div class="out" aria-live="polite">
<div><div class="k">Ahorro estimado al año</div><div class="big" id="c-save">USD 0</div></div>
<div class="cmp">
<div class="row"><div><span id="c-now-l">Hoy · 7 mensajes por conversación</span><b id="c-now">USD 0/mes</b></div><div class="bar"><i id="c-now-b" style="--w:100%"></i></div></div>
<div class="row"><div><span>Con agente consolidado · 2,5 mensajes</span><b id="c-opt">USD 0/mes</b></div><div class="bar"><i class="g" id="c-opt-b" style="--w:40%"></i></div></div>
</div>
<div class="chips"><span class="chip red" id="c-pct">−0% de mensajes facturables</span><span class="chip" id="c-free">1.000 respuestas gratis/mes</span></div>
<div class="flag" id="c-flag">En Colombia la tarifa de Meta es muy baja (USD 0,0008): tu retorno no está en los mensajes sino en rescatar pilotos y cumplir la Circular 002 de la SIC.</div>
${cta('Validar este ahorro por WhatsApp', { loc: 'calculadora', need: 'finops', intro: 'Hola Strata Factory, usé la calculadora de WhatsApp API y quiero validar mi ahorro.', cls: 'btn btn-wa btn-block', ctx: '' }).replace('data-open-form', 'data-open-form id="c-cta"')}
<p class="note">Estimación ilustrativa con el rate card oficial de Meta (misma tarifa para servicio y utilidad). El valor real se mide con tus facturas en el diagnóstico.</p>
</div></div>`;
}

function quizPiloto() {
  return `<div class="tool quiz" data-quiz="piloto">
<div style="display:grid;gap:14px;align-content:start"><h3>¿Por qué falló tu piloto de IA?</h3><p class="hint">4 preguntas, 1 minuto. Te decimos qué sprint necesita tu caso.</p>
<ul class="checks good">${['Rescate, contexto ERP, cumplimiento, FinOps o equipos', 'Sin registro y sin correo', 'Resultado al instante'].map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div>
<div class="qbox" aria-live="polite"><div class="res"><span class="badge">Test de 1 minuto</span><h4>Descubre qué le falta a tu piloto</h4><button class="btn btn-red btn-block" type="button" data-quiz-start>Empezar test</button><noscript><a class="btn btn-wa btn-block" href="https://wa.me/56981749481">Escríbenos por WhatsApp</a></noscript></div></div>
<script type="application/json" data-cfg>${JSON.stringify(QUIZ_PILOTO)}</script></div>`;
}

function quizCumpl() {
  return `<div class="tool quiz" data-quiz="cumplimiento">
<div style="display:grid;gap:14px;align-content:start"><h3>¿Qué tan expuesta está tu empresa a Shadow AI?</h3><p class="hint">5 preguntas, 2 minutos, adaptado a la normativa de tu país. Orientación técnica, no asesoría legal.</p>
<ul class="checks good">${['Chile, Perú, Colombia, México, Ecuador, Uruguay, Costa Rica y Panamá', 'Nivel de exposición de 0 a 100', 'Qué controles implementar primero'].map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div>
<div class="qbox" aria-live="polite"><div class="res"><span class="badge">Autodiagnóstico</span><h4>Mide tu exposición en 2 minutos</h4><button class="btn btn-red btn-block" type="button" data-quiz-start>Empezar autodiagnóstico</button><noscript><a class="btn btn-wa btn-block" href="https://wa.me/56981749481">Escríbenos por WhatsApp</a></noscript></div></div>
<script type="application/json" data-cfg>${JSON.stringify(QUIZ_CUMPL)}</script></div>`;
}

export function toolMarkup(kind) {
  if (kind === 'calc') return calc();
  if (kind === 'quiz-piloto') return quizPiloto();
  return quizCumpl();
}
