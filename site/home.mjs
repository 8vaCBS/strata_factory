import { SITE, SERVICES, SECTORS_HOME, COUNTRIES_HOME, TARIFFS, FAQ_HOME, STACK_LAYERS, ERPS, QUIZ_PILOTO, QUIZ_CUMPL, SECTOR_PAGES } from './content.mjs';
import { esc, icon, cta, orgLd, faqLd, faqBlock, ctaBand, pageShell, WA_SVG, waLink } from './lib.mjs';
import { toolMarkup } from './tools.mjs';

// ---------- Ilustración hero: la pila Strata (5 capas isométricas)
function stackSVG() {
  const cx = 210, w = 140, h = 52, t = 16, step = 64, top = 22;
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  let out = '';
  for (let i = 4; i >= 0; i--) {
    const y = top + i * step;
    const T = [cx, y], R = [cx + w, y + h], B = [cx, y + 2 * h], L = [cx - w, y + h];
    const red = i === 0;
    let grid = '';
    for (let k = 1; k < 4; k++) {
      const a = lerp(T, L, k / 4), b = lerp(R, B, k / 4), c = lerp(T, R, k / 4), d = lerp(L, B, k / 4);
      grid += `<path d="M${a} L${b} M${c} L${d}" stroke="rgba(255,255,255,${red ? .28 : .12})" stroke-width="1" fill="none"/>`;
    }
    out += `<g class="slab" data-i="${i}"><g class="float">
<path d="M${L} L${B} L${B[0]},${B[1] + t} L${L[0]},${L[1] + t}Z" fill="${red ? '#9c0014' : 'rgba(40,60,160,.55)'}" stroke="rgba(255,255,255,.28)"/>
<path d="M${B} L${R} L${R[0]},${R[1] + t} L${B[0]},${B[1] + t}Z" fill="${red ? '#c20019' : 'rgba(25,40,125,.7)'}" stroke="rgba(255,255,255,.28)"/>
<path class="top" d="M${T} L${R} L${B} L${L}Z" fill="${red ? 'url(#gRed)' : 'url(#gGlass)'}" stroke="${red ? '#ff7b8b' : 'rgba(255,255,255,.4)'}" stroke-width="1.4"/>${grid}
<circle cx="${cx}" cy="${y + h}" r="${red ? 7 : 5}" fill="${red ? '#fff' : '#9bb0ff'}" opacity=".95"/><circle cx="${cx}" cy="${y + h}" r="${red ? 15 : 11}" fill="none" stroke="${red ? '#ff7b8b' : '#9bb0ff'}" opacity=".5"/>
</g></g>`;
  }
  return `<svg class="stack" viewBox="0 0 420 410" role="img" aria-label="Arquitectura Strata en cinco capas: datos, contexto, agentes, gobernanza y medición">
<defs><linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#7f95ff" stop-opacity=".1"/></linearGradient>
<linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3b52"/><stop offset="1" stop-color="#d4001c"/></linearGradient></defs>
${out}
<line class="beam" x1="${cx}" y1="${top + h}" x2="${cx}" y2="${top + 4 * step + h}" stroke="#fff" stroke-width="2" stroke-dasharray="4 10" opacity=".7"/>
</svg>`;
}

const ring = (p, label, cls = '') => `<div class="ring" style="--p:${p}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="42" pathLength="100"/><circle class="v ${cls}" cx="50" cy="50" r="42" pathLength="100"/></svg><b data-count="${p}" data-suffix="%">${label}</b></div>`;
const vb = (rows) => `<div class="vb rv">${rows.map(([l, v, w, c]) => `<div><span>${l}</span><span class="bar"><i class="${c || ''}" style="--w:${w}%"></i></span><b>${v}</b></div>`).join('')}</div>`;

function pain(i, big, unit, h, p, viz, go, href) {
  return `<article class="pain rv" style="--d:${i * 0.06}s"><span class="no">0${i}</span><div class="big">${big}</div><h3>${h}</h3><p>${p}</p><div class="viz">${viz}</div><a class="go" href="${href}">${go}${icon('arrow')}</a></article>`;
}

export function homePage() {
  const intro = 'Hola Strata Factory, quiero un diagnóstico para llevar mi piloto de IA a producción.';
  const hero = `<section class="hero"><div class="wrap">
<div>
<span class="chip"><span class="dot"></span>IA operativa · Santiago · LATAM 2026–27</span>
<h1>Tu IA sigue <span class="hl">en piloto.</span> La ponemos a producir.</h1>
<p class="sub"><b>Strata Factory</b> es la firma chilena de ingeniería de IA operativa: conectamos tu ERP, medimos el retorno y dejamos todo listo para fiscalización.</p>
<div class="btn-row">${cta('Quiero mi diagnóstico', { loc: 'hero', intro, need: 'diagnostico' })}<a class="btn btn-ghost" href="#herramientas" data-track="hero_tools">Calcular mi costo de WhatsApp</a></div>
<p class="micro"><span class="dot"></span>Conversación inicial de 15 min sin costo · Alcance y plazo cerrados por escrito</p>
<div class="proof rv">
<div><div class="n r" data-count="83" data-suffix="%">83%</div><div class="t">de las empresas de LATAM sigue en fases iniciales de IA · EY 2026</div></div>
<div><div class="n r" data-count="5" data-suffix="%">5%</div><div class="t">reporta resultados significativos · EY 2026</div></div>
<div><div class="n g" data-count="61" data-prefix="−" data-suffix="%">−61%</div><div class="t">de mensajes WhatsApp facturables al consolidar (modelo)</div></div>
<div><div class="n g" data-count="60" data-prefix="−" data-suffix="%">−60%</div><div class="t">de tiempo en garantías inmobiliarias · caso propio</div></div>
</div></div>
<div class="stackbox"><div>${stackSVG()}</div>
<ol class="legend" id="legend">${STACK_LAYERS.map(([n, a, b], i) => `<li data-i="${i}"><b>${n}</b><span><strong>${a}</strong> · ${b}</span></li>`).join('')}</ol></div>
</div></section>
<div class="ticker" aria-label="Sistemas con los que nos integramos"><p class="lab">Nos conectamos a lo que ya usas. Sin migrar.</p><div class="track">${[...ERPS, ...ERPS].map((e) => `<span>${e}</span>`).join('')}</div></div>`;

  const problema = `<section class="sec dark" id="problema"><div class="wrap">
<div class="sec-head"><span class="eyebrow">El problema</span><h2 class="h2">Todos quieren IA. <em>Casi nadie la ve en el P&amp;L.</em></h2><p class="lead">El 84,3% de los ejecutivos de LATAM prioriza la IA. Pero la distancia entre querer y capturar valor es enorme.</p></div>
<div class="rings">
<div class="ringcard rv">${ring(83, '83%')}<div><h3>Estancado en fases iniciales</h3><p>Explorando, pilotos aislados o tareas puntuales.</p>
<div class="seg" aria-hidden="true"><i style="--w:35%"></i><i style="--w:26.5%"></i><i style="--w:38.5%"></i></div><div class="seglab"><span>29 explorando</span><span>22 pilotos</span><span>32 puntuales</span></div></div></div>
<div class="ringcard rv" style="--d:.1s">${ring(11, '11%', 'w')}<div><h3>Adopción plena en varias áreas</h3><p>Solo una de cada diez empresas llegó hasta acá.</p></div></div>
<div class="ringcard rv" style="--d:.2s">${ring(5, '5%', 'g')}<div><h3>Resultados significativos</h3><p>Los que sí miden retorno en el estado de resultados.</p></div></div>
</div>
<p class="src">Fuente: EY, julio de 2026 · 1.988 directivos en 18 países de Latinoamérica.</p>
<h3 class="subhead" style="margin-top:56px"><span>Seis fracturas que bloquean el retorno</span></h3>
<div class="scroller" id="pains" style="margin-top:22px">
${pain(1, '57<small>,3%</small>', '', 'Brecha de ROI', 'Invierten, pero no ven impacto en ventas por trabajador (México).', vb([['Usa IA', '48,5%', 48.5, 'n'], ['Sin impacto', '57,3%', 57.3]]), 'Medir con línea base', '/servicios/diagnostico-roi-ia')}
${pain(2, '73%', '', 'Datos sin contexto', 'Calidad de datos baja en ERPs locales: la IA ejecuta con información sucia.', vb([['Datos', '73%', 73], ['Reprocesos', '79%', 79]]), 'Conectar el ERP', '/servicios/contexto-erp-mcp')}
${pain(3, '3%', '', 'Abismo agéntico', 'El 64% probó agentes; solo el 3% está listo para escalarlos.', vb([['Probó', '64%', 64, 'n'], ['Preparado', '3%', 3]]), 'Rescatar el piloto', '/servicios/rescate-pilotos-ia')}
${pain(4, '43%', '', 'Shadow AI y regulación', 'De los incidentes ya se vincula a IA no autorizada. Leyes con multas reales.', vb([['Incidentes', '43%', 43], ['Sin controles', '92%', 92]]), 'Blindar el uso de IA', '/servicios/cumplimiento-shadow-ai')}
${pain(5, '2<small>¢/msg</small>', '', 'Shock WhatsApp', 'Desde el 1-oct-2026 Meta cobra por mensaje entregado. Chile: USD 0,02.', vb([['Perú', '3,0¢', 100], ['Chile', '2,0¢', 66.7], ['México', '0,85¢', 28.3, 'n']]), 'Recortar la factura', '/servicios/ai-finops-whatsapp')}
${pain(6, '+24', '', 'Equipos sin habilitar', 'Puntos de ROI entre equipos preparados (89%) y el resto (65%).', vb([['Preparados', '89%', 89, 'g'], ['Resto', '65%', 65, 'n']]), 'Habilitar al equipo', '/servicios/habilitacion-equipos-ia')}
</div><div class="dots" id="paindots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i><i></i><i></i></div>
</div></section>`;

  const stairs = [
    ['L1', 'Diagnóstico', 'Línea base auditada y caso de negocio a 90 días.', ['7–10 días', 'Descontable'], '/servicios/diagnostico-roi-ia'],
    ['L2', 'Sprints', 'Cuatro paquetes cerrados de 2 a 6 semanas.', ['Rescate', 'ERP', 'Cumplimiento', 'FinOps'], '#sprints'],
    ['L3', 'Operación', 'Monitoreo, evals y parches. Reporte de costo por resultado.', ['Mensual', '24/7'], '/servicios/operacion-agentica'],
    ['L4', 'Equipos', 'Talleres sobre tus procesos reales, con relator en vivo.', ['12–24 h', 'SENCE'], '/servicios/habilitacion-equipos-ia'],
    ['L5', 'Productos', 'Postventa, Concilia DTE y WA-FinOps como producto.', ['Por empresa', 'Beta 2027'], '/servicios/productos-strata'],
  ];
  const solutions = `<section class="sec bone" id="soluciones"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Cómo lo resolvemos</span><h2 class="h2">Cinco líneas. <em>Una escalera</em> de resultados.</h2><p class="lead">Empiezas donde más duele y subes a medida que el retorno se comprueba.</p></div>
<div class="stairs">${stairs.map(([lv, n, d, tags, href], i) => `<article class="step rv" style="--d:${i * 0.07}s"><div class="lv">${lv}</div><div><h3>${n}</h3><p>${d}</p><div class="tags">${tags.map((t) => `<span>${t}</span>`).join('')}</div></div><a class="go" href="${href}">Ver detalle ${icon('arrow')}</a></article>`).join('')}</div>
<h3 class="subhead" id="sprints"><span>Cuatro sprints para cuatro dolores</span></h3>
<div class="sprints">${SERVICES.filter((s) => s.code.startsWith('2')).map((s) => `<a class="sprint rv" href="/servicios/${s.slug}"><span class="ic">${icon(s.icon)}</span><span><b>Sprint ${s.code} · ${s.name}</b><span>${s.card}</span></span></a>`).join('')}</div>
</div></section>`;

  const tools = `<section class="sec dark2" id="herramientas"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Herramientas</span><h2 class="h2">Mide tu caso <em>en 60 segundos.</em></h2><p class="lead">Tres micro-herramientas. Sin registrarte. Al final decides si quieres que lo revisemos.</p></div>
<div class="tabs" role="tablist" aria-label="Herramientas">
<button class="tab" role="tab" id="t-wa" aria-controls="p-wa" aria-selected="true">${icon('coin', 'width="18" height="18"')} Costo WhatsApp</button>
<button class="tab" role="tab" id="t-pi" aria-controls="p-pi" aria-selected="false">${icon('rescue', 'width="18" height="18"')} Piloto de IA</button>
<button class="tab" role="tab" id="t-cu" aria-controls="p-cu" aria-selected="false">${icon('shield', 'width="18" height="18"')} Cumplimiento</button></div>
<div class="panel" role="tabpanel" id="p-wa" aria-labelledby="t-wa">${toolMarkup('calc')}</div>
<div class="panel" role="tabpanel" id="p-pi" aria-labelledby="t-pi" hidden>${toolMarkup('quiz-piloto')}</div>
<div class="panel" role="tabpanel" id="p-cu" aria-labelledby="t-cu" hidden>${toolMarkup('quiz-cumpl')}</div>
</div></section>`;

  const sectors = `<section class="sec bone" id="sectores"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Sectores</span><h2 class="h2">Nueve rubros. <em>Un cuello de botella</em> por cada uno.</h2><p class="lead">Elige el tuyo. Cifras de referencia con su fuente: no son promesa, medimos tu línea base.</p></div>
<div class="stabs" role="tablist" aria-label="Sectores">${SECTORS_HOME.map((s, i) => `<button class="stab" role="tab" id="s-${s.id}" aria-controls="sp-${s.id}" aria-selected="${i === 0}">${s.name}</button>`).join('')}</div>
${SECTORS_HOME.map((s, i) => `<div class="sector panel" role="tabpanel" id="sp-${s.id}" aria-labelledby="s-${s.id}" ${i ? 'hidden' : ''}>
<div class="sbox"><div class="k">Dolor 2026–27</div><p>${s.pain}</p></div>
<div class="sbox"><div class="k">Lo que armamos</div><p>${s.sol}</p><a class="go" href="${s.page}">Ver cómo ${icon('arrow', 'width="16" height="16"')}</a></div>
<div class="sbox ev"><div class="k">Evidencia de referencia</div><div class="big ${s.big.startsWith('−') ? '' : ''}">${s.big}</div><div class="why">${s.unit}</div><div class="tag">${s.src}</div></div></div>`).join('')}
</div></section>`;

  const events = [
    ['1 oct 2026', '2026-10-01', 'WhatsApp cobra por mensaje', 'Fin de las respuestas gratuitas ilimitadas. 1.000 gratis por mes y número.', '/guias/tarifas-whatsapp-business-api-2026', 'Ver tarifas'],
    ['1 ene 2027', '2027-01-01', 'Ley 21.850: nueva Franquicia SENCE', 'Tope de 0,7% de la planilla. Excluye la autoinstrucción sin relator.', '/guias/franquicia-sence-2027-capacitacion-ia', 'Qué cambia'],
    ['1 may 2027', '2027-05-01', 'SII Res. 144: transporte en DTE', 'Nuevos datos de transporte obligatorios en documentos tributarios electrónicos.', '/casos/logistica', 'Preparar logística'],
    ['15 oct 2027', '2027-10-15', 'Ley 21.719: plena vigencia', 'Multas de hasta 20.000 UTM y reglas sobre decisiones automatizadas.', '/guias/ley-21719-inteligencia-artificial-empresas', 'Guía técnica'],
  ];
  const timeline = `<section class="sec dark" id="calendario"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Calendario</span><h2 class="h2">El calendario <em>no negocia.</em></h2><p class="lead">Cuatro fechas que ya están escritas. Perú ya tiene su ley de IA reglamentada desde enero de 2026.</p></div>
<div class="tl">${events.map(([d, iso, t, p, href, lab]) => `<article class="ev-i rv" data-date="${iso}"><div class="date">${d}</div><h3>${t}</h3><p>${p}</p><span class="cd" data-countdown="${iso}">Fecha fija</span><a class="go" href="${href}">${lab}</a></article>`).join('')}</div>
</div></section>`;

  const maxT = 0.03;
  const countries = `<section class="sec bone" id="paises"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Países</span><h2 class="h2">Firma chilena. <em>Mercado latinoamericano.</em></h2><p class="lead">Cada país tiene su regulación, su ERP dominante y su tarifa de WhatsApp. Cambiamos el gancho según el país.</p></div>
<div class="tbars rv"><h3>USD por mensaje de WhatsApp entregado</h3>${TARIFFS.map(([cc, n, v]) => `<div class="tb ${v < 0.01 ? 'low' : ''}"><span>${cc}</span><span class="bar" title="${n}"><i style="--w:${Math.max(3, (v / maxT) * 100).toFixed(1)}%"></i></span><b>${v.toString().replace('.', ',')}</b></div>`).join('')}<p class="note">Tarifa Meta desde el 1-oct-2026. Ecuador, Uruguay, Costa Rica y Panamá: «resto de LATAM» (0,0113). En Colombia el gancho es otro: rescate de pilotos y cumplimiento.</p></div>
<div class="scroller" id="ccs" style="margin-top:22px">${COUNTRIES_HOME.map((c, i) => `<article class="ccard rv" style="--d:${(i % 4) * 0.06}s"><div class="cc">${c.cc}</div><h3>${c.name}</h3><div><div class="k">Catalizador</div><p>${c.cat}</p></div><div><div class="k">ERP y fiscal</div><p>${c.erp}</p></div><div><div class="k">Punta de lanza</div><p><b>${c.wedge}</b></p></div>${c.slug ? `<a class="go" href="/${c.slug}">IA para empresas en ${c.name}${icon('arrow')}</a>` : `<a class="go" href="${waLink('Hola Strata Factory, quiero información para ' + c.name)}" data-open-form data-loc="pais-${c.cc}" data-intro="Hola Strata Factory, quiero información para empresas en ${c.name}.">Consultar para ${c.name}${icon('arrow')}</a>`}</article>`).join('')}</div>
<div class="dots" id="ccdots" aria-hidden="true">${COUNTRIES_HOME.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
</div></section>`;

  const fin = [
    ['60%', 'CORFO PATI', 'Chile · grupos de 3 o más PyMEs · tope $390 M CLP'],
    ['80%', 'Franquicia SENCE', 'Chile · Ley 21.850 · hasta 25 UTM · desde 1-ene-2027'],
    ['50–70%', 'ProInnóvate', 'Perú · Mipymes Digitales · hasta S/ 40.000 en fase 2'],
    ['60<small> h</small>', 'Fábricas de Productividad', 'Colombia · asistencia técnica cofinanciada'],
    ['80%', 'PROCOMER', 'Costa Rica · fondos no reembolsables'],
    ['UI 200k', 'ANDE Modo Digital', 'Uruguay · créditos subsidiados para tecnología'],
  ];
  const financing = `<section class="sec dark2" id="financiamiento"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Financiamiento</span><h2 class="h2">Una parte la <em>cofinancia el Estado.</em></h2><p class="lead">Armamos la carta técnica y el cronograma para que tu empresa postule. Hay instrumentos que cubren entre 50% y 80%.</p></div>
<div class="fin">${fin.map(([p, n, d], i) => `<article class="fcard rv" style="--d:${(i % 2) * 0.08}s"><div class="pc">${p}</div><div><h3>${n}</h3><p>${d}</p></div></article>`).join('')}</div>
<p class="note" style="margin-top:18px;color:var(--mute)">Montos, topes y porcentajes de cada convocatoria; la elegibilidad y la adjudicación dependen de cada programa y empresa.</p>
<div class="btn-row" style="margin-top:26px">${cta('Quiero postular con apoyo', { loc: 'financiamiento', need: 'diagnostico', intro: 'Hola Strata Factory, quiero evaluar cofinanciamiento (CORFO, SENCE u otro) para un proyecto de IA.' })}</div>
</div></section>`;

  const method = `<section class="sec bone" id="metodo"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Método</span><h2 class="h2">Medimos el antes. <em>Siempre.</em></h2><p class="lead">Sin línea base no hay ROI que defender. Por eso la medición viene antes que la tecnología.</p></div>
<div class="flow">${[['Línea base', 'Medimos horas, errores, tiempos y costo actual del proceso.'], ['Diseño', 'Reglas deterministas donde se puede, modelo donde aporta, humano donde importa.'], ['Integración', 'API oficial o MCP con permisos mínimos sobre tu ERP, sin migrar.'], ['Operación', 'Medimos contra la línea base y reportamos costo por resultado.']].map(([t, p], i) => `<div class="fstep rv" style="--d:${i * 0.08}s"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
<div class="formula rv"><span class="k">Fórmula de ROI auditable a 12 meses</span><div class="eq">ROI = [ <u>horas reasignadas × costo hora</u> + <u>ahorro en errores, multas y tarifas Meta</u> + <u>margen recuperado</u> − <s>TCO 12 meses</s> ] ÷ <s>TCO 12 meses</s></div><p class="note">El TCO incluye implementación, operación, consumo de modelos y mensajería, y las horas de tu dueño de proceso. Solo cuentan las horas realmente reasignadas.</p></div>
<div class="trust">${[['building', 'Constituida en Chile', 'Facturación local y responsabilidad bajo la ley chilena, no una agencia sin domicilio.'], ['plug', 'Sin migración', 'Trabajamos sobre tu ERP, tu WhatsApp y tus planillas.'], ['doc', 'Alcance y plazo cerrados', 'Criterios de aceptación escritos antes de partir.'], ['eye', 'Trazabilidad por diseño', 'Cada acción de un agente queda registrada y es auditable.']].map(([ic, t, p]) => `<div class="tcard rv"><span class="ic">${icon(ic)}</span><div><b>${t}</b><span>${p}</span></div></div>`).join('')}</div>
</div></section>`;

  const cases = `<section class="sec" id="casos"><div class="wrap">
<div class="sec-head"><span class="eyebrow">Casos</span><h2 class="h2">Resultados que <em>se pueden auditar.</em></h2></div>
<div class="casos">
<a class="caso rv" href="/casos/inmobiliaria"><div class="big">−60%</div><h3>Postventa inmobiliaria</h3><p>Tiempo medio de resolución de garantías y 100% de trazabilidad legal.</p><span class="go">Ver el caso ${icon('arrow')}</span></a>
<a class="caso rv" style="--d:.08s" href="/casos/ecommerce"><div class="big" style="color:#fff">1</div><h3>E-commerce y retail</h3><p>Un solo stock para Shopify, MercadoLibre y tiendas, con agente de despacho 24/7.</p><span class="go">Ver el caso ${icon('arrow')}</span></a>
<a class="caso rv" style="--d:.16s" href="/casos/salud"><div class="big" style="color:#fff">0</div><h3>Salud y servicios</h3><p>Planillas de comisiones: agenda con IA y liquidación automática por profesional.</p><span class="go">Ver el caso ${icon('arrow')}</span></a>
</div></div></section>`;

  const faq = `<section class="sec bone" id="faq"><div class="wrap" style="max-width:860px"><div class="sec-head"><span class="eyebrow">Preguntas frecuentes</span><h2 class="h2">Lo que preguntan <em>antes de escribirnos.</em></h2></div>${faqBlock(FAQ_HOME)}</div></section>`;

  const final = `<section class="cta" id="contacto"><div class="wrap"><div><h2>¿Tu piloto sigue <em>en pausa?</em></h2><p class="lead" style="color:var(--mute);margin-top:18px;max-width:46ch">Cuéntanos qué intentaste. En una conversación de 15 minutos, sin costo, te decimos si tiene rescate y por dónde partir.</p>
<div class="chips" style="margin-top:22px"><span class="chip green"><span class="dot"></span>Chile · Perú · Colombia · México · Ecuador · Costa Rica · Panamá</span></div></div>
<div class="formcard rv"><h3>Cuéntanos en 20 segundos</h3>${leadForm0()}</div></div></section>`;

  const ld = [orgLd(), { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'es-CL', publisher: { '@id': `${SITE.url}/#org` } },
    { '@type': 'WebPage', '@id': `${SITE.url}/#webpage`, url: `${SITE.url}/`, name: 'Strata Factory | IA operativa para empresas de Chile y LATAM', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#org` }, dateModified: SITE.updated, inLanguage: 'es-CL' },
    faqLd(FAQ_HOME)];

  return pageShell({
    title: 'IA operativa para empresas en Chile y LATAM | Strata Factory',
    desc: 'Llevamos tus pilotos de IA a producción: conectamos tu ERP, cumplimos la normativa de datos, bajamos el costo de WhatsApp y medimos el ROI. Santiago, Chile.',
    path: '/', lang: 'es-CL', ld, home: true,
    body: hero + problema + solutions + tools + sectors + timeline + countries + financing + method + cases + faq + final,
  });
}

import { leadForm } from './lib.mjs';
function leadForm0() { return leadForm({ inline: true, id: 'lfc' }); }
