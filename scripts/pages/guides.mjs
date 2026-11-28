import { page, ctaWA, faqHTML, faqNode, crumbsHTML } from '../lib/layout.mjs';
import { articleNode } from '../lib/schema.mjs';
import { byslug } from '../content/services.mjs';
import { SRC } from '../content/data.mjs';
import { WA_RATES } from '../content/tools.mjs';

const li = (i) => `<li class="flex gap-3"><span class="mt-[0.55em] w-2.5 h-2.5 shrink-0 bg-brand" aria-hidden="true"></span><span>${i}</span></li>`;
const tbl = (head, rows, min = '34rem') => `<div class="tbl-wrap mt-5"><table class="tbl" style="min-width:${min}"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row" class="!bg-transparent !text-ink text-left font-semibold p-3 align-top border-t border-[#e3e7ef]">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const hero = (crumbs, h1, answer, cta) => `<section class="bg-ink text-white"><div class="wrap pt-7 md:pt-12 pb-10 md:pb-16">${crumbsHTML(crumbs, true)}<h1 class="h-hero2 max-w-4xl">${h1}</h1><p class="lead mt-5 text-slate-200">${answer}</p><p class="mt-3 text-sm text-slate-300">Actualizado el 28 de noviembre de 2026.</p><div class="mt-7">${cta}</div></div></section>`;
const srcList = (keys, extra = '') => `<section class="pb-14"><div class="wrap"><h2 class="h-md">Fuentes</h2><ul class="mt-4 space-y-1.5 list-disc pl-5 text-sm">${keys.map((k) => `<li><a class="underline hover:text-brand" target="_blank" rel="noopener" href="${SRC[k][1]}">${SRC[k][0]}</a></li>`).join('')}${extra}</ul></div></section>`;

export function guiaLey() {
  const path = '/guias/ley-datos-personales-ia-chile';
  const crumbs = [['Inicio', '/'], ['Guías', path], ['Ley de datos personales e IA en Chile', path]];
  const answer = 'La Ley 21.719, que moderniza la protección de datos personales en Chile, entrará en vigencia el 15 de octubre de 2027 y no el 1 de diciembre de 2026, como estaba previsto. El Congreso aprobó el aplazamiento el 17 de noviembre de 2026 para instalar la Agencia de Protección de Datos Personales. Para las empresas que usan IA, la prórroga no elimina el trabajo: da una ventana de unos diez meses y medio para inventariar el uso de IA, controlar los datos personales, preparar los derechos de los titulares y registrar las decisiones automatizadas.';
  const faqs = [
    ['¿Rige hoy la Ley 21.719?', 'No. Fue publicada en diciembre de 2024 y su entrada en vigencia, prevista para el 1 de diciembre de 2026, se aplazó al 15 de octubre de 2027 tras la aprobación del Congreso el 17 de noviembre de 2026.'],
    ['¿Esta guía es asesoría legal?', 'No. Es una guía técnica y operativa de Strata Factory. La interpretación jurídica corresponde a tu asesor legal.'],
    ['¿Qué multas contempla?', 'Hasta 20.000 UTM por infracción, según el análisis de mercado de Strata Factory sobre el texto de la ley. Confirma el detalle con tu asesor legal.']
  ];
  const timeline = [
    ['Diciembre de 2024', 'Se publica la Ley 21.719 sobre protección y tratamiento de datos personales.'],
    ['1 de septiembre de 2026', 'El Ejecutivo ingresa al Senado el proyecto (Boletín 18.623-07) para postergar la entrada en vigencia al 1 de diciembre de 2027.'],
    ['28 de octubre de 2026', 'La Sala del Senado aprueba aplazar la vigencia, esta vez al 15 de octubre de 2027.'],
    ['5 de noviembre de 2026', 'La Comisión de Constitución de la Cámara aprueba por unanimidad, en general, la nueva fecha. En una consulta a 127 organizaciones obligadas, el 72% no se consideraba preparado para el 1 de diciembre de 2026.'],
    ['17 de noviembre de 2026', 'La Cámara aprueba el proyecto y el Congreso lo despacha.'],
    ['15 de octubre de 2027', 'Entra en vigencia la Ley 21.719.']
  ];
  const body = `
${hero(crumbs, 'La Ley 21.719 y tu IA: qué hacer antes del 15 de octubre de 2027', answer, ctaWA('Ordenar mi uso de IA', { need: 'cumplimiento', intro: 'Hola Strata Factory, quiero ordenar el uso de IA frente a la Ley 21.719.', loc: 'guia-ley' }))}
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Cronología del aplazamiento</h2><div>${tbl(['Fecha', 'Qué pasó'], timeline, '30rem')}<p class="mt-3 text-sm text-slate2">Confirma la publicación de la ley modificatoria en el Diario Oficial antes de fijar plazos internos.</p></div></div></section>
<section class="bg-mist sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Qué toca a tu IA</h2>
  <ul class="grid gap-4 max-w-2xl">
    ${li('<strong>Decisiones automatizadas.</strong> La ley incorpora el artículo 8 bis sobre decisiones automatizadas. Si un agente decide o recomienda algo que afecta a una persona (crédito, cobranza, selección, priorización), necesitas registro de la decisión y revisión humana.')}
    ${li('<strong>Derechos de los titulares.</strong> Acceso, rectificación, supresión, oposición y portabilidad. Tu IA y sus registros (conversaciones, bases vectoriales, logs) deben poder responder a estas solicitudes, con un plazo de 30 días corridos según nuestro análisis.')}
    ${li('<strong>Datos sensibles.</strong> Salud y otros datos sensibles exigen más cuidado. Una conversación de WhatsApp con un paciente es un tratamiento de datos de salud.')}
    ${li('<strong>Multas.</strong> Hasta 20.000 UTM por infracción. A valores de octubre de 2026 equivalen a más de $1.443 millones.')}
    ${li('<strong>Uso de IA por el equipo.</strong> Pegar datos de clientes en una herramienta personal es una transferencia a un tercero. El 43% de los incidentes de seguridad de 2026 ya se vincula a Shadow AI (IBM y Ponemon).')}
  </ul></div></section>
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Lista de controles técnicos para los próximos diez meses</h2>
  <ol class="grid gap-5 max-w-2xl list-decimal pl-5 marker:font-display marker:font-bold marker:text-brand">
    <li><strong>Inventario.</strong> Qué herramientas de IA usa tu empresa, quién las usa y con qué datos personales.</li>
    <li><strong>Entorno controlado.</strong> Un espacio aprobado con cláusulas de no entrenamiento y, para datos muy sensibles, modelos locales o nube híbrida.</li>
    <li><strong>Filtros de datos personales.</strong> Anonimizar RUT, nombres, correos y tarjetas antes de cualquier llamada a un modelo externo.</li>
    <li><strong>Flujo de derechos.</strong> Un procedimiento automático para recibir, ubicar, responder y registrar cada solicitud.</li>
    <li><strong>Bitácora y revisión humana.</strong> Registro auditable de las decisiones automatizadas y una persona responsable de revisarlas.</li>
  </ol></div></section>
<section class="bg-mist sec"><div class="wrap"><h2 class="h-md">Qué pasa en otros países</h2>${tbl(byslug('cumplimiento-ia-shadow-ai').table.head, byslug('cumplimiento-ia-shadow-ai').table.rows, '40rem')}<p class="mt-5"><a class="font-semibold text-brand underline underline-offset-4" href="/servicios/cumplimiento-ia-shadow-ai">Ver el sprint de cumplimiento de IA y Shadow AI</a></p></div></section>
<section class="sec"><div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16"><h2 class="h-md">Preguntas frecuentes</h2><div>${faqHTML(faqs, true)}</div></div></section>
${srcList(['az', 'emolLey', 'camara'], '<li><a class="underline hover:text-brand" target="_blank" rel="noopener" href="https://www.carey.cl/api/archivo/gobierno-ingresa-proyecto-de-ley-que-posterga-en-un-ano-entrada-en-vigor-de-la-ley-sobre-proteccion-de-datos-personales?lang=es">Carey, Gobierno ingresa proyecto que posterga la entrada en vigor de la Ley 21.719 (septiembre de 2026)</a></li>')}`;
  return { file: 'guias/ley-datos-personales-ia-chile.html', html: page({ path, title: 'Ley 21.719 y la IA en Chile: qué hacer antes del 15 de octubre de 2027 | Strata Factory', description: 'La Ley 21.719 de datos personales rige desde el 15 de octubre de 2027. Cronología del aplazamiento, qué toca a tu IA y una lista de controles técnicos.', type: 'article', need: 'cumplimiento', intro: 'Hola Strata Factory, quiero ordenar el uso de IA frente a la Ley 21.719.', crumbs, jsonld: [articleNode({ path, headline: 'La Ley 21.719 y tu IA: qué hacer antes del 15 de octubre de 2027', description: answer, datePublished: '2026-11-28' }), faqNode(faqs)], body }) };
}

export function guiaWA() {
  const path = '/guias/whatsapp-api-costos-2026';
  const crumbs = [['Inicio', '/'], ['Guías', path], ['Costos de WhatsApp API 2026', path]];
  const answer = 'Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio de WhatsApp Business API, es decir, las respuestas libres que tu empresa envía dentro de la ventana de 24 horas, y también las plantillas de utilidad enviadas en esa ventana. Cada número dispone de 1.000 mensajes de servicio gratis al mes; después se paga por mensaje entregado. En Chile la referencia es de US$0,020 por mensaje. Un bot que responde en 7 mensajes por consulta paga cada uno: consolidar las respuestas es la palanca más directa para bajar la factura.';
  const faqs = [
    ['¿Cuánto cuesta un mensaje de WhatsApp API en Chile?', 'La referencia es de US$0,020 por mensaje de servicio una vez usados los 1.000 gratis al mes por número. Meta publica la tarifa exacta por país en su página oficial de precios.'],
    ['¿Se cobran los mensajes que envían mis clientes?', 'No. El cambio se aplica a los mensajes que envía la empresa, no a los que recibe.'],
    ['¿Los mensajes del Meta Business Agent se cobran igual?', 'No. Meta Business Agent tiene una facturación aparte, basada en tokens. Según la estimación de Strata Factory, equivale a cerca de US$0,045 por mensaje entregado, sin cupo gratuito.'],
    ['¿Cómo reduzco la factura?', 'Consolidando respuestas en menos mensajes, usando el modelo adecuado para cada tarea, aprovechando caché de prompts y procesando por lotes lo que no es urgente. En cargas elegibles de modelos, los análisis técnicos de 2026 reportan reducciones combinadas de 47% a 85%.']
  ];
  const rates = tbl(['País', 'Mensaje de servicio (USD)'], WA_RATES.map(([n, r]) => [n, 'US$' + String(r).replace('.', ',')]), '20rem');
  const body = `
${hero(crumbs, 'Costos de WhatsApp Business API en 2026: qué cambió el 1 de octubre y cómo reducirlos', answer, ctaWA('Bajar mi factura de WhatsApp', { need: 'finops', intro: 'Hola Strata Factory, quiero bajar mi factura de WhatsApp API.', loc: 'guia-wa' }))}
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Qué cambió exactamente</h2>
  <ul class="grid gap-4 max-w-2xl">
    ${li('Los mensajes de servicio, que eran gratis desde noviembre de 2024, se cobran por mensaje desde el 1 de octubre de 2026.')}
    ${li('Las plantillas de utilidad enviadas dentro de la ventana de 24 horas, gratis entre julio de 2025 y septiembre de 2026, también se cobran.')}
    ${li('La tarifa del mensaje de servicio es la misma que la de la plantilla de utilidad en cada país, y no hay descuento por volumen.')}
    ${li('Cada número empresarial tiene 1.000 mensajes de servicio gratis al mes.')}
    ${li('Los mensajes del Meta Business Agent se facturan aparte, por tokens.')}
  </ul></div></section>
<section class="bg-mist sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Tarifas de referencia por país</h2><div>${rates}<p class="mt-3 text-sm text-slate2">Tarifas de servicio en dólares, referencia de octubre de 2026 según el informe de mercado de Strata Factory. En Chile, el valor de US$0,020 coincide con lo informado por la prensa. Confirma siempre la tarifa vigente en la página oficial de Meta.</p></div></div></section>
<section class="sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Un ejemplo con números</h2><div class="max-w-2xl"><p>Una pyme atiende 3.000 conversaciones al mes y envía 2.000 avisos de utilidad. Su bot responde con 7 mensajes por conversación: son 21.000 mensajes de servicio, de los cuales 20.000 son facturables tras los 1.000 gratis, más 2.000 de utilidad, 22.000 en total.</p>
  ${tbl(['País', 'Hoy (7 mensajes)', 'Consolidado (2,5 mensajes)', 'Ahorro anual'], [['Chile (US$0,020)', 'US$5.280 al año', 'US$2.040 al año', 'US$3.240 (61,4%)'], ['Perú (US$0,030)', 'US$7.920 al año', 'US$3.060 al año', 'US$4.860 (61,4%)']], '30rem')}
  <p class="mt-3 text-sm text-slate2">Con 2,5 mensajes por conversación quedan 7.500 mensajes de servicio, 6.500 facturables, más 2.000 de utilidad: 8.500 en total. Es un escenario ilustrativo; tu caso depende de tu volumen y de cómo responde tu bot.</p>
  <p class="mt-5"><a class="btn-red" href="/herramientas/calculadora-whatsapp-api">Calcular mi caso</a></p></div></div></section>
<section class="bg-mist sec"><div class="wrap grid md:grid-cols-[.8fr_1.4fr] gap-6 md:gap-14"><h2 class="h-md">Cinco palancas para bajar la factura</h2>
  <ol class="grid gap-4 max-w-2xl list-decimal pl-5 marker:font-display marker:font-bold marker:text-brand">
    <li><strong>Consolidar respuestas.</strong> Una respuesta completa en lugar de 6 o 7 burbujas.</li>
    <li><strong>Enrutar modelos.</strong> Un modelo pequeño para lo simple y uno grande solo cuando hace falta: entre 40% y 60% de ahorro en cargas elegibles.</li>
    <li><strong>Caché de prompts.</strong> Reutilizar prefijos estables: entre 45% y 80%.</li>
    <li><strong>Procesar por lotes.</strong> Hasta 50% de descuento en cargas no urgentes.</li>
    <li><strong>Límites y alertas.</strong> Tope de tokens por conversación y aviso cuando el gasto supera 110% de la línea base.</li>
  </ol></div></section>
<section class="sec"><div class="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-16"><h2 class="h-md">Preguntas frecuentes</h2><div>${faqHTML(faqs, true)}</div></div></section>
${srcList(['radioag', 'respond'], '<li><a class="underline hover:text-brand" href="/servicios/finops-whatsapp-api">Strata Factory, sprint de FinOps de WhatsApp API</a></li>')}`;
  return { file: 'guias/whatsapp-api-costos-2026.html', html: page({ path, title: 'Costos de WhatsApp Business API 2026 y cómo reducirlos | Strata Factory', description: 'Meta cobra los mensajes de servicio desde el 1 de octubre de 2026. Tarifas por país, un ejemplo con números y cinco palancas para bajar tu factura.', type: 'article', need: 'finops', intro: 'Hola Strata Factory, quiero bajar mi factura de WhatsApp API.', crumbs, jsonld: [articleNode({ path, headline: 'Costos de WhatsApp Business API en 2026: qué cambió y cómo reducirlos', description: answer, datePublished: '2026-11-28' }), faqNode(faqs)], body }) };
}
