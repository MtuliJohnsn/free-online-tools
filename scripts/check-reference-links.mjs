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
const movieSource=readFileSync('src/data/movieSites.ts','utf8');
const movieRecords=[...movieSource.matchAll(/name: '([^']+)',\s*url: '([^']+)',[\s\S]*?sourceUrl: '([^']+)',/g)];
assert.equal(movieRecords.length,10,'Preserve 10 movie providers with source links');
const movieHosts=new Set(['archive.org','help.archive.org','tubitv.com','pluto.tv','www.youtube.com','support.google.com','www.plex.tv','support.plex.tv','therokuchannel.roku.com','support.roku.com','play.xumo.com','www.sling.com','home.sling.com','www.kanopy.com','help.kanopy.com','www.hoopladigital.com']);
for(const [,name,provider,source] of movieRecords){
  for(const [url,kind] of [[provider,'provider'],[source,'documentation']]){
    assert.ok(movieHosts.has(new URL(url).hostname),name+' unexpected provider host');
    add(url,'movie:'+name+' '+kind);
  }
}
add('https://help.archive.org/help/rights/','movie:Internet Archive rights');
assert.equal(movieRecords.find(row=>row[1]==='Internet Archive')?.[2],'https://archive.org/details/prelinger');

console.log('Reference syntax and source context verified: '+links.size+' unique HTTPS links across 30 articles, 100 AI profiles and 10 movie providers');
// Never infer a broken link from HEAD alone. A normal GET can succeed on a
// server that rejects HEAD. We report redirects without following them; review
// the destination separately rather than treating a redirect as authorization.
const retryStatuses=new Set([400,403,404,405,410,501]);
async function observe(request,url){
  const attempts=[];
  let response;
  try{
    response=await request('HEAD');
    attempts.push({method:'HEAD',status:response.status});
    if(retryStatuses.has(response.status)){
      await response.body?.cancel();
      response=undefined;
      response=await request('GET');
      attempts.push({method:'GET',status:response.status});
    }
    const status=response.status;
    let location;
    if(status>=300&&status<400){
      const header=response.headers?.get('location');
      if(header){
        try {const destination=new URL(header,url);location=destination.protocol==='https:'&&!destination.username&&!destination.password?destination.href:'non-HTTPS or credentialed destination';}
        catch {location='invalid redirect location';}
      }
    }
    await response.body?.cancel();
    return {status,classification:status>=200&&status<300?'reachable':status>=300&&status<400?'redirect-review':[404,410].includes(status)&&attempts.at(-1).method==='GET'?'possible-missing-review':'unconfirmed-review',attempts,...(location?{location}:{})};
  }catch(error){
    return {status:null,classification:'unconfirmed-review',attempts,detail:error instanceof Error?error.name:'Network error'};
  }
}
async function inspect(url){
  return observe(method=>fetch(url,{method,redirect:'manual',signal:AbortSignal.timeout(4000),headers:{'User-Agent':'HABARI-Reference-Check/1.0'}}),url);
}
const mock=(statuses,location)=>async()=>({status:statuses.shift(),headers:{get:()=>location},body:null});
assert.equal((await observe(mock([404,200]),'https://example.invalid')).classification,'reachable','HEAD false negative');
const missing=await observe(mock([404,404]),'https://example.invalid');
assert.equal(missing.classification,'possible-missing-review');
assert.deepEqual(missing.attempts,[{method:'HEAD',status:404},{method:'GET',status:404}]);
assert.equal((await observe(mock([403,403]),'https://example.invalid')).classification,'unconfirmed-review');
assert.equal((await observe(mock([301],'/new'),'https://example.invalid')).location,'https://example.invalid/new');
assert.equal((await observe(mock([301],'http://example.invalid'),'https://example.invalid')).location,'non-HTTPS or credentialed destination');
assert.equal((await observe(async()=>{throw new Error('unavailable');},'https://example.invalid')).classification,'unconfirmed-review');
console.log('Reference checker fixtures passed: HEAD false negatives, persistent missing response, denied access, redirects and network errors');
if(!process.argv.includes('--network')) process.exit(0);
const entries=[...links];const results=new Array(entries.length);let cursor=0;
await Promise.all(Array.from({length:12},async()=>{let i;while((i=cursor++)<entries.length){const [url,contexts]=entries[i];results[i]={url,contexts:[...contexts],...await inspect(url)};}}));
const summary=Object.fromEntries(['reachable','redirect-review','possible-missing-review','unconfirmed-review'].map(key=>[key,results.filter(result=>result.classification===key).length]));
mkdirSync('artifacts/editorial',{recursive:true});
writeFileSync('artifacts/editorial/reference-report.json',JSON.stringify({checkedAt:new Date().toISOString(),summary,results},null,2)+'\n');
console.log('Reference network observations (manual review for redirects, possible missing and inconclusive responses): '+JSON.stringify(summary));
for(const item of results.filter(item=>item.classification==='possible-missing-review'))console.log('Possible missing reference: '+item.status+' '+item.url+' | '+item.contexts.join(', '));
