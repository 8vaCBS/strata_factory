import { page, ctaWA, faqHTML, faqNode, waHref, WA_ICON, esc } from '../lib/layout.mjs';
import { serviceNode } from '../lib/schema.mjs';
import { SERVICES } from '../content/services.mjs';
import { PAINS, INDUSTRIES, COUNTRIES, HOME_FAQS, SRC, IND_SHORT } from '../content/data.mjs';
import { waCalcHTML } from '../content/tools.mjs';

const money = (s) => `<span class="font-semibold">${s}</span>`;

export function home() {
  // ---------- Hero: 100 empresas = 100 puntos (EY, julio 2026) ----------
  const dots = Array.from({ length: 100 }, (_, i) => {
    const cls = i < 83 ? 'd' : i < 94 ? 'd m' : i < 99 ? 'd h' : 'd';
    const last = i === 98 ? ' last' : '';
    const cx = 5 + (i % 10) * 10, cy = 5 + Math.floor(i / 10) * 10;
    return `<circle class="${cls}${last}" cx="${cx}" cy="${cy}" r="3.7" style="animation-delay:${(i * 14 + 250)}ms"/>`;
  }).join('');
  const waffle = `<figure class="relative">
    <svg class="waffle" viewBox="0 0 100 100" role="img" aria-label="Cien puntos que representan cien empresas de Latinoamérica: 83 siguen en pilotos o tareas puntuales de IA, 11 tienen adopción plena y 5 reportan resultados significativos.">${dots}</svg>
    <figcaption class="mt-5">
      <p class="font-display font-extrabold text-xl md:text-2xl leading-tight" style="font-stretch:110%">De 100 empresas de Latinoamérica, solo 5 ven resultados significativos con IA.</p>
      <p class="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-slate-300">
        <span class="leg"><i style="background:#34343E"></i>83 en pilotos o tareas puntuales</span>
        <span class="leg"><i style="background:#fff"></i>11 con adopción plena</span>
        <span class="leg"><i style="background:#FF4A24"></i>5 con resultados</span>
      </p>
      <p class="mt-2 text-xs text-slate-400">Fuente: EY, 1.988 directivos de 18 países, julio de 2026.</p>
    </figcaption></figure>`;

  // ---------- Seis números ----------
  const short = {
    roi: ['sigue en pilotos o tareas puntuales de IA', 'EY, 2026'],
    erp: ['dice que la calidad de sus datos frena a la IA', 'SAP Latinoamérica'],
    agentes: ['está lista para operar agentes a escala', 'SAP Latinoamérica'],
    shadow: ['de los incidentes de seguridad viene de IA sin control', 'IBM y Ponemon, 2026'],
    wa: ['por mensaje de WhatsApp en Chile desde octubre', 'Meta, oct. 2026'],
    equipo: ['más de ROI en equipos preparados (89% vs 65%)', 'Estudios ejecutivos 2026']
  };
  const stats = PAINS.map((p) => `<a class="stat" href="${p.href}" data-track="pain_click" data-loc="${p.id}">
    <p class="num${String(p.n).length > 4 ? ' n-sm' : ''}">${p.n}</p>
    <p class="t">${short[p.id][0]}</p>
    <em>${p.cta}</em>
    <small>Fuente: ${short[p.id][1]}</small></a>`).join('');

  // ---------- Industrias y países ----------
  const indShort = IND_SHORT;
  const inds = INDUSTRIES.map((i) => `<a class="tile" href="/industrias#${i.id}" data-track="industria_click" data-loc="${i.id}"><b>${indShort[i.id][0]}</b><span>${indShort[i.id][1]}</span></a>`).join('');
  const pais = [['chile', 'Chile', '15 oct 2027', 'entra en vigencia la Ley 21.719 de datos'], ['peru', 'Perú', 'US$0,030', 'por mensaje de WhatsApp, la tarifa más alta'], ['colombia', 'Colombia', 'Circular 002', 'de la SIC: ya se fiscaliza IA y datos'], ['mexico', 'México', 'CFDI 4.0', 'pedidos de WhatsApp conectados a tu ERP']];
  const paises = pais.map(([id, n, big, d]) => `<a class="tile tile-l" href="/paises#${id}" data-track="pais_click" data-loc="${id}"><b>${n}</b><span><strong class="block font-display text-2xl text-ink" style="font-stretch:118%">${big}</strong>${d}</span></a>`).join('');

  const body = `
<section class="bg-ink text-white overflow-hidden">
  <div class="wrap pt-8 md:pt-16 pb-12 md:pb-20 grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-16 items-center">
    <div>
      <h1 class="h-xl">Tu IA se quedó en piloto. <span class="text-signal">La llevamos a producción.</span></h1>
      <p class="lead mt-6 text-slate-300">Conectamos IA a tu ERP y a WhatsApp, cumplimos la ley y medimos el retorno. Precio y plazo cerrados.</p>
      <div class="mt-7 flex flex-col sm:flex-row gap-3">
        ${ctaWA('Cotizar por WhatsApp', { need: 'diagnostico', intro: 'Hola Strata Factory, quiero cotizar un proyecto de IA.', loc: 'hero' })}
        <a class="btn-line text-white" href="/herramientas/calculadora-whatsapp-api" data-track="hero_calc">Calcular mi sobrecosto de WhatsApp</a>
      </div>
    </div>
    ${waffle}
  </div>
</section>

<section class="sec !pb-6" aria-label="Qué es Strata Factory">
  <div class="wrap">
    <ul class="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-5 font-display font-extrabold text-lg md:text-xl leading-tight" style="font-stretch:108%">
      ${['Empresa constituida en Chile', 'Precio y plazo por escrito', 'Sin migrar tu ERP', 'Cada acción queda en un registro'].map((t) => `<li class="flex gap-3 border-t-4 border-signal pt-3">${t}</li>`).join('')}
    </ul>
    <p class="mt-8 max-w-3xl text-lg text-slate2"><strong class="text-ink">Strata Factory es una firma de ingeniería de IA operativa con base en Santiago.</strong> Atendemos de forma remota a medianas empresas y pymes de Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá.</p>
  </div>
</section>

<section class="sec bg-mist" id="dolores" aria-labelledby="dolores-h">
  <div class="wrap">
    <h2 id="dolores-h" class="h-lg max-w-3xl">Seis problemas. Seis números.</h2>
    <p class="mt-3 text-slate2 md:hidden">Desliza para ver los seis.</p>
    <div class="snap mt-7 md:mt-10">${stats}</div>
  </div>
</section>

<section class="bg-signal text-ink sec overflow-hidden" id="whatsapp" aria-labelledby="wa-h" data-reveal>
  <div class="wrap grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
    <div>
      <h2 id="wa-h" class="h-lg">WhatsApp ya cobra. Tu bot puede costar 61% menos.</h2>
      <p class="num mt-6" aria-hidden="true" style="font-size:clamp(5rem,28vw,10rem)">−61%</p>
      <div class="mt-6 grid gap-2.5" role="img" aria-label="Factura anual de WhatsApp en Chile: bot actual de 7 mensajes por consulta, US$5.280; agente consolidado de 2,5 mensajes, US$2.040.">
        <div class="bar bar-a"><span>Bot actual: US$5.280 al año</span></div>
        <div class="bar bar-b"><span>Consolidado: US$2.040</span></div>
      </div>
      <p class="mt-4 text-sm font-medium">Modelo para una empresa en Chile: 3.000 conversaciones y 2.000 avisos al mes, tarifa de Meta de octubre de 2026. El bot actual envía 7 mensajes por consulta; el consolidado, 2,5.</p>
    </div>
    <div class="bg-white rounded-xl p-5 md:p-7 shadow-xl">
      <h3 class="h-md">Pruébalo con tus números</h3>
      <div class="mt-5">${waCalcHTML(true)}</div>
    </div>
  </div>
</section>

<section class="sec" id="como-se-contrata" aria-labelledby="ruta-h">
  <div class="wrap">
    <h2 id="ruta-h" class="h-lg max-w-3xl">Mides. Intervienes. Operas.</h2>
    <div class="mt-9 grid md:grid-cols-3 gap-4">
      <a class="paso" href="/servicios/diagnostico-roi-ia" data-track="paso_click" data-loc="mides"><span class="pn" aria-hidden="true">1</span><h3 class="text-2xl mt-4">Mides</h3><p class="mt-1.5 font-semibold">Diagnóstico de ROI en 7 a 10 días.</p><p class="mt-1 opacity-80">Se descuenta si sigues con nosotros.</p><span class="pill">desde $590.000 + IVA</span></a>
      <a class="paso" href="/servicios" data-track="paso_click" data-loc="intervienes"><span class="pn" aria-hidden="true">2</span><h3 class="text-2xl mt-4">Intervienes</h3><p class="mt-1.5 font-semibold">Sprints cerrados de 2 a 6 semanas.</p><p class="mt-1 opacity-80">Rescate, ERP, cumplimiento o costos.</p><span class="pill">desde $2.900.000 + IVA</span></a>
      <a class="paso" href="/servicios/operacion-ia-administrada" data-track="paso_click" data-loc="operas"><span class="pn" aria-hidden="true">3</span><h3 class="text-2xl mt-4">Operas</h3><p class="mt-1.5 font-semibold">IA administrada cada mes.</p><p class="mt-1 opacity-80">Monitoreo, parches y costo por resultado.</p><span class="pill">desde $490.000/mes + IVA</span></a>
    </div>
    <p class="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
      <a class="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-brand" href="/servicios/capacitacion-ia-equipos">Capacitación de equipos</a>
      <a class="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-brand" href="/productos">Productos</a>
      <a class="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-brand" href="/servicios#precios">Todos los precios</a>
    </p>
  </div>
</section>

<section class="bg-ink text-white sec" id="industrias" aria-labelledby="ind-h">
  <div class="wrap">
    <h2 id="ind-h" class="h-lg max-w-3xl">Nueve industrias con urgencia real</h2>
    <div class="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 [&>*:last-child]:col-span-2 md:[&>*:last-child]:col-span-1">${inds}</div>
    <div class="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
      <a class="btn-line text-white" href="/casos/inmobiliaria">Caso: postventa inmobiliaria</a>
      <a class="btn-line text-white" href="/casos/ecommerce">Caso: e-commerce</a>
      <a class="btn-line text-white" href="/casos/salud">Caso: salud y servicios</a>
    </div>
  </div>
</section>

<section class="sec" id="paises" aria-labelledby="pais-h">
  <div class="wrap">
    <h2 id="pais-h" class="h-lg max-w-3xl">Cada país tiene su urgencia</h2>
    <div class="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">${paises}</div>
    <p class="mt-5 text-slate2">También: <a class="underline font-semibold hover:text-brand" href="/paises#ecuador">Ecuador</a>, <a class="underline font-semibold hover:text-brand" href="/paises#costa-rica">Costa Rica</a> y <a class="underline font-semibold hover:text-brand" href="/paises#panama">Panamá</a>.</p>
  </div>
</section>

<section class="bg-sun text-ink sec !py-12" aria-labelledby="fin-h">
  <div class="wrap grid md:grid-cols-[1fr_auto] gap-6 items-center">
    <div><h2 id="fin-h" class="h-lg">Hasta 60% cofinanciado.</h2><p class="mt-3 text-lg font-medium max-w-xl">CORFO PATI para grupos de pymes y franquicia SENCE para capacitación con relator en vivo.</p></div>
    <a class="btn bg-ink text-white hover:bg-ink2" href="/financiamiento" data-track="fin_click">Ver instrumentos y topes</a>
  </div>
</section>

<section class="bg-mist sec" aria-labelledby="herr-h">
  <div class="wrap">
    <h2 id="herr-h" class="h-lg max-w-3xl">Herramientas gratis</h2>
    <div class="mt-8 grid md:grid-cols-3 gap-4">
      <a href="/herramientas/test-piloto-ia" data-track="tool_click" data-loc="home-test" class="paso"><h3 class="text-xl">¿Por qué falló tu piloto?</h3><p class="mt-2">4 preguntas, 2 minutos.</p><span class="pill">Hacer el test</span></a>
      <a href="/herramientas/calculadora-costo-manual" data-track="tool_click" data-loc="home-manual" class="paso"><h3 class="text-xl">¿Cuánto cuesta esa tarea manual?</h3><p class="mt-2">Calcula el gasto mensual.</p><span class="pill">Calcular</span></a>
      <a href="/guias/ley-datos-personales-ia-chile" data-track="tool_click" data-loc="home-guia-ley" class="paso"><h3 class="text-xl">Ley 21.719 y tu IA</h3><p class="mt-2">Qué hacer antes del 15 de octubre de 2027.</p><span class="pill">Leer la guía</span></a>
    </div>
  </div>
</section>

<section class="sec" id="faq" aria-labelledby="faq-h">
  <div class="wrap grid lg:grid-cols-[.7fr_1.3fr] gap-8 lg:gap-16">
    <div><h2 id="faq-h" class="h-lg">Preguntas frecuentes</h2></div>
    <div>${faqHTML(HOME_FAQS, false)}</div>
  </div>
</section>

<section class="pb-14 md:pb-20" aria-label="Fuentes">
  <div class="wrap">
    <details class="text-sm text-slate2"><summary class="cursor-pointer font-semibold min-h-[44px] flex items-center">Fuentes de las cifras de esta página</summary>
      <ul class="mt-3 space-y-1.5 list-disc pl-5">
        ${['ey', 'cardinal', 'radioag', 'respond', 'az', 'sii144', 'bcn21850'].map((k) => `<li><a class="underline hover:text-brand" target="_blank" rel="noopener" href="${SRC[k][1]}">${SRC[k][0]}</a></li>`).join('')}
        <li>SAP Multi-Country Latinoamérica, IBM y Ponemon (Cost of a Data Breach 2026) y recopilaciones de estudios ejecutivos 2026, según el informe de mercado de Strata Factory (noviembre de 2026).</li>
      </ul></details>
  </div>
</section>`;

  const serviceNodes = SERVICES.map(serviceNode);
  return {
    file: 'index.html',
    html: page({
      path: '/',
      title: 'IA operativa para empresas en Chile y LATAM | Strata Factory',
      description: 'Llevamos tu IA de piloto a producción: agentes conectados a tu ERP y WhatsApp, cumplimiento de leyes de datos y control de costos. Precio y plazo cerrados. Santiago, Chile.',
      need: 'diagnostico',
      jsonld: [...serviceNodes, faqNode(HOME_FAQS)],
      body
    })
  };
}
