import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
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
assert.equal(reviewedGuideSlugs.length,100,'Expected one hundred source-reviewed AI guide workflows');
const worksheetSlugs=['languagetool','descript','bolt-new','quillbot','cursor','replit','microsoft-copilot','adcreative-ai','ollama','udio','elevenlabs','claude','deepl-write','perplexity','capcut','runway','grammarly','n8n','notebooklm','chatgpt','google-gemini','github-copilot','canva','julius-ai','adobe-firefly','word-counter','loan-calculator','world-time-converter','live-digital-clock'];
for (const slug of worksheetSlugs) {
 const html=readFileSync('dist/tools/'+slug+'.html','utf8');
 assert.match(html,new RegExp('data-editorial-worksheet="'+slug+'"'),slug+' original worksheet');
 assert.match(html,/Worked practice example/,slug);
 assert.ok((html.match(/<strong>Expected:<\/strong>/g)||[]).length>=3,slug+' needs reproducible expected results');
 assert.ok((html.match(/<strong>How to check:<\/strong>/g)||[]).length>=3,slug+' needs troubleshooting checks');
}
let sharedWorkflowCount=0,sharedStrengthCount=0;
const directoryHtml=readFileSync('dist/ai-tools.html','utf8');
assert.match(directoryHtml,/Guides with reviewed sources and exercises \(<!-- -->100<!-- -->\)/);
assert.equal((directoryHtml.match(/Provider sources and practice exercise/g)||[]).length,99,'Provider source guide directory labels');
assert.equal((directoryHtml.match(/Archived guide and migration exercise/g)||[]).length,1,'Archived migration guide directory label');
for(const slug of reviewedGuideSlugs){
 const path='/tools/'+slug;
 assert.ok(routes[path],path);
 const html=readFileSync('dist'+path+'.html','utf8');
 assert.ok(html.indexOf('data-editorial-reviewed="'+slug+'"')>0,slug+' provider-specific reviewed workflow');
 assert.ok(html.indexOf('data-editorial-reviewed="'+slug+'"')<html.indexOf('aria-label="Related guides and free tools"'),slug+' editorial guidance before directory links');
 for (const kind of ['workflow','strengths']) {
  if(html.includes('data-shared-editorial-advice="'+kind+'"')) {
   assert.ok(html.indexOf('data-shared-editorial-advice="'+kind+'"')>html.indexOf('data-editorial-reviewed="'+slug+'"'),slug+' shared advice is secondary');
   if(kind==='workflow')sharedWorkflowCount++; else sharedStrengthCount++;
  }
 }
 assert.match(html,slug==='playht'?/Third-party availability report<\/h3>/:/Official documentation and provider sources<\/h3>/,path);
 assert.match(html,/(?:Provider sources|Third-party source) checked (?:<!-- -->)?December (?:16|17|18), 2026/,path);
 assert.match(html,/HABARI Editorial Team/,path);
 if(slug==='playht'){
  assert.match(html,/Current access is unverified/);
  assert.doesNotMatch(html,/>Visit PlayHT /);
 }
 assert.match(html,/Try a HABARI evaluation exercise/,path);
 assert.match(html,/0<!-- --> of <!-- -->[34]<!-- --> checks met/,path);
 assert.match(html,/Copy exercise/,path);
}
assert.ok(sharedWorkflowCount>0 && sharedStrengthCount>0,'Repeated generic advice should be identified rather than presented as unique evidence');
console.log('Editorial-first review of 100 AI profiles: '+sharedWorkflowCount+' shared-workflow sections; '+sharedStrengthCount+' shared-capabilities sections; '+worksheetSlugs.length+' new worked worksheets');
assert.match(readFileSync('dist/tools/qr-code-generator.html','utf8'),/company or personal name/i);
const liveClockHtml=readFileSync('dist/tools/live-digital-clock.html','utf8');
assert.match(liveClockHtml,/Live Digital &amp; Analog World Clock/);
assert.match(liveClockHtml,/Dar es Salaam/);
assert.match(liveClockHtml,/Kathmandu/);
assert.match(liveClockHtml,/daylight/i);
assert.ok(liveClockHtml.includes('href="/tools/world-time-converter"'),'Live clock should link to the date-specific converter');
assert.equal(Object.keys(routes).filter(path=>path==='/tools/live-digital-clock').length,1,'Preserve the live clock canonical URL');

assert.match(readFileSync('dist/robots.txt','utf8'),/Sitemap: https:\/\/habari\.uk\/sitemap\.xml/);
// Learning guides have actual, independently written paragraphs, source links, valid tool
// targets and a lightweight index matching the manuscript. Word count is an editorial
// target for this collection, NOT an AdSense or Search requirement.
const learningSource=readFileSync('src/data/learningGuides.ts','utf8');
const learningGuides=JSON.parse(learningSource.slice(learningSource.indexOf('= [')+2).trim().replace(/;$/,''));
const learningIndexSource=readFileSync('src/data/learningGuideIndex.ts','utf8');
const learningGuideIndex=JSON.parse(learningIndexSource.slice(learningIndexSource.indexOf('= [')+2).trim().replace(/ as const;$/,''));
assert.deepEqual(learningGuideIndex,learningGuides.map(({slug,category,title,description,tools})=>({slug,category,title,description,tools})));
assert.ok(routes['/guides']);
const guideHub=readFileSync('dist/guides.html','utf8');
assert.match(guideHub,/id="guide-search"/);
assert.match(guideHub,/aria-label="Filter learning guides by category"/);
assert.equal((guideHub.match(/data-guide-card="/g)||[]).length,30,'All 30 articles must remain visible in prerender without JS');
assert.equal((guideHub.match(/data-testid="guide-results"/g)||[]).length,1,'Single searchable collection');
const practiceSlugs=['qr-codes-that-scan','json-validation-with-real-examples','convert-csv-to-json-without-changing-identifiers','presentation-word-and-time-budget','compare-sale-prices-with-shipping-and-fees','compare-fixed-rate-loan-terms','calculate-net-shift-hours-across-midnight','remove-sensitive-details-before-ai-requests','estimate-ai-api-costs-with-your-own-rates','compress-image-without-losing-readability'];
for(const slug of practiceSlugs){
 const html=readFileSync('dist/guides/'+slug+'.html','utf8');
 assert.match(html,new RegExp('data-guide-practice="'+slug+'"'));
 assert.match(html,/Expected result/);
 assert.match(html,/Download worksheet/);
 assert.match(html,/Actual tool result/);
}
console.log('Searchable guide library: 30 prerendered articles, 10 practice labs with downloadable worksheets');

const editorialSlugs=new Set();
for(const guide of learningGuides){
 const path='/guides/'+guide.slug;
 assert.ok(!editorialSlugs.has(guide.slug),'Duplicate learning guide slug '+guide.slug);
 editorialSlugs.add(guide.slug);
 assert.ok(guide.category.trim()&&guide.description.trim(),path+' missing category or description');
 assert.ok(guide.sections.length>=5,path+' requires comprehensive sections');
 const words=[guide.intro,...guide.sections.flatMap(section=>[section.heading,...section.paragraphs])].join(' ').trim().split(/\s+/).length;
 assert.ok(words>=1200,path+' must reach the approved editorial target; do not add filler');
 assert.ok(guide.sources.length>0&&guide.sources.every(([label,url])=>label.trim()&&url.startsWith('https://')),path+' needs sources');
 assert.ok(guide.tools.length>0&&guide.tools.every(([slug])=>routes['/tools/'+slug]),path+' missing tool');
 assert.ok(guideHub.includes('href="'+path+'"'),path+' missing hub link');
 const html=readFileSync('dist'+path+'.html','utf8');
 assert.ok(html.includes('Sources and further reading'),path+' missing rendered sources');
 for(const [slug] of guide.tools)assert.ok(readFileSync('dist/tools/'+slug+'.html','utf8').includes('href="'+path+'"'),path+' missing crosslink from '+slug);
}
assert.equal(Object.keys(routes).filter(path=>path.startsWith('/guides/')).length,learningGuides.length,'Only complete guides may be public');
for(const guide of learningGuides) assert.match(readFileSync('dist/guides/'+guide.slug+'.html','utf8'),/HABARI Editorial Team/,guide.slug);
console.log('Editorial guide content checks passed for '+learningGuides.length+' articles');

// Editorial triage is deliberately non-destructive. This is an approximate visible
// main-content count, not a measure of original words and not a Google requirement.
// Human review is still needed for every candidate, including guides over 600 words.
function approximateWords(html){
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]??'';
 return main.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi,' ')
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ')
  .replace(/<[^>]*>/g,' ').replace(/&(?:#\d+|#x[\da-f]+|\w+);/gi,' ')
  .trim().split(/\s+/).filter(Boolean).length;
}
const utilityCatalog=new Set([...tools.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"],[\s\S]*?\bcategory:\s*['"]([a-z]+)['"]/g)].filter(match=>match[2]!=='ai').map(match=>'/tools/'+match[1]));
const editorialTriage=Object.keys(routes).filter(path=>path.startsWith('/tools/')&&!utilityCatalog.has(path)).map(path=>({
 path,
 words:approximateWords(readFileSync('dist'+path+'.html','utf8')),
 documented:reviewedGuideSlugs.includes(path.slice(7))
}));
console.log('Editorial triage (AI guides, approximate visible words; not an automatic deletion list):');
for(const row of editorialTriage)if(row.words<600||!row.documented)console.log(row.path+' | '+row.words+' approximate words | '+(row.documented?'documentation reviewed':'needs documentation review'));
console.log('AI guide candidates under 600 approximate words: '+editorialTriage.filter(row=>row.words<600).length+' of '+editorialTriage.length);
assert.equal(editorialTriage.length,100,'Preserve all AI guide routes');
assert.equal(editorialTriage.filter(row=>row.words<600).length,0,'Internal editorial triage target, not an AdSense word-count requirement');
// Produce evidence for manual editorial review and Search Console sampling.
// All rows describe our built HTML, NOT Google's indexing decisions.
const readinessInventory=Object.keys(routes).map(path=>{
 const html=readFileSync(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
 const reviewed=html.match(/<section\b[^>]*data-editorial-reviewed="[^"]+"[^>]*>([\s\S]*?)<\/section>/i)?.[1];
 const worksheet=html.match(/<section\b[^>]*data-editorial-worksheet="[^"]+"[^>]*>([\s\S]*?)<\/section>/i)?.[1];
 const guide=learningGuides.find(item=>path==='/guides/'+item.slug);
 return {path,canonical:origin+path,robots:'index, follow',approximateMainWords:approximateWords(html),
  type:guide?'article':reviewed?'ai-guide':utilityCatalog.has(path)?'utility':'other',
  ...(guide?{manuscriptWords:[guide.intro,...guide.sections.flatMap(section=>[section.heading,...section.paragraphs])].join(' ').trim().split(/\s+/).length,sources:guide.sources.length}:{}),
  ...(reviewed?{reviewedSectionWords:approximateWords('<main>'+reviewed+'</main>'),hasWorksheet:Boolean(worksheet),worksheetWords:worksheet?approximateWords('<main>'+worksheet+'</main>'):0}:{})};
});
const priority=readinessInventory.filter(row=>row.type==='ai-guide'&&!row.hasWorksheet).sort((a,b)=>a.reviewedSectionWords-b.reviewedSectionWords).slice(0,15).map(row=>row.path);
mkdirSync('artifacts/editorial',{recursive:true});
writeFileSync('artifacts/editorial/content-indexing-inventory.json',JSON.stringify({
 scope:'Built HTML, canonical and robots checks; approximate markup-derived word counts are internal review aids, not Google requirements, originality measures or indexed-page status.',
 routes:readinessInventory,priorityForManualReview:priority,searchConsoleSample:['/','/guides','/guides/qr-codes-that-scan','/guides/evaluate-ai-answers-against-source-material','/tools/languagetool','/tools/loan-calculator','/free-movies','/privacy','/terms']
},null,2)+'\n');
console.log('Wrote 224-route content/indexing inventory with priority for manual review; not an index-status report');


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
const movieHtml=readFileSync('dist/free-movies.html','utf8');
assert.equal((movieHtml.match(/data-movie-service="/g)||[]).length,10,'Keep all ten movie services');
assert.equal((movieHtml.match(/data-movie-provider="/g)||[]).length,10,'Every service has an official gateway');
assert.equal((movieHtml.match(/data-movie-source="/g)||[]).length,10,'Every service has provider information');
assert.match(movieHtml,/https:\/\/archive\.org\/details\/prelinger/,'Narrow archive gateway to curated Prelinger films');
assert.doesNotMatch(movieHtml,/https:\/\/archive\.org\/details\/feature_films/,'Do not send users to a mixed-rights collection');
assert.match(movieHtml,/https:\/\/help\.archive\.org\/help\/rights\//);
assert.match(movieHtml,/Before watching/);
assert.match(movieHtml,/not a title-by-title rights audit or a playback test/);
assert.doesNotMatch(movieHtml,/<(?:iframe|video)\b|class="adsbygoogle/,'Movie guide is a directory, not a player or manual ad surface');
assert.match(readFileSync('src/lib/ads.ts','utf8'),/export const ADSENSE_ENABLED = false;/,'Do not activate advertising during readiness work');

assert.match(readFileSync('dist/tools/seller-profit-calculator.html','utf8'), /22\.26/);
for(const folder of ['cmaps','standard_fonts','wasm','iccs']) assert.ok(existsSync('dist/pdfjs/'+folder),'Missing locally hosted PDF resource '+folder);

// Check every rendered same-site anchor and the complete route graph, including actual
// URI fragments and task-collection query parameters. External providers are not crawled.
const workflowSource=readFileSync('src/data/toolWorkflows.ts','utf8');
const workflows=JSON.parse(workflowSource.slice(workflowSource.indexOf('= [')+2,workflowSource.indexOf(';\nconst bySlug')));
const workflowIds=new Set(workflows.map(group=>group.id));
const utilitySlugs=workflows.flatMap(group=>group.slugs);
const catalogUtilities=[...tools.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"],[\s\S]*?\bcategory:\s*['"]([a-z]+)['"]/g)].filter(match=>match[2]!=='ai').map(match=>match[1]);
assert.deepEqual([...utilitySlugs].sort(),[...catalogUtilities].sort(),'Every free utility must appear in exactly one collection');
assert.equal(new Set(utilitySlugs).size,82);
const gameSource=readFileSync('src/data/gameGuides.ts','utf8');
const gameGuides=JSON.parse(gameSource.slice(gameSource.indexOf('= [')+2,gameSource.indexOf(' as const;')));
const existingGames=workflows.find(group=>group.id==='games').slugs.filter(slug=>!['random-number-generator','choice-wheel'].includes(slug));
assert.equal(existingGames.length,10);
assert.deepEqual(gameGuides.map(game=>game.slug).sort(),[...existingGames].sort(),'The hub must include each existing playable game and no random-pick utilities');
const gamesHub=readFileSync('dist/games.html','utf8');
assert.equal((gamesHub.match(/data-game-card="/g)||[]).length,10);
assert.match(gamesHub,/<h1[^>]*>Free Online Games<\/h1>/);
assert.match(guideHub,/id="game-guides"/);
for(const game of gameGuides){
 const path='/tools/'+game.slug, section='game-guide-'+game.slug;
 assert.ok(game.strategy.trim()&&game.exercise.trim()&&game.check.trim(),game.slug+' needs real practice content');
 assert.ok(gamesHub.includes('href="'+path+'"'),game.slug+' missing play link');
 assert.ok(gamesHub.includes('href="/guides#'+section+'"'),game.slug+' missing strategy link');
 assert.ok(guideHub.includes('id="'+section+'"'),game.slug+' missing worked exercise');
 assert.ok(guideHub.includes('href="'+path+'#tool-guide-title"'),game.slug+' missing detailed instructions link');
 const html=readFileSync('dist'+path+'.html','utf8');
 assert.ok(html.includes('href="/guides#'+section+'"'),game.slug+' missing guide backlink');
 assert.ok(html.includes('href="/games"'),game.slug+' missing Games backlink');
}
assert.ok(gamesHub.includes('href="/tools?workflow=games"'),'Keep the original collection available');
console.log('Games hub and practical game guides passed: ten games, ten strategy exercises and reciprocal links');

for(const group of workflows){assert.ok(utilitySlugs.includes(group.bridge),group.id+' bridge');assert.ok(group.slugs.length>=3,group.id);}
const pages=new Map(Object.keys(routes).map(path=>[path,readFileSync(path==='/'?'dist/index.html':'dist'+path+'.html','utf8')]));
const homeHtml=pages.get('/');
assert.ok(homeHtml.indexOf('id="featured-guide-heading"')<homeHtml.indexOf('id="featured-tools-heading"'),'Lead with a tutorial');
assert.ok(homeHtml.indexOf('id="home-guides-heading"')<homeHtml.indexOf('id="tools-heading"'),'Long-form guides before utility directory');
const homeHeader=homeHtml.match(/<header\b[^>]*class="habari-global-header[\s\S]*?<\/header>/)?.[0]??'';
assert.ok(homeHeader.includes('href="/guides"') && homeHeader.indexOf('href="/guides"')<homeHeader.indexOf('href="/tools"'),'Guides precede Tools in main navigation');
assert.ok(!homeHeader.includes('href="/free-movies"'),'Movie guide belongs in secondary navigation');
assert.ok(homeHtml.match(/<footer\b[\s\S]*?href="\/free-movies"/),'Movie guide preserved in footer');
assert.equal(Object.keys(routes).length,224,'Do not remove existing pages');
assert.match(homeHtml,/id="home-tool-search"/);
assert.match(homeHtml,/data-habari-color="default"/);
assert.equal((homeHtml.match(/data-testid="color-cycle"/g)||[]).length,1,'Homepage has one color-cycle control');
for(const href of ['/tools','/games','/guides','/guides/qr-codes-that-scan','/free-movies','/ai-tools','/tools/math-practice','/tools/live-digital-clock','/tools/flashcard-study','/privacy','/terms']){
 assert.ok(homeHtml.includes('href="'+href+'"'),'Homepage prerender must link '+href);
}
assert.ok(!homeHtml.includes('id="home-recent-heading"'),'Recent browser history must not appear in public prerender');
console.log('Homepage search, default palette, featured tools, original guide links, games/movies/legal navigation and private recent history verified');

const edges=new Map(Object.keys(routes).map(path=>[path,new Set()]));
let links=0;
for(const [path,html] of pages){
 for(const [,value] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)){
  const href=value.replaceAll('&amp;','&').replaceAll('&#x27;',"'");
  let url;try{url=new URL(href,origin+path);}catch{throw Error('Invalid anchor '+href+' from '+path);}
  if(url.origin!==origin)continue;
  const target=url.pathname.replace(/\/$/,'')||'/';
  if(!pages.has(target)){assert.ok(existsSync('dist'+target),'Unknown link '+href+' on '+path);continue;}
  if(url.searchParams.has('workflow'))assert.ok(workflowIds.has(url.searchParams.get('workflow')),'Unknown task collection: '+href);
  if(url.hash&&url.hash!=='#'){const id=decodeURIComponent(url.hash.slice(1));assert.ok(pages.get(target).includes('id="'+id+'"'),'Missing anchor '+href+' on '+path);}
  edges.get(path).add(target);links++;
 }
 if(utilitySlugs.includes(path.slice(7)))assert.match(html,/aria-label="Continue this workflow"/,path);
 else if(path.startsWith('/tools/'))assert.match(html,/aria-label="Related guides and free tools"/,path);
}
const seen=new Set(['/']),queue=['/'];while(queue.length){for(const target of edges.get(queue.shift()))if(!seen.has(target)){seen.add(target);queue.push(target);}}
assert.deepEqual([...seen].sort(),[...pages.keys()].sort(),'Every indexable route must be reachable from the homepage');
for(const slug of utilitySlugs){const path='/tools/'+slug;assert.ok([...edges.entries()].some(([from,to])=>from!==path&&from.startsWith('/tools/')&&to.has(path)),path+' lacks incoming tool-to-tool links');}
// Budget the actual bootstrap static JS graph. Utility and guide chunks must not
// ship in the common entry; build-time preloads are route-specific.
const manifest=JSON.parse(readFileSync('dist/.vite/manifest.json','utf8'));
const entry=Object.keys(manifest).find(key=>manifest[key].isEntry), visited=new Set(),staticJs=new Set();
function traverse(key){if(visited.has(key))return;visited.add(key);const chunk=manifest[key];assert.ok(chunk,key);if(chunk.file.endsWith('.js'))staticJs.add(chunk.file);for(const dependency of chunk.imports??[])traverse(dependency);}
traverse(entry);
const bootstrapBytes=[...staticJs].reduce((sum,file)=>sum+gzipSync(readFileSync('dist/'+file)).length,0);
assert.ok(bootstrapBytes<85000,'Bootstrap budget exceeded: '+bootstrapBytes);
for(const [path,html] of pages){assert.match(html,/rel="modulepreload"[^>]*href="\/assets\//,path+' needs route preloading');}
console.log('Internal link graph passed: '+links+' links across '+seen.size+' reachable routes; '+utilitySlugs.length+' utilities in '+workflows.length+' collections.');
console.log('Common bootstrap JavaScript: '+bootstrapBytes+' gzip bytes.');
console.log('SEO checks passed for '+expected.length+' routes');
