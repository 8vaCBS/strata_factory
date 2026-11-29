// Generador estático de stratafactory.cl · uso: node site/build.mjs  → escribe en /public
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, SECTOR_PAGES, COUNTRY_PAGES, GUIDES, TOOLS, FAQ_HOME } from './content.mjs';
import { strip } from './lib.mjs';
import { homePage } from './home.mjs';
import { servicePage, sectorPage, countryPage, guidePage, toolPage, privacyPage, notFoundPage } from './pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');
const st = join(root, 'site', 'static');

if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });

// Estáticos: fuentes en /fonts, CSS/JS/imágenes en /assets
mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(st, 'fonts'), join(out, 'fonts'), { recursive: true });
cpSync(join(st, 'styles.css'), join(out, 'assets', 'styles.css'));
for (const f of readdirSync(join(st, 'assets'))) cpSync(join(st, 'assets', f), join(out, 'assets', f));
const js = readFileSync(join(st, 'app.js'), 'utf8').replace('__WA__', SITE.wa).replace('__ENDPOINT__', SITE.endpoint);
writeFileSync(join(out, 'assets', 'app.js'), js);

const pages = [{ path: '/', html: homePage(), pri: '1.0' }];
SERVICES.forEach((s) => pages.push({ ...servicePage(s), pri: '0.9' }));
SECTOR_PAGES.forEach((s) => pages.push({ ...sectorPage(s), pri: '0.8' }));
Object.keys(COUNTRY_PAGES).forEach((k) => pages.push({ ...countryPage(k), pri: '0.8' }));
GUIDES.forEach((g) => pages.push({ ...guidePage(g), pri: '0.7' }));
TOOLS.forEach((t) => pages.push({ ...toolPage(t), pri: '0.8' }));
pages.push({ ...privacyPage(), pri: '0.3' });

for (const p of pages) {
  const file = p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`;
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), p.html);
}
const nf = notFoundPage();
writeFileSync(join(out, '404.html'), nf.html);

// sitemap.xml
const urls = pages.map((p) => `  <url><loc>${SITE.url}${p.path === '/' ? '/' : p.path}</loc><lastmod>${SITE.updated}</lastmod><priority>${p.pri}</priority></url>`).join('\n');
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

// robots.txt: se permiten explícitamente los rastreadores de IA generativa (GEO)
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bingbot'];
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\n# Crawlers de IA generativa: permitidos explícitamente\n${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n')}\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// llms.txt (resumen para modelos) y llms-full.txt (contenido completo en Markdown)
const u = (p) => `${SITE.url}${p}`;
const llms = `# Strata Factory

> Firma chilena de ingeniería de IA operativa, contexto empresarial y gobernanza medible para el mid-market y las PyMEs de Latinoamérica. Base en Santiago de Chile. Lleva pilotos de IA a producción, conecta la IA al ERP, implementa cumplimiento de Shadow AI (Ley 21.719 y normativa LATAM), reduce el costo de WhatsApp Business API y de modelos (AI FinOps) y habilita equipos. Atiende de forma remota en Chile, Perú, Colombia, México, Ecuador, Costa Rica y Panamá.

Última actualización: ${SITE.updatedHuman}. No publica tarifas: trabaja con alcance, plazo y valor cerrados por escrito tras un diagnóstico; la conversación inicial de 15 minutos no tiene costo.

## Servicios
${SERVICES.map((s) => `- [${s.name}](${u('/servicios/' + s.slug)}): ${s.card}`).join('\n')}

## Casos por sector
${SECTOR_PAGES.map((s) => `- [${s.short}](${u('/casos/' + s.slug)}): ${strip(s.h1)}`).join('\n')}

## Países
${Object.entries(COUNTRY_PAGES).map(([k, c]) => `- [IA para empresas en ${c.name}](${u('/' + k)})`).join('\n')}

## Guías
${GUIDES.map((g) => `- [${strip(g.h1)}](${u('/guias/' + g.slug)}): ${g.desc}`).join('\n')}

## Herramientas
${TOOLS.map((t) => `- [${t.name}](${u('/herramientas/' + t.slug)}): ${t.desc}`).join('\n')}

## Contacto
- Email: ${SITE.email}
- WhatsApp: ${SITE.waHuman}
- Contenido completo en Markdown: ${u('/llms-full.txt')}
`;
writeFileSync(join(out, 'llms.txt'), llms);

const faqMd = (f) => f.map(([q, a]) => `**${q}**\n${strip(a)}`).join('\n\n');
const full = [
  `# Strata Factory · contenido completo\n\nActualizado el ${SITE.updatedHuman}. Fuente: ${SITE.url}`,
  `## Preguntas frecuentes\n\n${faqMd(FAQ_HOME)}`,
  ...SERVICES.map((s) => `## ${s.name} (${s.code})\n${u('/servicios/' + s.slug)}\n\n${strip(s.answer)}\n\nSíntomas:\n${s.who.map((x) => `- ${x}`).join('\n')}\n\nEntregables:\n${s.delivers.map(([t, d]) => `- ${t}: ${d}`).join('\n')}\n\nCifras:\n${s.kpis.map(([n, t, src]) => `- ${n}: ${t}${src ? ` (${src})` : ''}`).join('\n')}\n\n${faqMd(s.faq)}`),
  ...SECTOR_PAGES.map((s) => `## Caso: ${s.short}\n${u('/casos/' + s.slug)}\n\n${strip(s.answer)}\n\nEvidencia:\n${s.ev.map(([n, t, src]) => `- ${n}: ${t} (${src})`).join('\n')}\n\n${faqMd(s.faq)}`),
  ...Object.entries(COUNTRY_PAGES).map(([k, c]) => `## IA para empresas en ${c.name}\n${u('/' + k)}\n\n${strip(c.answer)}\n\nCifras:\n${c.kpis.map(([n, t]) => `- ${n}: ${t}`).join('\n')}\n\nCofinanciamiento: ${c.fin}\n\n${faqMd(c.faq)}`),
  ...GUIDES.map((g) => `## ${strip(g.h1)}\n${u('/guias/' + g.slug)}\n\n${strip(g.answer)}\n\n${g.sections.map((s) => `### ${s.h}\n${s.p ? strip(s.p) + '\n' : ''}${s.ul ? s.ul.map((x) => `- ${strip(x)}`).join('\n') : ''}`).join('\n\n')}\n${g.table ? `\n| ${g.table.head.join(' | ')} |\n|${g.table.head.map(() => '---').join('|')}|\n${g.table.rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n` : ''}\n${faqMd(g.faq)}\n\nFuentes: ${g.sources.join('; ')}`),
].join('\n\n---\n\n');
writeFileSync(join(out, 'llms-full.txt'), full + '\n');

console.log(`✔ ${pages.length + 1} páginas → public/  (${pages.map((p) => p.path).join(' ')})`);
