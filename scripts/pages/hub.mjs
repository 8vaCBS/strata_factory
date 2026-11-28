import { page, ctaWA, faqHTML, faqNode, crumbsHTML, esc, SITE } from '../lib/layout.mjs';
import { serviceNode, itemListNode } from '../lib/schema.mjs';
import { SERVICES, PRODUCTS } from '../content/services.mjs';
import { INDUSTRIES, COUNTRIES, FUNDING, SRC, fmtSources } from '../content/data.mjs';

const tick = '<span class="mt-[0.55em] w-2.5 h-2.5 shrink-0 bg-brand" aria-hidden="true"></span>';
const ul = (items) => `<ul class="mt-4 grid gap-3">${items.map((i) => `<li class="flex gap-3">${tick}<span>${i}</span></li>`).join('')}</ul>`;
const table = (t) => `<div class="tbl-wrap mt-5"><table class="tbl"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" class="!bg-transparent !text-ink text-left font-semibold p-3 align-top border-t border-[#e3e7ef]">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export function servicePages() {
  return SERVICES.map((s) => {
    const crumbs = [['Inicio', '/'], ['Servicios', '/servicios'], [s.name, `/servicios/${s.slug}`]];
    const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
    const body = `
<section class="bg-ink text-white">
  <div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
    ${crumbsHTML(crumbs, true)}
    <h1 class="h-hero2 max-w-4xl">${s.h1}</h1>
    <p class="lead mt-5 text-slate-200">${s.answer}</p>
    <dl class="mt-8 grid sm:grid-cols-3 gap-x-8 gap-y-4 border-t border-white/20 pt-5 max-w-4xl">
      <div><dt class="text-sm text-slate-300">Plazo</dt><dd class="font-display font-bold text-lg">${s.plazo}</dd></div>
      <div><dt class="text-sm text-slate-300">Precio en Chile</dt><dd class="font-display font-bold text-lg">${s.precio.clp}</dd></div>
      <div><dt class="text-sm text-slate-300">Referencia LATAM</dt><dd class="font-display font-bold text-lg">${s.precio.usd}</dd></div>
    </dl>
    <div class="mt-8 flex flex-col sm:flex-row gap-3">${ctaWA('Cotizar por WhatsApp', { need: s.need, intro: `Hola Strata Factory, quiero cotizar: ${s.name}.`, loc: 'servicio-hero' })}<a class="btn-line text-white" href="/servicios#precios">Ver todos los precios</a></div>
  </div>
</section>

${s.context ? `<section class="sec !pb-0"><div class="wrap grid md:grid-cols-[1fr_1.5fr] gap-6 md:gap-14"><h2 class="h-md">Por qué importa</h2><p class="text-lg max-w-2xl">${s.context}</p></div></section>` : ''}

<section class="sec">
  <div class="wrap grid md:grid-cols-2 gap-10 md:gap-16">
    <div><h2 class="h-md">Para quién es</h2>${ul(s.who)}</div>
    <div><h2 class="h-md">Qué entregamos</h2>${ul(s.deliver)}</div>
  </div>
</section>

${s.table ? `<section class="sec !pt-0"><div class="wrap"><h2 class="h-md">${s.slug === 'operacion-ia-administrada' ? 'Planes' : s.slug === 'integracion-erp-mcp' ? 'ERP y facturación electrónica por país' : 'Normas por país'}</h2>${table(s.table)}</div></section>` : ''}

<section class="bg-mist sec">
  <div class="wrap">
    <h2 class="h-md">Cómo trabajamos</h2>
    <ol class="mt-7 grid md:grid-cols-4 gap-6 md:gap-5">${s.steps.map(([t, d], i) => `<li class="border-t-4 border-brand pt-3"><span class="font-display font-black text-3xl text-brand leading-none">${i + 1}</span><h3 class="mt-2 text-lg">${t}</h3><p class="mt-1.5 text-slate2">${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec">
  <div class="wrap grid md:grid-cols-2 gap-10 md:gap-16">
    <div><h2 class="h-md">Cómo se mide el resultado</h2><p class="mt-4 max-w-xl">${s.measure}</p>
      <p class="mt-4 text-slate2 max-w-xl">Antes de construir fijamos una línea base. No publicamos porcentajes genéricos: comparamos contra los números de tu operación.</p></div>
    <div><h2 class="h-md">Precio y condiciones</h2>
      <p class="mt-4 font-display font-bold text-xl">${s.precio.clp}</p><p class="text-slate2">${s.precio.usd}</p>
      <p class="mt-3 max-w-xl">${s.precio.note}</p>
      <p class="mt-3 text-sm text-slate2 max-w-xl">Los precios en pesos son referenciales y no incluyen IVA. El consumo de modelos de IA, los mensajes de Meta y las licencias de terceros se facturan aparte o directamente al cliente.</p></div>
  </div>
</section>

<section class="bg-mist sec">
  <div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16">
    <h2 class="h-md">Preguntas sobre este servicio</h2>
    <div>${faqHTML(s.faqs, true)}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <h2 class="h-md">Otros servicios</h2>
    <ul class="mt-5 grid sm:grid-cols-2 gap-x-10 border-t border-slate-300">${others.map((o) => `<li><a class="block py-4 border-b border-slate-300 hover:text-brand" href="/servicios/${o.slug}"><span class="font-display font-bold text-lg">${o.name}</span><span class="block text-slate2 text-sm mt-1">${o.short}</span></a></li>`).join('')}</ul>
  </div>
</section>`;
    return {
      file: `servicios/${s.slug}.html`,
      html: page({ path: `/servicios/${s.slug}`, title: s.title, description: s.desc, need: s.need, intro: `Hola Strata Factory, quiero cotizar: ${s.name}.`, crumbs, jsonld: [serviceNode(s), faqNode(s.faqs)], body })
    };
  });
}

export function serviciosIndex() {
  const crumbs = [['Inicio', '/'], ['Servicios', '/servicios']];
  const rows = [
    ['Diagnóstico de ROI', 'Línea base, auditoría de pilotos y Shadow AI, mapa de ERP y caso de negocio a 90 días', '7 a 10 días', '590.000 a 950.000', '650 a 1.000', '100% descontable al contratar implementación en 60 días'],
    ['Sprint Starter', 'FinOps de WhatsApp o rescate de un flujo, con suite de evaluación', '2 a 3 semanas', '2.900.000 a 4.500.000', '3.200 a 4.800', '50% al inicio y 50% a la entrega'],
    ['Sprint Core', 'ERP con MCP y facturación electrónica, o cumplimiento de IA (Ley 21.719, Ley 31814)', '4 a 6 semanas', '6.000.000 a 11.500.000', '6.500 a 12.000', 'Hitos cerrados; estructurable para CORFO, ProInnóvate o PROCOMER'],
    ['Sprint Programa Multi-Proceso', 'Transformación de un área completa: 3 a 6 flujos, capa de datos compartida y gobernanza ISO/IEC 42001', '8 a 12 semanas', '13.000.000 a 24.000.000', '14.000 a 25.000', 'Estructurable para consorcios CORFO PATI de 3 o más empresas'],
    ['Operación Esencial', 'Monitoreo 24/7, parches de API, alertas de gasto y reporte mensual', 'Mensual', '490.000 / mes', '550 / mes', 'Contrato mínimo de 6 meses'],
    ['Operación Core', 'Lo anterior, más evaluaciones mensuales, FinOps y un microflujo al mes', 'Mensual', '1.100.000 / mes', '1.200 / mes', 'Modelos y Meta aparte'],
    ['Fractional Chief AI Ops', 'Programa multi-área con comité mensual con gerencia', 'Mensual', '2.500.000 / mes', '2.800 / mes', 'Alternativa a contratar ingenieros senior'],
    ['Capacitación aplicada', 'Talleres de 12 a 24 horas por área con relator en vivo', '2 a 4 semanas', '2.400.000 a 4.200.000', '2.600 a 4.500', 'Pensada para la franquicia SENCE'],
    ['Productos (Micro-SaaS)', 'Postventa, Concilia DTE o WA-FinOps Proxy: puesta en marcha más suscripción', '1 semana', '450.000 + 190.000 a 450.000 / mes', '500 + 199 a 499 / mes', 'Por empresa, usuarios ilimitados; beta asistida en 2027']
  ];
  const tb = { head: ['Paquete', 'Alcance', 'Plazo', 'CLP + IVA', 'USD', 'Condiciones'], rows };
  const cards = SERVICES.map((s) => `<li><a class="grid md:grid-cols-[14rem_1fr_auto] gap-x-8 gap-y-1 py-5 border-b border-slate-300 hover:text-brand items-baseline" href="/servicios/${s.slug}" data-track="servicio_click" data-loc="${s.slug}"><span class="font-display font-bold text-lg">${s.name}</span><span class="text-slate2">${s.short}</span><span class="font-semibold text-brand">Ver detalle</span></a></li>`).join('');
  const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
  ${crumbsHTML(crumbs, true)}
  <h1 class="h-hero2 max-w-4xl">Servicios de IA operativa para empresas en Chile y Latinoamérica</h1>
  <p class="lead mt-5 text-slate-200">Cinco líneas que se contratan en orden: mides con un diagnóstico, intervienes con un sprint cerrado, operas con un plan mensual, capacitas a tu equipo y, si conviene, sumas un producto. Todo con alcance, plazo y precio por escrito.</p>
  <div class="mt-8 flex flex-col sm:flex-row gap-3">${ctaWA('Cotizar por WhatsApp', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero cotizar.', loc: 'servicios-hero' })}<a class="btn-line text-white" href="#precios">Ir a la tabla de precios</a></div>
</div></section>
<section class="sec"><div class="wrap"><h2 class="h-lg">Qué hacemos</h2><ul class="mt-6 border-t border-slate-300">${cards}<li><a class="grid md:grid-cols-[14rem_1fr_auto] gap-x-8 gap-y-1 py-5 border-b border-slate-300 hover:text-brand items-baseline" href="/productos"><span class="font-display font-bold text-lg">Productos (Micro-SaaS)</span><span class="text-slate2">Postventa y garantías, conciliación de DTE y bancos, y proxy de WhatsApp con control de costos.</span><span class="font-semibold text-brand">Ver detalle</span></a></li></ul></div></section>
<section class="bg-mist sec" id="precios"><div class="wrap">
  <h2 class="h-lg">Precios de referencia 2026–2027</h2>
  <p class="lead mt-4 text-slate2">Entre los bots de bajo costo y las consultoras globales. Cada propuesta fija el precio final por escrito antes de empezar.</p>
  <div class="tbl-wrap mt-7 bg-white"><table class="tbl"><thead><tr>${tb.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" class="!bg-transparent !text-ink text-left font-semibold p-3 align-top border-t border-[#e3e7ef] whitespace-nowrap">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p class="mt-4 text-sm text-slate2 max-w-3xl">Precios en pesos chilenos más IVA y referencias en dólares para el resto de Latinoamérica. El consumo de modelos de IA, los mensajes de Meta y las licencias de terceros se facturan aparte o directamente al cliente. Los precios son referenciales y pueden variar según sistemas a conectar, volumen y alcance.</p>
</div></section>`;
  return {
    file: 'servicios.html',
    html: page({ path: '/servicios', title: 'Servicios y precios de IA operativa en Chile y LATAM | Strata Factory', description: 'Diagnóstico de ROI, rescate de pilotos, IA conectada a tu ERP, cumplimiento, FinOps de WhatsApp y operación administrada. Precios de referencia desde CLP 490.000.', need: 'diagnostico', crumbs, jsonld: [itemListNode('Servicios de Strata Factory', SERVICES.map((s) => [s.name, `/servicios/${s.slug}`]))], body })
  };
}

export function productos() {
  const crumbs = [['Inicio', '/'], ['Productos', '/productos']];
  const faqs = [
    ['¿Cuánto cuestan los productos de Strata Factory?', 'Cada producto se cobra por empresa, con usuarios ilimitados y tramos de volumen: puesta en marcha asistida de $450.000 (USD 500) más una suscripción de $190.000 a $450.000 al mes (USD 199 a 499), más IVA.'],
    ['¿Están disponibles hoy?', 'Se liberan en beta asistida durante 2027, junto con clientes que los co-diseñan. Puedes anotarte en la lista de espera.']
  ];
  const items = PRODUCTS.map((p) => `<section class="py-9 border-t border-slate-300" id="${p.id}"><div class="grid md:grid-cols-[1fr_1.4fr] gap-4 md:gap-12"><div><h2 class="h-md">${p.name}</h2><p class="mt-1 text-slate2">${p.for}</p></div><div><p class="text-lg max-w-2xl">${p.what}</p><p class="mt-4"><a class="font-semibold text-brand underline underline-offset-4" href="${p.link}">${p.linkText}</a></p></div></div></section>`).join('');
  const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
  ${crumbsHTML(crumbs, true)}
  <h1 class="h-hero2 max-w-4xl">Tres productos que convierten casos repetibles en suscripción</h1>
  <p class="lead mt-5 text-slate-200">Cuando un caso se repite en varias empresas, lo empaquetamos. Menos tiempo de puesta en marcha, un precio mensual claro y el mismo registro auditable de siempre.</p>
  <dl class="mt-8 grid sm:grid-cols-3 gap-x-8 gap-y-4 border-t border-white/20 pt-5 max-w-4xl">
    <div><dt class="text-sm text-slate-300">Puesta en marcha</dt><dd class="font-display font-bold text-lg">1 semana, asistida</dd></div>
    <div><dt class="text-sm text-slate-300">Precio en Chile</dt><dd class="font-display font-bold text-lg">$450.000 + $190.000 a $450.000 al mes + IVA</dd></div>
    <div><dt class="text-sm text-slate-300">Referencia LATAM</dt><dd class="font-display font-bold text-lg">USD 500 + 199 a 499 al mes</dd></div>
  </dl>
  <div class="mt-8">${ctaWA('Anotarme en la lista de espera', { need: 'producto', intro: 'Hola Strata Factory, quiero anotarme en la lista de espera de los productos.', loc: 'productos-hero' })}</div>
</div></section>
<section class="sec"><div class="wrap">${items}<div class="border-t border-slate-300 pt-8"><h2 class="h-md">Preguntas frecuentes</h2><div class="mt-4 max-w-3xl">${faqHTML(faqs, true)}</div></div></div></section>`;
  return { file: 'productos.html', html: page({ path: '/productos', title: 'Productos: Strata Postventa, Concilia DTE y WA-FinOps | Strata Factory', description: 'Tres micro-SaaS para empresas de LATAM: postventa y garantías, conciliación de DTE y bancos, y proxy de WhatsApp con control de costos. Beta asistida 2027.', need: 'producto', crumbs, jsonld: [faqNode(faqs)], body }) };
}

export function industrias() {
  const crumbs = [['Inicio', '/'], ['Industrias', '/industrias']];
  const secs = INDUSTRIES.map((i) => `<section class="py-9 border-t border-slate-300" id="${i.id}">
    <h2 class="h-md">${i.name}</h2>
    <div class="mt-4 grid md:grid-cols-2 gap-6 md:gap-14">
      <div><h3 class="text-base font-semibold text-slate2">El problema</h3><p class="mt-1.5">${i.pain}</p></div>
      <div><h3 class="text-base font-semibold text-slate2">Lo que hacemos</h3><p class="mt-1.5">${i.solution}</p>
        <p class="mt-3">${i.links.map(([n, p]) => `<a class="inline-flex items-center min-h-[44px] mr-5 font-semibold text-brand underline underline-offset-4" href="${p}">${n}</a>`).join('')}</p></div>
    </div>
    <ul class="mt-4 grid gap-2.5 text-sm">${i.ev.map(([l, t]) => `<li class="border-l-4 ${l.startsWith('Caso de Strata') ? 'border-brand' : 'border-slate-300'} pl-3"><span class="font-semibold">${l}.</span> ${t}</li>`).join('')}</ul>
  </section>`).join('');
  const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
  ${crumbsHTML(crumbs, true)}
  <h1 class="h-hero2 max-w-4xl">IA para nueve industrias de Chile y Latinoamérica</h1>
  <p class="lead mt-5 text-slate-200">Las empresas que obtienen impacto medible no lanzan iniciativas genéricas: automatizan un cuello de botella con alto volumen repetitivo y conexión directa a caja, margen o riesgo legal. Estos son los nueve donde la urgencia es más clara en 2026 y 2027.</p>
  <div class="mt-8">${ctaWA('Cotizar para mi industria', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero cotizar para mi industria.', loc: 'industrias-hero' })}</div>
</div></section>
<section class="sec"><div class="wrap">
  <p class="text-sm text-slate2 max-w-3xl">Las cifras marcadas como referencia provienen de proveedores, fabricantes, estudios o consultoras externas, y no son resultados de proyectos de Strata Factory. Los resultados de Strata se miden contra la línea base de cada cliente.</p>
  <div class="mt-4">${secs}</div>
</div></section>`;
  return { file: 'industrias.html', html: page({ path: '/industrias', title: 'IA por industria: logística, minería, salud, retail y más | Strata Factory', description: 'Dolores, soluciones y referencias de mercado de IA operativa en nueve industrias de Chile y LATAM: logística, distribución, minería, manufactura, salud, finanzas y comercio.', need: 'diagnostico', crumbs, jsonld: [itemListNode('Industrias atendidas', INDUSTRIES.map((i) => [i.name, `/industrias#${i.id}`]))], body }) };
}

export function paises() {
  const crumbs = [['Inicio', '/'], ['Países', '/paises']];
  const t = { head: ['País', 'Norma o fecha clave', 'Tarifa de Meta por mensaje de servicio'], rows: COUNTRIES.map((c) => [`<a class="underline hover:text-brand" href="#${c.id}">${c.name}</a>`, c.rule, c.wa]) };
  const secs = COUNTRIES.map((c) => `<section class="py-9 border-t border-slate-300" id="${c.id}">
    <h2 class="h-md">${c.name}</h2><p class="mt-2 text-lg max-w-3xl">${c.hook}</p>
    <dl class="mt-5 grid md:grid-cols-2 gap-x-12 gap-y-4 max-w-5xl">
      <div><dt class="font-semibold text-slate2 text-sm">Norma y fechas</dt><dd>${c.rule}</dd></div>
      <div><dt class="font-semibold text-slate2 text-sm">ERP y facturación</dt><dd>${c.erp}</dd></div>
      <div><dt class="font-semibold text-slate2 text-sm">Por dónde empezamos</dt><dd>${c.wedge}</dd></div>
      <div><dt class="font-semibold text-slate2 text-sm">Tarifa de Meta, mensaje de servicio</dt><dd>${c.wa} (referencia, octubre de 2026)</dd></div>
    </dl>
    <p class="mt-4">${ctaWA(`Cotizar desde ${c.name}`, { need: 'diagnostico', intro: `Hola Strata Factory, quiero cotizar desde ${c.name}.`, loc: `pais-${c.id}`, cls: 'btn-wa' })}</p>
  </section>`).join('');
  const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
  ${crumbsHTML(crumbs, true)}
  <h1 class="h-hero2 max-w-4xl">IA operativa en Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá</h1>
  <p class="lead mt-5 text-slate-200">Operamos desde Santiago, de forma remota. La ley de datos, el ERP dominante y la tarifa de WhatsApp cambian de un país a otro, y con ellos cambia por dónde conviene empezar.</p>
  <div class="mt-8">${ctaWA('Cotizar desde mi país', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero cotizar.', loc: 'paises-hero' })}</div>
</div></section>
<section class="sec"><div class="wrap">
  <h2 class="h-md">Resumen por país</h2>
  <div class="tbl-wrap mt-5"><table class="tbl"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr><th scope="row" class="!bg-transparent !text-ink text-left font-semibold p-3 align-top border-t border-[#e3e7ef]">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
  <p class="mt-3 text-xs text-slate2">Tarifas de referencia (octubre de 2026). Confirma siempre la tarifa vigente en la página oficial de Meta. Para Ecuador, Costa Rica y Panamá se usa la tarifa del resto de Latinoamérica.</p>
  <div class="mt-8">${secs}</div>
</div></section>`;
  return { file: 'paises.html', html: page({ path: '/paises', title: 'IA operativa por país: Chile, México, Colombia, Perú y más | Strata Factory', description: 'Leyes de datos, ERPs, facturación electrónica y tarifa de WhatsApp API por país en Latinoamérica, y por dónde conviene empezar tu proyecto de IA en cada mercado.', need: 'diagnostico', crumbs, jsonld: [itemListNode('Países atendidos', COUNTRIES.map((c) => [c.name, `/paises#${c.id}`]))], body }) };
}

export function financiamiento() {
  const crumbs = [['Inicio', '/'], ['Financiamiento', '/financiamiento']];
  const rows = FUNDING.map(([pais, inst, cob, uso, src]) => `<tr><th scope="row" class="!bg-transparent !text-ink text-left font-semibold p-3 align-top border-t border-[#e3e7ef]">${pais}</th><td><strong>${inst}</strong></td><td>${cob}${src.length ? `<br><span class="text-xs">Fuente: ${src.map((k) => `<a class="underline" target="_blank" rel="noopener" href="${SRC[k][1]}">${SRC[k][0].split(',')[0]}</a>`).join(', ')}</span>` : ''}</td><td>${uso}</td></tr>`).join('');
  const faqs = [
    ['¿Cuánto puede cofinanciar CORFO PATI?', 'Hasta 60% del costo total del proyecto, con topes de $350 a $390 millones según la modalidad, para grupos de pymes que comparten una brecha tecnológica. El porcentaje depende del tamaño de la empresa: 80% micro y pequeñas, 60% medianas y 40% grandes. La convocatoria 2026 está en ventanilla abierta.'],
    ['¿Strata Factory garantiza la adjudicación?', 'No. Preparamos cartas técnicas, cronogramas y la propuesta de proveedor para tu postulación, pero la adjudicación depende de la entidad que otorga el fondo.'],
    ['¿La capacitación puede financiarse con SENCE?', 'Los talleres con relator en vivo están pensados para la franquicia tributaria SENCE, a través de un OTEC acreditado. La Ley 21.850 reduce el tope de 1% a 0,7% de la planilla; confirma elegibilidad y calendario con el OTEC y SENCE.']
  ];
  const body = `
<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">
  ${crumbsHTML(crumbs, true)}
  <h1 class="h-hero2 max-w-4xl">Cómo cofinanciar tu proyecto de IA: CORFO, SENCE y fondos de la región</h1>
  <p class="lead mt-5 text-slate-200">Varios instrumentos públicos cubren entre 50% y 80% de proyectos de adopción tecnológica y capacitación. Strata Factory prepara las cartas técnicas y los cronogramas para tu postulación y figura como proveedor tecnológico.</p>
  <div class="mt-8">${ctaWA('Evaluar mi postulación', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero evaluar cofinanciar mi proyecto de IA.', loc: 'fin-hero' })}</div>
</div></section>
<section class="sec"><div class="wrap">
  <h2 class="h-md">Instrumentos por país</h2>
  <div class="tbl-wrap mt-5"><table class="tbl" style="min-width:52rem"><thead><tr><th scope="col">País</th><th scope="col">Instrumento</th><th scope="col">Cobertura y topes</th><th scope="col">Cómo se aplica con Strata</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="mt-4 text-sm text-slate2 max-w-3xl">Las condiciones cambian por convocatoria y por tamaño de empresa. Esta tabla es una referencia a noviembre de 2026: revisa siempre las bases vigentes. Strata Factory no es una entidad financiadora ni garantiza adjudicación.</p>
</div></section>
<section class="bg-mist sec"><div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16"><h2 class="h-md">Preguntas frecuentes</h2><div>${faqHTML(faqs, true)}</div></div></section>`;
  return { file: 'financiamiento.html', html: page({ path: '/financiamiento', title: 'Cofinanciamiento de proyectos de IA: CORFO PATI, SENCE y más | Strata Factory', description: 'CORFO PATI (hasta 60%), franquicia SENCE, ProInnóvate, Fábricas de Productividad y PROCOMER: cómo cofinanciar un proyecto de IA en Chile y Latinoamérica.', need: 'diagnostico', crumbs, jsonld: [faqNode(faqs)], body }) };
}
