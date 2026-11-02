import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, profile } from '../src/data.js';
import { messages } from '../src/i18n.js';
import { spawn } from 'node:child_process';
import { renderHome, renderProject, escapeHTML } from '../src/render.js';
const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));

test('English and French expose the same translation keys and real projects', () => {
  assert.deepEqual(Object.keys(messages.en).sort(),Object.keys(messages.fr).sort());
  assert.deepEqual(projects.map((p)=>p.id),['pfsense','chainsoc','tridetect','fakhama','tomobiltek']);
  for(const project of projects){
    for(const key of ['title','name','kind','summary','context','problem','outcome']){
      assert.ok(project[key].en.trim());assert.ok(project[key].fr.trim());
    }
  }
});

test('Every project has a complete, separately rendered case study', () => {
  for(const lang of ['en','fr']) for(const project of projects){
    const page=renderProject(project.id,lang);
    assert.ok(page.includes(escapeHTML(project.name[lang])));
    assert.ok(page.includes(escapeHTML(project.outcome[lang])));
    assert.equal((page.match(/<h1[ >]/g)||[]).length,1);
    assert.ok(!page.includes('undefined'));
    if(project.repoKind==='documentation')assert.ok(page.includes(messages[lang].documentation));
  }
});

test('Source HTML supports navigation, real CV download, and no fake form', () => {
  for(const lang of ['en','fr']){
    const html=renderHome(lang);
    for(const section of ['work','about','experience','skills','education','certifications','contact'])assert.ok(html.includes(`id="${section}"`));
    assert.ok(html.includes(`href="mailto:${profile.email}"`));
    const filename = path.basename(profile.cv[lang]);
    assert.ok(html.includes(`download="${filename}"`));
    const downloads = [...html.matchAll(/href="([^"]+)" download="([^"]+)"/g)];
    assert.equal(downloads.length, 2);
    for (const [, href, download] of downloads) {
      assert.equal(href, `./${profile.cv[lang]}`);
      assert.equal(download, filename);
    }
    assert.ok(html.includes(messages[lang].cvNote));
    assert.ok(!html.includes('<form'));
    assert.ok(html.includes('Fakhama'));
  }
});

test('Local assets and all local navigation targets in built pages exist', async () => {
  const routes=['index.html','fr/index.html',...projects.flatMap((p)=>[`projects/${p.id}/index.html`,`fr/projects/${p.id}/index.html`])];
  for(const route of routes){
    const filename=path.join(root,'dist',route);const html=await readFile(filename,'utf8');
    assert.ok(html.includes('Content-Security-Policy'));
    assert.ok(html.includes('og:description'));
    for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(/^(?:https?:|mailto:|tel:|#)/.test(link))continue;
      const target=link.split('#')[0].split('?')[0];
      if(!target)continue;
      const resolved=path.resolve(path.dirname(filename),target);
      const info=await stat(resolved).catch(()=>null);
      assert.ok(info,`${route} links to missing ${link}`);
      if(info.isDirectory())assert.ok((await stat(path.join(resolved,'index.html'))).isFile());
    }
  }
  for (const lang of ['en', 'fr']) {
    const cv=await readFile(path.join(root,'dist',profile.cv[lang]));assert.equal(cv.subarray(0,5).toString(),'%PDF-');
    const original=await readFile(path.join(root,'public',profile.cv[lang]));assert.deepEqual(cv,original);
  }
  assert.notDeepEqual(await readFile(path.join(root,'dist',profile.cv.en)), await readFile(path.join(root,'dist',profile.cv.fr)));
});

test('The production site works beneath a GitHub Pages repository subpath', async () => {
  const child=spawn(process.execPath,['scripts/server.mjs','--preview'],{cwd:root,env:{...process.env,PORT:'0',PREVIEW_BASE:'/portfolio/'},stdio:['ignore','pipe','pipe']});
  try {
    const url=await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(new Error('Preview server did not start')),8000);
      child.stdout.on('data',(data)=>{const found=data.toString().match(/Local: (http:\/\/[^\s]+)/);if(found){clearTimeout(timeout);resolve(found[1]);}});
      child.once('error',(error)=>{clearTimeout(timeout);reject(error);});
    });
    for(const route of ['','fr/','projects/pfsense/','fr/projects/fakhama/']){
      const pageURL=new URL(route,url);
      const response=await fetch(pageURL);assert.equal(response.status,200);
      const html=await response.text();
      const stylesheet=html.match(/rel="stylesheet" href="([^"]+)"/)[1];
      const module=html.match(/type="module" src="([^"]+)"/)[1];
      const cv=html.match(/href="([^"]+)" download=/)[1];
      const lang = route.startsWith('fr/') ? 'fr' : 'en';
      assert.equal(new URL(cv,pageURL).pathname, `/portfolio/${profile.cv[lang]}`);
      for(const asset of [stylesheet,module,cv]){
        const assetURL=new URL(asset,pageURL);assert.ok(assetURL.pathname.startsWith('/portfolio/'));
        assert.equal((await fetch(assetURL)).status,200);
      }
      assert.deepEqual(Buffer.from(await (await fetch(new URL(cv,pageURL))).arrayBuffer()), await readFile(path.join(root,'public',profile.cv[lang])));
    }
  } finally { child.kill(); }
});
