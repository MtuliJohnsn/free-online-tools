// Deterministic URL validation is part of every build. Network status is an
// advisory CI report: providers may block automation, require authentication,
// redirect documentation or temporarily rate-limit independent requests.
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const articleSource=readFileSync('src/data/learningGuides.ts','utf8');
const articles=JSON.parse(articleSource.slice(articleSource.indexOf('= [')+2).trim().replace(/;$/,''));
const aiSource=readFileSync('src/data/reviewedAIWorkflows.ts','utf8');
const links=new Map();
function add(value,context){
  assert.equal(typeof value,'string',context);
  const url=new URL(value);
  assert.equal(url.protocol,'https:',context+' requires HTTPS');
  assert.ok(!url.username&&!url.password&&url.hostname.includes('.'),context+' invalid reference');
  url.hash='';
  const key=url.href;
  if(!links.has(key)) links.set(key,new Set());
  links.get(key).add(context);
}
for(const article of articles){
  assert.ok(article.sources.length,article.slug+' needs sources');
  for(const [label,url] of article.sources){assert.ok(label.trim());add(url,'guide:'+article.slug);}
}
for(const match of aiSource.matchAll(/^  (?:['"]([^'"]+)['"]|([\w-]+)): \{\s*([\s\S]*?)(?=^  \},?\s*$)/gm)){
  const slug=match[1]??match[2];
  const urls=[...match[3].matchAll(/(?:\burl|"url")\s*:\s*(['"])([^'"]+)\1/g)];
  assert.ok(urls.length,slug+' source URLs missing');
  for(const [, ,url] of urls)add(url,'ai:'+slug);
}
const aiProfiles=new Set([...links.values()].flatMap(set=>[...set].filter(x=>x.startsWith('ai:'))));
assert.equal(aiProfiles.size,100,'Every AI guide must have source references');
assert.equal(articles.length,30,'Preserve all long-form articles');
console.log('Reference syntax and provenance verified: '+links.size+' unique HTTPS sources across 30 articles and 100 AI profiles');
if(!process.argv.includes('--network')) process.exit(0);
const entries=[...links];const results=new Array(entries.length);let cursor=0;
async function inspect(url){
  const request=method=>fetch(url,{method,redirect:'manual',signal:AbortSignal.timeout(6000),headers:{'User-Agent':'HABARI-Reference-Check/1.0'}});
  try{
    let response=await request('HEAD');
    if([403,405,501].includes(response.status)){await response.body?.cancel();response=await request('GET');}
    const status=response.status;
    await response.body?.cancel();
    return {status,classification:status>=200&&status<300?'reachable':status>=300&&status<400?'redirect-review':[404,410].includes(status)?'possible-missing-review':'unconfirmed-review'};
  }catch(error){return {status:null,classification:'unconfirmed-review',detail:error instanceof Error?error.name:'Network error'};}
}
await Promise.all(Array.from({length:12},async()=>{let i;while((i=cursor++)<entries.length){const [url,contexts]=entries[i];results[i]={url,contexts:[...contexts],...await inspect(url)};}}));
const summary=Object.fromEntries(['reachable','redirect-review','possible-missing-review','unconfirmed-review'].map(key=>[key,results.filter(result=>result.classification===key).length]));
mkdirSync('artifacts/editorial',{recursive:true});
writeFileSync('artifacts/editorial/reference-report.json',JSON.stringify({checkedAt:new Date().toISOString(),summary,results},null,2)+'\n');
console.log('Reference network observations (manual review for redirects, possible missing and inconclusive responses): '+JSON.stringify(summary));
for(const item of results.filter(item=>item.classification==='possible-missing-review'))console.log('Possible missing reference: '+item.status+' '+item.url+' | '+item.contexts.join(', '));
