import { mkdir, readFile, writeFile, cp, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { renderHome, renderProject, render404, escapeHTML } from '../src/render.js';
import { projects, profile } from '../src/data.js';
import { messages } from '../src/i18n.js';

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const dist = path.join(root, 'dist');
if (dist !== path.resolve(root, 'dist') || !dist.startsWith(root + path.sep)) throw new Error('Unsafe build directory');
const existing = await lstat(dist).catch(() => null);
if (existing?.isSymbolicLink()) throw new Error('The build directory must not be a symbolic link');
await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, 'assets/app'), { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });
for (const filename of ['app.js', 'render.js', 'data.js', 'i18n.js']) await cp(path.join(root, 'src', filename), path.join(dist, 'assets/app', filename));
await cp(path.join(root, 'src/styles.css'), path.join(dist, 'assets/styles.css'));

let siteURL = process.env.SITE_URL || '';
if (siteURL) {
  const parsed = new URL(siteURL);
  if (!['https:', 'http:'].includes(parsed.protocol)) throw new Error('SITE_URL must be an HTTP(S) URL');
  if (!siteURL.endsWith('/')) siteURL += '/';
}
const e = escapeHTML;
const hash = (text) => `sha256-${createHash('sha256').update(text).digest('base64')}`;

function documentHTML(lang, project, base, content, notFound = false) {
  const t = messages[lang];
  const route = `${lang === 'fr' ? 'fr/' : ''}${project ? `projects/${project.id}/` : ''}`;
  const title = project ? `${project.name[lang]} — Ismail Erraouidate` : t.title;
  const description = project ? project.summary[lang] : t.description;
  const frenchRoute = `${base}fr/${project ? `projects/${project.id}/` : ''}`;
  const boot = `(()=>{try{document.documentElement.dataset.theme=localStorage.getItem('ismail-theme')==='dark'?'dark':'light';if('${lang}'==='fr'){localStorage.setItem('ismail-language','fr')}else if(localStorage.getItem('ismail-language')==='fr'){location.replace(${JSON.stringify(frenchRoute)}+location.hash)}}catch{}})();`;
  const structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, description: t.description, jobTitle: lang === 'fr' ? 'Élève ingénieur en cybersécurité' : 'Cybersecurity engineering student', email: `mailto:${profile.email}`, sameAs: [profile.github, profile.linkedin], ...(siteURL ? { url: siteURL } : {}) }).replace(/</g, '\\u003c');
  const csp = `default-src 'self'; script-src 'self' '${hash(boot)}' '${hash(structured)}'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'`;
  return `<!doctype html>
<html lang="${lang}" data-theme="light"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(title)}</title><meta name="description" content="${e(description)}">
<meta name="theme-color" content="#fafaf8"><meta name="author" content="Ismail Erraouidate">
${notFound ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}">
<meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_GB'}"><meta property="og:image" content="${e(siteURL ? new URL(`assets/og-${lang}.png`, siteURL).href : `${base}assets/og-${lang}.png`)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(description)}">
${siteURL ? `<link rel="canonical" href="${e(new URL(route, siteURL).href)}"><meta property="og:url" content="${e(new URL(route, siteURL).href)}">${['en', 'fr'].map((l) => `<link rel="alternate" hreflang="${l}" href="${e(new URL(`${l === 'fr' ? 'fr/' : ''}${project ? `projects/${project.id}/` : ''}`, siteURL).href)}">`).join('')}` : ''}
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<script>${boot}</script>
<link rel="preload" href="${base}assets/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/instrument-serif-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css">
<script type="application/ld+json">${structured}</script>
<script type="module" src="${base}assets/app/app.js"></script>
</head><body id="top">${content}</body></html>`;
}

for (const lang of ['en', 'fr']) {
  const homeDir = path.join(dist, lang === 'fr' ? 'fr' : '');
  await mkdir(homeDir, { recursive: true });
  const homeBase = lang === 'fr' ? '../' : './';
  await writeFile(path.join(homeDir, 'index.html'), documentHTML(lang, null, homeBase, renderHome(lang, homeBase)));
  for (const project of projects) {
    const dir = path.join(homeDir, 'projects', project.id);
    await mkdir(dir, { recursive: true });
    const base = lang === 'fr' ? '../../../' : '../../';
    await writeFile(path.join(dir, 'index.html'), documentHTML(lang, project, base, renderProject(project.id, lang, base)));
  }
}
const notFoundBase = siteURL || '/';
await writeFile(path.join(dist, '404.html'), documentHTML('en', null, notFoundBase, render404('en', notFoundBase), true));
await writeFile(path.join(dist, '.nojekyll'), '');
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${siteURL ? `Sitemap: ${new URL('sitemap.xml', siteURL).href}\n` : ''}`);
if (siteURL) {
  const pages = ['','fr/', ...projects.flatMap((p) => [`projects/${p.id}/`, `fr/projects/${p.id}/`])];
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${e(new URL(p, siteURL).href)}</loc></url>`).join('')}</urlset>`);
}
console.log(`Built 12 bilingual pages + 404 → ${dist}`);
