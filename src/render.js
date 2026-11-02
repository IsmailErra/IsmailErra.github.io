import { profile, projects, experience, skills, education, certifications } from './data.js';
import { messages } from './i18n.js';

export const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const e = escapeHTML;
const linebreaks = (s) => e(s).replace(/\n/g, '<br>');
const iconPaths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  moon: '<path d="M20.7 13A8.8 8.8 0 0 1 11 3.3 8.8 8.8 0 1 0 20.7 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M16 8V3H3v13h5"/>',
};
export const icon = (name, className = '') => `<svg class="icon ${e(className)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.arrow}</svg>`;

export function createURLs(lang, base = './') {
  const home = `${base}${lang === 'fr' ? 'fr/' : ''}`;
  return { home, section: (id) => `${home}#${id}`, project: (id) => `${home}projects/${id}/`, asset: (path) => `${base}${path}` };
}

function external(href, label, t, className = 'text-link') {
  return `<a class="${className}" href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(label)}${icon('diagonal')}<span class="sr-only"> (${e(t.openNew)})</span></a>`;
}

function header(lang, base, project) {
  const t = messages[lang], u = createURLs(lang, base);
  const alternate = (l) => `${base}${l === 'fr' ? 'fr/' : ''}${project ? `projects/${project.id}/` : ''}`;
  return `<a class="skip-link" href="#main">${e(t.skip)}</a>
    <header class="site-header"><div class="container header-inner">
      <a class="brand" href="${u.home}" aria-label="${e(`${profile.name} — ${t.home}`)}">Ismail E<span aria-hidden="true">.</span></a>
      <nav id="navigation" class="navigation" aria-label="${e(t.navigation)}">
        <a href="${u.section('work')}">${e(t.work)}</a><a href="${u.section('about')}">${e(t.about)}</a><a href="${u.section('experience')}">${e(t.experience)}</a><a href="${u.section('contact')}">${e(t.contact)}</a>
      </nav>
      <div class="header-controls">
        <div class="language-control" role="group" aria-label="${e(t.language)}">
          ${['en', 'fr'].map((l) => `<a href="${alternate(l)}" lang="${l}" hreflang="${l}" data-language="${l}" aria-label="${e(t[l])}"${lang === l ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('')}
        </div>
        <button class="icon-button theme-toggle" type="button" aria-label="${e(t.toDark)}" aria-pressed="false"><span class="moon-icon">${icon('moon')}</span><span class="sun-icon">${icon('sun')}</span></button>
        <button class="icon-button menu-toggle" type="button" aria-controls="navigation" aria-expanded="false" aria-label="${e(t.menuOpen)}">${icon('menu')}</button>
      </div>
    </div></header>`;
}

function sectionHeading(eyebrow, title, intro = '') {
  return `<div class="section-heading"><p class="eyebrow">${e(eyebrow)}</p><h2>${linebreaks(title)}</h2>${intro ? `<p class="section-intro">${e(intro)}</p>` : ''}</div>`;
}

function abstractVisual(project, lang) {
  const t = messages[lang];
  if (project.id === 'fakhama') return `<div class="text-visual fakhama-visual" aria-hidden="true"><span class="visual-index">MOBILE / APPLICATION</span><span class="fakhama-word">Fakhama<span>.</span></span><p>${e(t.fakhamaVisual)}</p><div class="mini-flow"><span>${e(t.client)}</span><span>↔</span><span>${e(t.api)}</span><span>↔</span><span>${e(t.admin)}</span></div></div>`;
  return `<div class="text-visual tomobiltek-visual" aria-hidden="true"><span class="visual-index">WEB / APPLICATION</span><span class="tomobiltek-word">TOMOBILTEK</span><p>ASP.NET Core MVC<br>Entity Framework Core · PostgreSQL</p></div>`;
}

function projectPreview(project, lang, u, featured = false) {
  const t = messages[lang];
  return `<article class="${featured ? 'featured-project' : 'project'}" data-category="${project.category}" data-project="${project.id}">
    ${featured ? `<div class="featured-copy"><p class="eyebrow">${e(t.featured)}</p><h3><a href="${u.project(project.id)}">${e(project.title[lang])}</a></h3><p class="project-name">${e(project.name[lang])}</p><p class="project-description">${e(project.summary[lang])}</p><p class="technology-line">${project.tech.slice(0, 5).map(e).join(' / ')}</p><a class="text-link" href="${u.project(project.id)}">${e(t.read)}${icon('arrow')}</a></div>` : ''}
    <a class="project-preview ${featured ? 'featured-media' : ''}" href="${u.project(project.id)}" aria-label="${e(`${t.viewProject} — ${project.name[lang]}`)}">
      ${project.image ? `<div class="image-mat"><img src="${u.asset(project.image)}" alt="${e(project.imageAlt[lang])}" width="1000" height="600" loading="lazy" decoding="async"></div><span class="image-caption">${e(project.caption[lang])}</span>` : abstractVisual(project, lang)}
    </a>
    ${featured ? '' : `<div class="project-label"><span class="project-number">${project.number}</span><p>${e(project.kind[lang])}</p></div><h3><a href="${u.project(project.id)}">${e(project.name[lang])}${icon('diagonal')}</a></h3><p class="project-description">${e(project.summary[lang])}</p><p class="technology-line">${project.tech.slice(0, 5).map(e).join(' / ')}</p><a class="project-read" href="${u.project(project.id)}">${e(t.read)}${icon('arrow')}</a>`}
  </article>`;
}

function contact(lang, u) {
  const t = messages[lang];
  return `<section id="contact" class="contact-section"><div class="container contact-grid"><div><p class="eyebrow">${e(t.contactEyebrow)}</p><h2>${linebreaks(t.contactTitle)}</h2></div><div class="contact-copy"><p>${e(t.contactText)}</p><div class="email-line"><a class="email-address" href="mailto:${profile.email}">${profile.email}</a><button class="icon-button copy-email" aria-label="${e(t.copy)}" type="button">${icon('copy')}</button></div><div class="contact-links">${external(profile.github, t.github, t)}${external(profile.linkedin, t.linkedin, t)}<a class="text-link" href="${u.asset(profile.cv[lang])}" download="${profile.cv[lang].split('/').pop()}">${e(t.download)}${icon('download')}</a></div><p class="contact-location">${e(profile.location[lang])}</p></div></div></section>`;
}

function footer(lang, u) {
  const t = messages[lang];
  return `<footer class="site-footer container"><p>© ${new Date().getUTCFullYear()} Ismail Erraouidate<span>${e(t.footer)}</span></p><a href="#top" class="text-link">${e(t.backTop)}${icon('arrow', 'arrow-up')}</a></footer><div id="announcement" class="announcement" role="status" aria-live="polite"></div>`;
}

export function renderHome(lang = 'en', base = './') {
  const t = messages[lang], u = createURLs(lang, base);
  return `${header(lang, base)}<main id="main">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="eyebrow">${e(t.eyebrow)}</p><h1 id="hero-title">Ismail<br><em>Erraouidate.</em></h1><p class="hero-role">${e(t.role)}</p><p class="hero-intro">${e(t.hero)}</p><div class="hero-actions"><a class="button" href="#work">${e(t.explore)}${icon('arrow')}</a><a class="download-link" href="${u.asset(profile.cv[lang])}" download="${profile.cv[lang].split('/').pop()}">${e(t.download)}${icon('download')}<span>${e(t.cvNote)}</span></a><a class="hero-contact" href="#contact">${e(t.contact)}</a></div></div>
      <div class="hero-aside"><div class="portrait-frame"><img src="${u.asset(profile.portrait)}" alt="${e(t.portraitAlt)}" width="600" height="600" fetchpriority="high"><span class="portrait-rule" aria-hidden="true"></span></div><div class="portrait-meta"><p>${e(t.portraitLabel)}</p><span class="availability"><span class="availability-dot" aria-hidden="true"></span>${e(t.availability)}</span></div></div>
      <div class="hero-footnote"><span>${e(t.current)}</span><p>${e(t.currentValue)}</p><span aria-hidden="true">↘</span></div>
    </section>
    <section id="work" class="work-section section container" aria-labelledby="work-title">
      <div class="work-heading"><div class="section-heading"><p class="eyebrow">${e(t.workEyebrow)}</p><h2 id="work-title">${e(t.workTitle)}</h2><p class="section-intro">${e(t.workIntro)}</p></div><div class="project-filters" role="group" aria-label="${e(t.filterLabel)}">${[['all', t.all], ['security', t.security], ['development', t.development]].map(([key, label]) => `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${e(label)}</button>`).join('')}</div></div>
      ${projectPreview(projects[0], lang, u, true)}
      <div class="project-grid">${projects.slice(1).map((p) => projectPreview(p, lang, u)).join('')}</div>
      <div class="work-footer"><p>${e(t.more)}</p>${external(profile.github, t.onGithub, t)}</div>
    </section>
    <section id="about" class="about-section section"><div class="container about-grid"><div class="about-heading"><p class="eyebrow">${e(t.aboutEyebrow)}</p><h2>${linebreaks(t.aboutTitle)}</h2><div class="language-list"><h3>${e(t.languages)}</h3><dl>${t.languageItems.map(([name, level]) => `<div><dt>${e(name)}</dt><dd>${e(level)}</dd></div>`).join('')}</dl></div></div><div class="about-copy"><p class="about-lead">${e(t.aboutP1)}</p><p>${e(t.aboutP2)}</p><p>${e(t.aboutP3)}</p><div class="creative-note"><h3>${e(t.beyond)}</h3><p>${e(t.creative)}</p><ul class="interests">${t.interests.map((s) => `<li>${e(s)}</li>`).join('')}</ul></div></div></div></section>
    <section id="experience" class="experience-section section container">${sectionHeading(t.xpEyebrow, t.xpTitle, t.xpIntro)}<div class="experience-list">${experience.map((job) => `<article class="experience-item"><div class="experience-date">${e(job.date[lang])}</div><div class="experience-body"><p class="experience-org">${e(job.org)}<span>${e(job.place[lang])}</span></p><h3>${e(job.role[lang])}</h3><ul>${job.bullets.map((b) => `<li>${e(b[lang])}</li>`).join('')}</ul>${job.project ? `<a class="text-link" href="${u.project(job.project)}">${e(t.relatedProject)}${icon('arrow')}</a>` : ''}</div></article>`).join('')}</div></section>
    <section id="skills" class="skills-section section"><div class="container">${sectionHeading(t.skillsEyebrow, t.skillsTitle, t.skillsIntro)}<div class="skills-grid">${skills.map((g, i) => `<article class="skill-group"><span class="skill-number">0${i + 1}</span><h3>${e(g.title[lang])}</h3><ul>${g.items.map((item) => `<li>${e(item)}</li>`).join('')}</ul></article>`).join('')}</div><div class="people-note"><h3>${e(t.people)}</h3><p>${e(t.peopleText)}</p></div></div></section>
    <section id="education" class="education-section section container">${sectionHeading(t.educationEyebrow, t.educationTitle)}<div class="education-list">${education.map((item) => `<article class="education-item"><p class="education-school">${e(item.school)}</p><div><h3>${e(item.degree[lang])}</h3><p>${e(item.detail[lang])}</p></div><p class="education-date">${e(item.date[lang])}</p></article>`).join('')}</div></section>
    <section id="certifications" class="credentials-section section container">${sectionHeading(t.credentialsEyebrow, t.credentialsTitle)}<div class="credentials-grid"><div class="certificate-list"><h3 class="small-heading">${e(t.certifications)}</h3>${certifications.map((c) => `<article class="certificate"><div><h4>${e(c.title)}</h4><p>${e(c.issuer)}<span>${e(c.note[lang])}</span></p></div><time>${e(c.date[lang])}</time></article>`).join('')}</div><article class="activity"><p class="eyebrow">${e(t.activityLabel)}</p><h3>${e(t.activityTitle)}</h3><p>${e(t.activityText)}</p><span class="activity-org">EMSI Marrakech</span></article></div></section>
    ${contact(lang, u)}
  </main>${footer(lang, u)}`;
}

function capture(src, alt, caption, u, t, className = '') {
  return `<figure class="capture ${className}"><button class="capture-button" type="button" data-image="${u.asset(src)}" data-alt="${e(alt)}" data-caption="${e(caption)}" aria-label="${e(`${t.viewFull} — ${alt}`)}"><img src="${u.asset(src)}" alt="${e(alt)}" width="1200" height="720" loading="lazy" decoding="async"><span class="capture-expand" aria-hidden="true">${icon('diagonal')}</span></button><figcaption>${e(caption)}</figcaption></figure>`;
}

export function renderProject(id, lang = 'en', base = '../../') {
  const p = projects.find((project) => project.id === id);
  if (!p) return render404(lang, base);
  const t = messages[lang], u = createURLs(lang, base), next = projects[(projects.indexOf(p) + 1) % projects.length];
  return `${header(lang, base, p)}<main id="main" class="case-main"><div class="container"><a class="back-link" href="${u.section('work')}">${icon('back')}${e(t.back)}</a><header class="case-header"><p class="eyebrow">${e(t.caseStudy)} / ${p.number}</p><h1>${e(p.name[lang])}</h1><p class="case-summary">${e(p.summary[lang])}</p><div class="case-context"><span>${e(p.kind[lang])}</span>${p.repo ? external(p.repo, t[p.repoKind], t) : ''}</div></header>
    ${p.image ? capture(p.image, p.imageAlt[lang], p.caption[lang], u, t, 'case-cover') : `<div class="case-abstract">${abstractVisual(p, lang)}</div>`}
    <div class="case-grid"><aside class="case-sidebar"><h2>${e(t.context)}</h2><p>${e(p.context[lang])}</p><h2>${e(t.stack)}</h2><ul>${p.tech.map((item) => `<li>${e(item)}</li>`).join('')}</ul></aside><div class="case-content"><section><h2>${e(t.problem)}</h2><p>${e(p.problem[lang])}</p></section><section><h2>${e(t.implementation)}</h2><ol class="implementation-list">${p.implementation.map((item) => `<li>${e(item[lang])}</li>`).join('')}</ol></section><section><h2>${e(t.outcome)}</h2><p>${e(p.outcome[lang])}</p></section>${p.limits ? `<section class="evidence-note"><h2>${e(t.limits)}</h2><p>${e(p.limits[lang])}</p></section>` : ''}${p.next ? `<section><h2>${e(t.next)}</h2><p>${e(p.next[lang])}</p></section>` : ''}</div></div>
    ${p.gallery.length ? `<section class="case-gallery"><div class="gallery-heading"><h2>${e(t.gallery)}</h2><p>${e(t.imageHint)}</p></div>${p.gallery.map((g) => capture(g.src, g.alt[lang], g.caption[lang], u, t)).join('')}</section>` : ''}
    <a class="next-project" href="${u.project(next.id)}"><span>${e(t.nextProject)}</span><strong>${e(next.name[lang])}</strong>${icon('arrow')}</a></div>${contact(lang, u)}</main>${footer(lang, u)}
    <dialog class="image-dialog" aria-label="${e(t.imageDialog)}"><div class="dialog-toolbar"><p></p><button class="icon-button close-dialog" type="button" aria-label="${e(t.closeImage)}">${icon('close')}</button></div><img alt=""></dialog>`;
}

export function render404(lang = 'en', base = './') {
  const t = messages[lang], u = createURLs(lang, base);
  return `${header(lang, base)}<main id="main" class="container error-page"><p class="eyebrow">404</p><h1>${e(t.notFound)}</h1><p>${e(t.notFoundText)}</p><a class="button" href="${u.home}">${e(t.goHome)}${icon('arrow')}</a></main>${footer(lang, u)}`;
}
