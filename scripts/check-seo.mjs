import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const source=readFileSync('src/generated/routeMeta.ts','utf8');
const routes=JSON.parse(source.slice(source.indexOf('= {')+2).trim().replace(/;$/,''));
const origin='https://habari.uk';
const urls=xml=>[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort();
const expected=Object.keys(routes).map(p=>origin+p).sort();
for(const file of ['public/sitemap.xml','dist/sitemap.xml']) assert.deepEqual(urls(readFileSync(file,'utf8')),expected,file);
const tools=readFileSync('src/data/tools.ts','utf8');
for(const [,slug] of tools.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"]/g)) assert.ok(routes['/tools/'+slug], 'Missing tool '+slug);
for(const path of ['/free-movies','/tools/random-number-generator','/tools/regex-tester','/tools/veed','/tools/humata-ai']) assert.ok(routes[path],path);
const guideSource=readFileSync('src/data/toolGuideDetails.ts','utf8');
const guideSlugs=[...guideSource.matchAll(/^\s{2}['"]([a-z0-9-]+)['"]:\s*\{/gm)].map(m=>m[1]);
assert.ok(guideSlugs.length>0,'No guide entries found');
const titles=new Set();
for(const [path,data] of Object.entries(routes)){
 const html=readFileSync(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
 const canonical=[...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/gi)];
 assert.equal(canonical.length,1,path);
 assert.equal(canonical[0][1],origin+path,path);
 assert.ok(data.description.trim().length>40,path);
 assert.ok(!titles.has(data.title),'Duplicate title '+data.title); titles.add(data.title);
 assert.ok(html.includes('<meta name="robots" content="index, follow" />'),path);
 if (guideSlugs.includes(path.slice(7)) && path.startsWith('/tools/')) {
  assert.match(html, /<noscript><main><h1>/, path);
  assert.ok(html.includes('<h2>Practical example</h2>'),path);
  assert.ok(html.includes('<h2>Frequently asked questions</h2>'),path);
 }
 assert.ok(existsSync('dist/share/'+(path==='/'?'home':path.slice(1).replaceAll('/','--'))+'.png'),path);
}
assert.match(readFileSync('dist/robots.txt','utf8'),/Sitemap: https:\/\/habari\.uk\/sitemap\.xml/);
console.log('SEO checks passed for '+expected.length+' routes');
