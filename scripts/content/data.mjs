// Datos compartidos: dolores, industrias, países, financiamiento, FAQ y fuentes.

export const SRC = {
  ey: ['EY, Desafíos y tendencias para las empresas en Latinoamérica 2026', 'https://www.ey.com/content/dam/ey-unified-site/ey-com/latam/insights/desafios-tendencias-empresas-latinoamerica/documents/2026/ey-desafios-tendencias-empresas-latinoamerica-2026.pdf'],
  cardinal: ['Cardinal, estudios de IA en Latinoamérica (EY, Banxico, ManageEngine)', 'https://cardinal.cl/informe/estudios-latinoamerica'],
  radioag: ['Radio Agricultura, WhatsApp comenzó a cobrar por mensajes (2 oct 2026)', 'https://www.radioagricultura.cl/noticias/nacional/whatsapp-comenzo-a-cobrar-por-envio-de-mensajes-cuanto-cuestan-y-a-quienes-afecta-la-medida_20261002/'],
  respond: ['respond.io, Cambio de precios de WhatsApp 2026', 'https://respond.io/es/blog/whatsapp-pricing-change-2026'],
  az: ['AZ Abogados, Congreso aprueba postergación de la Ley 21.719 (18 nov 2026)', 'https://www.az.cl/?p=264501'],
  emolLey: ['Emol, Senado aprueba aplazar la Ley de Datos Personales (28 oct 2026)', 'https://www.emol.com/noticias/Economia/2026/10/28/1215480/ley-datos-personales-senado-postergacion.html'],
  camara: ['Cámara de Diputados, Comisión aprobó postergar la ley de datos (5 nov 2026)', 'https://www.camara.cl/cms/2026/11/05/proteccion-de-datos-comision-aprobo-postergar-entrada-en-vigencia-de-la-ley/'],
  sii144: ['SII, Resolución Exenta N° 144 (plazo 1 de mayo de 2027)', 'https://www.sii.cl/noticias/2026/291026noti01aav.htm'],
  bcn21850: ['BCN, Ley 21.850', 'https://www.bcn.cl/leychile/navegar?idNorma=1229250'],
  emol21850: ['Emol, Ley 21.850 publicada en el Diario Oficial (17 oct 2026)', 'https://www.emol.com/noticias/Nacional/2026/10/17/1214405/ley-reconstruccion-diario-oficial-medidas.html'],
  pati: ['Corfo, convocatorias PATI y Capital Humano', 'https://portalinnova.cl/corfo-impulsa-innovacion-en-pymes-con-convocatorias-para-absorcion-tecnologica-y-capital-humano-especializado/'],
  patiMB: ['Mediabanco, PATI: topes y modalidades', 'https://www.mediabanco.com/?p=342080'],
  proinnovate: ['ProInnóvate, Concurso Mipymes Digitales', 'https://www.gob.pe/institucion/proinnovate/campa%C3%B1as/91365-concurso-mipymes-digitales-convocatoria-2025'],
  procomer: ['Alegra, Fondos no reembolsables PROCOMER 2026', 'https://blog.alegra.com/costa-rica/fondos-no-reembolsables-procomer/']
};

export const PAINS = [
  { id: 'roi', q: 'Invertimos en IA y no vemos el retorno', n: '83%', stat: 'de las empresas de Latinoamérica sigue en fases iniciales de IA; solo el 5% reporta resultados significativos.', src: 'EY, 1.988 directivos de 18 países, julio de 2026', a: 'Medimos el antes con una línea base auditable, rescatamos el piloto y mostramos el retorno en tu estado de resultados.', href: '/servicios/rescate-pilotos-ia', cta: 'Rescatar mi piloto', need: 'diagnostico' },
  { id: 'erp', q: 'La IA no entiende los datos de nuestro ERP', n: '73%', stat: 'de las organizaciones reporta problemas de calidad o disponibilidad de datos como freno para capturar valor con IA.', src: 'SAP Multi-Country Latinoamérica', a: 'Conectamos tu ERP y tu facturación electrónica por API oficial o servidor MCP, con permisos mínimos y sin migrar de software.', href: '/servicios/integracion-erp-mcp', cta: 'Conectar mi ERP', need: 'erp' },
  { id: 'agentes', q: 'Queremos agentes de IA, pero con control', n: '3%', stat: 'de las empresas se considera completamente preparada para desplegar agentes a escala; el 64% ya los probó.', src: 'SAP Latinoamérica; Gartner estima que más del 40% de los proyectos agénticos se cancelará antes de fines de 2027', a: 'Flujos deterministas para lo contable y razonamiento acotado donde el caso varía, con validación humana en las excepciones.', href: '/servicios/operacion-ia-administrada', cta: 'Operar mis agentes', need: 'operacion' },
  { id: 'shadow', q: 'Mi equipo usa IA por su cuenta y vienen las leyes de datos', n: '43%', stat: 'de los incidentes de seguridad ya se vincula a Shadow AI, el doble que un año antes.', src: 'IBM y Ponemon, Cost of a Data Breach 2026', a: 'Entorno corporativo controlado, filtros de datos personales y bitácora auditable. En Chile la Ley 21.719 rige desde el 15 de octubre de 2027.', href: '/servicios/cumplimiento-ia-shadow-ai', cta: 'Ordenar mi IA', need: 'cumplimiento' },
  { id: 'wa', q: 'WhatsApp nos sale más caro desde octubre', n: 'US$0,020', stat: 'por mensaje de servicio en Chile, una vez usados los 1.000 mensajes gratis al mes por número.', src: 'Meta, vía Radio Agricultura, 2 de octubre de 2026', a: 'Consolidamos mensajes y optimizamos el uso de modelos para recortar la factura sin perder calidad de atención.', href: '/servicios/finops-whatsapp-api', cta: 'Bajar mi factura', need: 'finops' },
  { id: 'equipo', q: 'Mi equipo no sabe sacarle partido', n: '24 pts', stat: 'de diferencia en ROI entre equipos preparados para usar IA (89%) y el resto (65%).', src: 'Recopilación de estudios ejecutivos 2026', a: 'Talleres de 12 a 24 horas con relator en vivo, trabajados sobre tus propios procesos y datos.', href: '/servicios/capacitacion-ia-equipos', cta: 'Capacitar a mi equipo', need: 'capacitacion' }
];

export const INDUSTRIES = [
  {
    id: 'logistica', name: 'Logística, transporte y comercio exterior',
    pain: 'Digitado manual de guías, remitos y facturas, poca visibilidad de la hora estimada de llegada y una nueva obligación de datos de transporte en facturas y guías de despacho: la Resolución 144 del SII se hace obligatoria el 1 de mayo de 2027.',
    solution: 'Extracción automática de documentos, validación de los campos de transporte y un agente de WhatsApp de trazabilidad conectado a tu ERP o TMS (integración con ERP y conciliación de documentos).',
    links: [['IA conectada a tu ERP', '/servicios/integracion-erp-mcp']],
    ev: [['Referencia de proveedor regional (no es un caso de Strata)', 'SICIA, en un flujo de más de 200 documentos al día: procesamiento 10 veces más rápido con 95% de precisión y ahorro neto de US$3.500 al mes.'], ['Referencia de mercado', 'Programa colombiano de productividad ENCUBEx: 15% menos de lead time.']]
  },
  {
    id: 'distribucion', name: 'Distribución B2B y mayoristas',
    pain: 'Gran parte de los pedidos B2B en Perú, México, Colombia y Chile entra por el WhatsApp personal de los vendedores, fuera del CRM y del ERP, con quiebres de stock y exceso de inventario.',
    solution: 'Agente de pedidos WhatsApp-ERP: captura pedidos y audios por la API oficial, los enlaza al stock y precios de tu ERP y suma reposición predictiva.',
    links: [['IA conectada a tu ERP', '/servicios/integracion-erp-mcp']],
    ev: [['Referencia de proveedor regional (no es un caso de Strata)', 'SICIA, en una distribuidora de más de 500 SKUs: 30% menos de sobre-stock y 45% menos de quiebres, con ahorro neto de US$4.200 al mes.'], ['Estimación de agencia B2B', 'Adding estima entre 15% y 25% más de reuniones con seguimiento automatizado.']]
  },
  {
    id: 'mineria-construccion', name: 'Proveedores mineros, construcción e inmobiliarias',
    pain: 'En Chile, el 66% de los proveedores mineros sigue en exploración o piloto de IA y 8 de cada 10 carecen de gobernanza (Estudio ITD-IA Alta Ley 2026). Construcción e inmobiliarias arrastran baja digitalización y desorden en la postventa.',
    solution: 'Postventa y garantías por WhatsApp con contratistas, plazos y actas digitales, y controles de gobernanza de IA que exigen los mandantes mineros.',
    links: [['Caso de postventa inmobiliaria', '/casos/inmobiliaria'], ['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai']],
    ev: [['Caso de Strata Factory', 'Postventa inmobiliaria con registro fotográfico, plazos por contratista y acta digital firmada. Los resultados se miden contra la línea base de cada cliente.']]
  },
  {
    id: 'manufactura', name: 'Manufactura',
    pain: 'Paradas no planificadas, mermas por variabilidad entre turnos, planificación manual de órdenes y conciliación lenta de insumos, con urgencia por salir de la fase piloto.',
    solution: 'Secuenciación y alertas sobre datos históricos de planta y ERP, control documental de calidad y automatización de compras de repuestos. Es apalancable con CORFO PATI o con Fábricas de Productividad.',
    links: [['Rescate de pilotos', '/servicios/rescate-pilotos-ia'], ['Financiamiento', '/financiamiento']],
    ev: [['Benchmark de fabricante de software (no es un caso de Strata)', 'SAP reporta 50% menos de planificación manual y 75% más de planificación a tiempo.'], ['Referencia de mercado', 'ENCUBEx: hasta 53% menos de costos de no calidad y 14% más de eficiencia de ciclo.']]
  },
  {
    id: 'servicios-profesionales', name: 'Estudios jurídicos y contables',
    pain: 'Presión sobre el cobro por hora, riesgo de errores sin revisión humana efectiva y carga manual en la causación de XML, DTE o CFDI y en los cierres mensuales.',
    solution: 'Entorno de IA soberano con buscador privado sobre contratos y jurisprudencia, sin fuga de datos de clientes, y causación contable automática con validación humana.',
    links: [['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai'], ['IA conectada a tu ERP', '/servicios/integracion-erp-mcp']],
    ev: [['Compilación de estudios globales 2026', 'Entre 40% y 70% de ganancia de productividad en trabajo del conocimiento.'], ['Benchmark de fabricantes de ERP (SAP y Odoo)', 'Hasta 75% menos de tiempo en papeleo financiero.']]
  },
  {
    id: 'agro', name: 'Agroindustria y acuicultura',
    pain: 'Alta carga de reportería regulatoria (Sernapesca, Subpesca, Aduanas), trazabilidad de exportación, escasez de técnicos en zonas remotas y costos energéticos.',
    solution: 'Agentes de cumplimiento regulatorio y de proveedores: recopilación automática de datos operacionales para informes, validación documental de proveedores y monitoreo de la cadena de frío.',
    links: [['Rescate de pilotos', '/servicios/rescate-pilotos-ia']],
    ev: [['Caso publicado por otra consultora chilena (Muze AI, salmonicultura; no es de Strata)', '60% menos de tiempo en reportes regulatorios y 75% menos de errores documentales.']]
  },
  {
    id: 'salud', name: 'Salud y clínicas (estética, dental, centros médicos)',
    pain: 'Horas muertas por inasistencias, cálculo manual de honorarios por profesional en planillas y la máxima exposición legal al tratar datos de salud.',
    solution: 'Agente de agenda con privacidad por diseño y liquidación automática de honorarios, conectado a tu software.',
    links: [['Caso de salud y servicios', '/casos/salud'], ['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai']],
    ev: [['Caso de Strata Factory', 'Eliminación de planillas de comisiones y reducción de inasistencias, medidas contra la línea base de cada cliente.'], ['Referencia de proveedor regional (no es un caso de Strata)', 'SICIA en servicios: 70% de las consultas resueltas automáticamente.']]
  },
  {
    id: 'finanzas', name: 'Finanzas, fintech y cobranza',
    pain: 'Más de 540 fintech en Chile bajo presión de rentabilidad y de transición a Open Finance, conciliaciones bancarias lentas y obligación de explicabilidad y revisión humana en el scoring de crédito.',
    solution: 'Conciliación bancaria por API o webhook con control de excepciones, cobranza escalonada multicanal y auditoría de decisiones automatizadas.',
    links: [['IA conectada a tu ERP', '/servicios/integracion-erp-mcp'], ['Cumplimiento y Shadow AI', '/servicios/cumplimiento-ia-shadow-ai']],
    ev: [['Reporte sectorial fintech Chile 2026', 'El 66% de las fintech integra IA, con reducciones operativas de 44%.']]
  },
  {
    id: 'comercio', name: 'Comercio, retail y e-commerce',
    pain: 'Descalces de stock entre tiendas físicas, Shopify y MercadoLibre, consultas repetitivas de postventa y encarecimiento de campañas y de mensajes de WhatsApp.',
    solution: 'Sincronización de inventario en tiempo real entre POS, ERP y marketplaces, y un agente comercial con mensajes consolidados.',
    links: [['Caso de e-commerce', '/casos/ecommerce'], ['FinOps de WhatsApp', '/servicios/finops-whatsapp-api']],
    ev: [['Estimación de McKinsey citada en análisis regional', 'Entre 5% y 15% más de ingresos con motores de recomendación bien implementados.'], ['Modelo de tarifas de Meta, octubre de 2026 (ilustrativo)', '61,4% menos de mensajes de servicio facturables al consolidar respuestas.']]
  }
];

export const COUNTRIES = [
  { id: 'chile', name: 'Chile', code: 'CL', wa: 'US$0,0200', rule: 'Ley 21.719 de datos personales, vigente desde el 15 de octubre de 2027; franquicia SENCE (Ley 21.850); Resolución 144 del SII, obligatoria el 1 de mayo de 2027.', erp: 'Defontana, Softland, Bsale, SAP Business One, Odoo, Random; facturación electrónica SII.', wedge: 'Consorcio CORFO PATI, sprint de cumplimiento, FinOps de WhatsApp, capacitación vía SENCE y productos de postventa y conciliación.', hook: 'Tres fechas fijas ordenan la agenda de las empresas chilenas: Ley 21.719, SENCE y SII.', primary: true },
  { id: 'peru', name: 'Perú', code: 'PE', wa: 'US$0,0300', rule: 'Ley 31814 y D.S. 115-2025-PCM, vigentes desde enero de 2026; SIRE de SUNAT.', erp: 'SAP Business One, Odoo y ERPs locales; facturación SUNAT (SIRE, CPE).', wedge: 'FinOps de WhatsApp, cumplimiento del D.S. 115-2025-PCM y ProInnóvate Mipymes Digitales.', hook: 'La tarifa de Meta más alta de la región: el sobrecosto de WhatsApp es el gancho de entrada.', primary: true },
  { id: 'colombia', name: 'Colombia', code: 'CO', wa: 'US$0,0008', rule: 'Ley 1581 de 2012 y Circular Externa 002 de 2024 de la SIC.', erp: 'Siigo, Alegra, World Office, SAP Business One, Odoo; facturación DIAN (UBL, CUFE).', wedge: 'Rescate de pilotos, cumplimiento de la Circular 002, integración con Siigo o Alegra y Fábricas de Productividad.', hook: 'Con una tarifa de Meta muy baja, el gancho no es WhatsApp sino el rescate de pilotos y el 82% de uso de IA personal en el trabajo.', primary: true },
  { id: 'mexico', name: 'México', code: 'MX', wa: 'US$0,0085', rule: 'Nueva LFPDPPP, vigente desde marzo de 2025.', erp: 'CONTPAQi, Alegra, SAP Business One, Odoo, NetSuite; facturación SAT (CFDI 4.0).', wedge: 'Rescate de pilotos con medición de ROI y pedidos WhatsApp-ERP con CFDI 4.0 para distribución y manufactura.', hook: 'El 57,3% de los establecimientos con más de 100 trabajadores no percibió impacto en ventas por trabajador (Banxico) y el 46% no mide el ROI.', primary: true },
  { id: 'ecuador', name: 'Ecuador', code: 'EC', wa: 'US$0,0113', rule: 'LOPDP, con sanciones activas desde diciembre de 2025.', erp: 'Odoo, SAP Business One y ERPs locales; facturación SRI.', wedge: 'Cumplimiento de la LOPDP y conciliación con el SRI para finanzas, salud y comercio.', hook: 'Multas de hasta 1% del volumen de negocios para infracciones graves.' },
  { id: 'costa-rica', name: 'Costa Rica', code: 'CR', wa: 'US$0,0113', rule: 'Estrategia Nacional de IA 2024–2027 (MICITT).', erp: 'Alegra, Odoo, SAP Business One; facturación Hacienda (TRIBU-CR).', wedge: 'Sprint comercial y de exportación más operación administrada, con fondos no reembolsables de PROCOMER.', hook: 'Base exportadora médica, de servicios y alimentaria.' },
  { id: 'panama', name: 'Panamá', code: 'PA', wa: 'US$0,0113', rule: 'Ley 81 de 2019; el art. 19 regula las decisiones automatizadas.', erp: 'SAP Business One, Odoo y ERPs logísticos; facturación DGI (PAC).', wedge: 'Cumplimiento de la Ley 81 y automatización logística, de propiedad horizontal y de servicios.', hook: 'Hub logístico, inmobiliario y financiero.' }
];

export const FUNDING = [
  ['Chile', 'Corfo PATI (Programa de Absorción Tecnológica para la Innovación)', 'Hasta 60% del costo total, con topes de $350 a $390 millones según la modalidad. Por tamaño: 80% micro y pequeñas, 60% medianas, 40% grandes. Ventanilla abierta en 2026.', 'Strata arma grupos de 3 a 5 pymes del mismo rubro con un cuello de botella común y figura como proveedor tecnológico.', ['pati', 'patiMB']],
  ['Chile', 'Franquicia tributaria SENCE (Ley 21.850)', 'Tope anual de 0,7% de la planilla (antes 1%). Financia 80% para remuneraciones de hasta 25 UTM y 50% en el tramo siguiente. Calendario escalonado entre noviembre de 2026 y enero de 2027.', 'Financia los talleres con relator en vivo, a través de un OTEC acreditado.', ['bcn21850', 'emol21850']],
  ['Perú', 'ProInnóvate, Concurso Mipymes Digitales', 'Hasta S/ 45.000 en total; la fase de implementación, hasta S/ 40.000 (50% a 70% según ventas). Datos de la convocatoria 2025: confirma la vigente.', 'Ejecución de sprints de IA y automatización mediante una entidad proveedora de servicios tecnológicos registrada.', ['proinnovate']],
  ['Colombia', 'Fábricas de Productividad y Sostenibilidad (iNNpulsa y Cámaras de Comercio)', 'Hasta 60 horas de asistencia técnica especializada cofinanciada, con aporte de la empresa desde cerca de 30%.', 'Puerta de entrada para sprints y operación administrada, a través de un socio inscrito.', []],
  ['Costa Rica', 'PROCOMER (Impulso Tecnológico) e INNOVATECH', 'Fondos no reembolsables de ₡7 a ₡9 millones, con hasta 80% de cobertura.', 'Pymes exportadoras, TIC y agroindustriales que buscan eficiencia operativa y trazabilidad.', ['procomer']],
  ['Uruguay', 'ANDE Modo Digital y ANII', 'Créditos subsidiados para software, asistencia técnica y adecuación tecnológica. Disponible para proyectos desde 2027.', 'Respaldo con factura proforma para integración ERP y gobernanza.', []]
];

export const HOME_FAQS = [
  ['¿Qué es Strata Factory y qué hace?', 'Strata Factory es una firma de ingeniería de IA operativa con base en Santiago de Chile. Mide el retorno real de la IA, rescata pilotos que no llegaron a producción, conecta agentes a tu ERP y a WhatsApp sin migrar de software, y ordena el cumplimiento normativo y los costos de IA y de WhatsApp API. Atiende a medianas empresas y pymes de Chile, México, Colombia, Perú, Ecuador, Costa Rica y Panamá, de forma remota.'],
  ['¿Cuánto cuesta?', 'Cada proyecto tiene precio y plazo cerrados por escrito antes de empezar. Referencias en Chile, más IVA: diagnóstico desde $590.000; sprint de FinOps o rescate de un flujo desde $2.900.000; sprint de ERP o cumplimiento desde $6.000.000; operación administrada desde $490.000 al mes. Los precios en dólares están en la <a class="underline" href="/servicios#precios">tabla de precios</a>.'],
  ['¿El diagnóstico es gratis?', 'La primera conversación de 15 minutos es sin costo. El diagnóstico de ROI es un servicio de precio fijo (desde $590.000 + IVA) y se descuenta 100% si contratas una implementación dentro de los 60 días siguientes. Conservas los cuatro documentos aunque decidas no continuar.'],
  ['¿Por qué fallan los pilotos de IA y cómo se rescatan?', 'Suelen fallar porque se pide al modelo que haga cálculos y reglas que deberían ser deterministas, porque faltan datos ordenados del ERP y porque nadie mide contra una línea base. El rescate separa lo exacto de lo que razona el modelo, agrega control humano en las excepciones y deja una suite de evaluación con casos reales.'],
  ['¿Necesito cambiar mi ERP, CRM o software actual?', 'No. Conectamos por API oficial o por servidor MCP, con un usuario técnico de privilegio mínimo. La compatibilidad depende de la apertura de API de cada ERP (por ejemplo Defontana, Softland, Bsale, SAP Business One, Odoo, Siigo, Alegra o CONTPAQi) y se valida en el diagnóstico.'],
  ['¿Cómo se mide el ROI?', 'Fijamos una línea base antes de construir (horas, errores, tiempos de respuesta y costo mensual) y medimos contra ella después. La fórmula es: ROI a 12 meses = [(horas reasignadas × costo hora) + ahorro en errores, multas y tarifas de Meta + margen de ventas recuperadas − costo total a 12 meses] ÷ costo total a 12 meses. Solo se cuentan las horas que se reasignan a tareas de valor.'],
  ['¿Cuánto cobra WhatsApp Business API desde octubre de 2026?', 'Desde el 1 de octubre de 2026 Meta cobra los mensajes de servicio, con 1.000 gratis al mes por número. En Chile la referencia es de US$0,020 por mensaje; en Perú, US$0,030. La <a class="underline" href="/herramientas/calculadora-whatsapp-api">calculadora gratuita</a> estima tu sobrecosto anual y el ahorro al consolidar mensajes.'],
  ['¿Cuándo entra en vigencia la Ley 21.719 de datos personales en Chile y qué implica para la IA?', 'El 15 de octubre de 2027, tras el aplazamiento aprobado por el Congreso el 17 de noviembre de 2026. Para la IA importan las decisiones automatizadas (art. 8 bis), los derechos de los titulares y las multas de hasta 20.000 UTM. Más detalle en la <a class="underline" href="/guias/ley-datos-personales-ia-chile">guía de la ley y la IA</a>.'],
  ['¿Se puede cofinanciar con CORFO o SENCE?', 'Sí, según el caso. CORFO PATI cofinancia hasta 60% para grupos de pymes y la franquicia SENCE puede financiar la capacitación con relator en vivo. Las condiciones cambian por convocatoria; revisa la página de <a class="underline" href="/financiamiento">financiamiento</a>.'],
  ['¿Trabajan con empresas fuera de Chile?', 'Sí. Atendemos de forma remota a empresas de México, Colombia, Perú, Ecuador, Costa Rica y Panamá. La facturación y su tratamiento tributario se definen en la propuesta.'],
  ['¿Qué pasa con la privacidad de mis datos?', 'Diseñamos un entorno corporativo controlado, con cláusulas de no entrenamiento y filtros que anonimizan datos personales antes de llamar a modelos externos. Para datos muy sensibles se puede usar modelos locales o nube híbrida. Cada acción de un agente queda en un registro auditable.'],
  ['¿En qué se diferencia Strata de un bot barato o de una plataforma SaaS?', 'Los bots de WhatsApp de bajo costo parten en torno a $150.000 a $400.000 de implementación en Chile y resuelven conversaciones simples. Las plataformas SaaS activan rápido, pero son rígidas ante ERPs locales y alojan tus datos en servidores de terceros. Strata se ubica en el medio: ingeniería sobre tu stack, con trazabilidad, cumplimiento y medición, y con responsabilidad local en Chile.']
];

export const fmtSources = (keys) => keys.map((k) => `<li><a class="underline hover:text-brand" href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a></li>`).join('');

export const IND_SHORT = {
  logistica: ['Logística y comex', 'Guías y facturas digitadas a mano'],
  distribucion: ['Distribución B2B', 'Pedidos por el WhatsApp personal del vendedor'],
  'mineria-construccion': ['Minería e inmobiliarias', 'Postventa y gobernanza de IA'],
  manufactura: ['Manufactura', 'Paradas y planificación manual'],
  'servicios-profesionales': ['Estudios jurídicos y contables', 'Cierres mensuales y revisión de contratos'],
  agro: ['Agro y acuicultura', 'Reportes regulatorios y trazabilidad'],
  salud: ['Salud y clínicas', 'Inasistencias y comisiones en planillas'],
  finanzas: ['Finanzas y cobranza', 'Conciliaciones y cobranza lentas'],
  comercio: ['Comercio y e-commerce', 'Stock descuadrado entre canales']
};
export const PAIS_KEY = {
  chile: ['15 oct 2027', 'entra en vigencia la Ley 21.719 de datos'],
  peru: ['US$0,030', 'por mensaje de WhatsApp, la tarifa más alta'],
  colombia: ['Circular 002', 'de la SIC: ya se fiscaliza IA y datos'],
  mexico: ['CFDI 4.0', 'pedidos de WhatsApp conectados a tu ERP'],
  ecuador: ['LOPDP', 'multas de hasta 1% del volumen de negocios'],
  'costa-rica': ['PROCOMER', 'fondos no reembolsables para digitalizar'],
  panama: ['Ley 81', 'ARCO en 5 a 10 días hábiles']
};
