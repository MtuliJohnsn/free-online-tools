import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const source=readFileSync('src/generated/routeMeta.ts','utf8');
const routes=JSON.parse(source.slice(source.indexOf('= {')+2).trim().replace(/;$/,''));
const origin='https://habari.uk';
const urls=xml=>[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort();
const expected=Object.keys(routes).map(p=>origin+p).sort();
for(const file of ['public/sitemap.xml','dist/sitemap.xml']) assert.deepEqual(urls(readFileSync(file,'utf8')),expected,file);
const tools=readFileSync('src/data/tools.ts','utf8');
for(const [,slug] of tools.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"]/g)) assert.ok(routes['/tools/'+slug], 'Missing tool '+slug);
for(const path of ['/tools/pdf-to-image-converter','/tools/word-to-pdf-converter','/tools/photo-collage-maker','/tools/gpa-calculator','/tools/english-vocabulary-quiz','/tools/sudoku','/tools/memory-game','/tools/online-notepad','/tools/calendar-generator','/tools/signature-maker','/tools/mortgage-calculator','/tools/savings-goal-calculator','/tools/debt-payoff-calculator','/tools/fuel-cost-calculator','/tools/car-payment-calculator','/tools/wholesale-deal-calculator','/tools/house-flip-profit-calculator','/tools/rental-cash-flow-calculator','/tools/renovation-budget-planner','/tools/resume-builder','/tools/habit-tracker','/tools/grocery-list','/tools/bill-splitter','/tools/math-practice','/tools/focus-timer','/tools/flashcard-study','/tools/typing-speed-test','/tools/daily-task-planner','/free-movies','/tools/random-number-generator','/tools/regex-tester','/tools/veed','/tools/humata-ai']) assert.ok(routes[path],path);
const guideSource=readFileSync('src/data/toolGuideDetails.ts','utf8');
const guideSlugs=[...guideSource.matchAll(/^\s{2}['"]([a-z0-9-]+)['"]:\s*\{/gm)].map(m=>m[1]);
assert.ok(guideSlugs.length>0,'No guide entries found');
const titles=new Set(), descriptions=new Set();
const publisher=readFileSync('dist/ads.txt','utf8').match(/^google\.com,\s*(pub-\d+),\s*DIRECT,\s*f08c47fec0942fa0\s*$/m)?.[1];
assert.ok(publisher,'Missing Google ads.txt declaration');
assert.match(readFileSync('src/lib/ads.ts','utf8'),new RegExp('ca-'+publisher));
for(const [path,data] of Object.entries(routes)){
 const html=readFileSync(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
 const canonical=[...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/gi)];
 assert.equal(canonical.length,1,path);
 assert.equal(canonical[0][1],origin+path,path);
 assert.ok(data.description.trim().length>40,path);
 assert.ok(!descriptions.has(data.description),'Duplicate description: '+path); descriptions.add(data.description);
 assert.match(html,new RegExp('name="google-adsense-account" content="ca-'+publisher+'"'),path+' publisher verification');
 const root = html.slice(html.indexOf('<div id="root">'));
 assert.match(root, /<main\b[^>]*id="main"/,path);
 assert.equal((root.match(/<h1\b/g)||[]).length,1,path+' must contain exactly one H1');
 assert.equal((root.match(/<main\b/g)||[]).length,1,path+' must contain exactly one main landmark');
 assert.ok(!root.includes('Loading HABARI page'),path+' rendered a loading fallback');
 assert.ok(!root.includes('This guide could not be found'),path);
 assert.ok(!root.includes('This page could not be displayed'),path);
 assert.ok(!root.includes('data-testid="generated-password"'), 'Never publish a generated password in static HTML');

 assert.ok(!titles.has(data.title),'Duplicate title '+data.title); titles.add(data.title);
 assert.ok(html.includes('<meta name="robots" content="index, follow" />'),path);
 if (guideSlugs.includes(path.slice(7)) && path.startsWith('/tools/') && data.title.includes('Free Online Tool')) {
  assert.match(html, /<div id="root">[\s\S]*<h1\b/, path);
  assert.ok(html.includes('>Practical example</h3>'),path);
  assert.ok(html.includes('>Frequently asked questions</h3>'),path);
 }
 assert.ok(existsSync('dist/share/'+(path==='/'?'home':path.slice(1).replaceAll('/','--'))+'.png'),path);
}
const reviewedGuideSource=readFileSync('src/data/reviewedAIWorkflows.ts','utf8');
const reviewedGuideSlugs=[...reviewedGuideSource.matchAll(/^  ['"]?([a-z0-9-]+)['"]?: \{$/gm)].map(match=>match[1]);
assert.equal(reviewedGuideSlugs.length,32,'Expected thirty-two documentation-reviewed AI guides');
const directoryHtml=readFileSync('dist/ai-tools.html','utf8');
assert.match(directoryHtml,/Guides with reviewed documentation and exercises \(<!-- -->32<!-- -->\)/);
assert.equal((directoryHtml.match(/Official sources and practice exercise/g)||[]).length,32,'Reviewed guide directory labels');
for(const slug of reviewedGuideSlugs){
 const path='/tools/'+slug;
 assert.ok(routes[path],path);
 const html=readFileSync('dist'+path+'.html','utf8');
 assert.match(html,/Official documentation<\/h3>/,path);
 assert.match(html,/Documentation checked (?:<!-- -->)?December (?:16|17), 2026/,path);
 assert.match(html,/Try a HABARI evaluation exercise/,path);
 assert.match(html,/0<!-- --> of <!-- -->[34]<!-- --> checks met/,path);
 assert.match(html,/Copy exercise/,path);
}
assert.match(readFileSync('dist/tools/qr-code-generator.html','utf8'),/company or personal name/i);
assert.match(readFileSync('dist/robots.txt','utf8'),/Sitemap: https:\/\/habari\.uk\/sitemap\.xml/);
// Check literal internal navigation targets in source and generated fallback HTML.
function walk(dir) {
 return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(dir+'/'+entry.name):[dir+'/'+entry.name]);
}
function checkTarget(target,file) {
 const path=target.split(/[?#]/)[0].replace(/\/$/,'')||'/';
 if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) return;
 if (/^\/(?:assets|share|images|icons)(?:\/|$)/.test(path)) return;
 assert.ok(Object.hasOwn(routes,path)||existsSync('public'+path),'Unknown internal route '+target+' in '+file);
}
for(const file of walk('src').filter(f=>/\.tsx?$/.test(f))){
 const content=readFileSync(file,'utf8');
 for(const [,target] of content.matchAll(/\b(?:to|href)\s*=\s*["'](\/(?!\/)[^"'\s]+)["']/g)) checkTarget(target,file);
}
for(const path of Object.keys(routes)){
 const file=path==='/'?'dist/index.html':'dist'+path+'.html';
 const content=readFileSync(file,'utf8');
 for(const [,target] of content.matchAll(/<a\b[^>]*\bhref=["'](\/(?!\/)[^"'\s]+)["']/gi)) checkTarget(target,file);
}
assert.match(readFileSync('dist/404.html','utf8'), /name="robots" content="noindex, follow"/);
assert.match(readFileSync('dist/contact.html','utf8'), /mailto:support@habari.uk/);
assert.match(readFileSync('dist/tools/seller-profit-calculator.html','utf8'), /22\.26/);
for(const folder of ['cmaps','standard_fonts','wasm','iccs']) assert.ok(existsSync('dist/pdfjs/'+folder),'Missing locally hosted PDF resource '+folder);
console.log('SEO checks passed for '+expected.length+' routes');
