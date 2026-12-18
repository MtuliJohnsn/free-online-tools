import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { Writable } from 'node:stream';
import { renderPage } from '../.prerender/prerender.js';

const source = readFileSync('src/generated/routeMeta.ts', 'utf8');
const routes = JSON.parse(source.slice(source.indexOf('= {') + 2).trim().replace(/;$/, ''));
const origin = 'https://habari.uk';
const escape = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const template = readFileSync('dist/index.html','utf8');

// Preload only assets needed for this route, not every calculator or AI guide.
// This avoids a serial main bundle -> page bundle -> interactive-tool download.
const manifest=JSON.parse(readFileSync('dist/.vite/manifest.json','utf8'));
const toolSource=readFileSync('src/data/tools.ts','utf8');
const toolModules=new Map([...toolSource.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"],[\s\S]*?\bcomponent:\s*registerTool\('[a-z0-9-]+',\s*\(\)\s*=>\s*import\('@\/([^']+)'\)/g)].map(match=>[match[1],'src/'+match[2]+'.tsx']));
if(toolModules.size!==Object.keys(routes).filter(path=>path.startsWith('/tools/')).length)throw Error('Route asset map is incomplete: '+toolModules.size);
const routeModules={'/':'HomePage','/games':'GamesPage','/tools':'UnifiedToolsPage','/about':'AboutPage','/ai-tools':'AIToolsPage','/ai-creative-tools':'AICreativeToolsPage','/contact':'ContactPage','/free-movies':'FreeMoviesPage','/privacy':'PrivacyPage','/terms':'TermsPage','/tool-finder':'ToolFinderPage'};
const entryAssets=new Set();
function collectAssets(key,assets,visited=new Set()){
 if(visited.has(key))return;
 visited.add(key);
 const item=manifest[key];
 if(!item)throw Error('Missing Vite chunk '+key);
 if(item.file?.endsWith('.js'))assets.add(item.file);
 for(const imported of item.imports??[])collectAssets(imported,assets,visited);
}
const entry=Object.keys(manifest).find(key=>manifest[key].isEntry);
if(!entry)throw Error('Missing app build entry');
collectAssets(entry,entryAssets);
function preloads(path){
 const assets=new Set(),slug=path.startsWith('/tools/')?path.slice(7):'';
 if(slug){const interactive=toolModules.get(slug);if(!interactive)throw Error('Missing route module '+slug);if(!interactive.endsWith('/AIToolGuide.tsx'))collectAssets('src/pages/ToolPage.tsx',assets);collectAssets(interactive,assets);}
 else if(path==='/guides'||path.startsWith('/guides/'))collectAssets('src/pages/GuidesPage.tsx',assets);
 else collectAssets('src/pages/'+routeModules[path]+'.tsx',assets);
 return [...assets].filter(file=>!entryAssets.has(file)).map(file=>'<link rel="modulepreload" crossorigin href="/'+file+'" />').join('\n');
}

function meta(html, attr, key, value) {
  const tag = '<meta '+attr+'="'+key+'" content="'+escape(value)+'" />';
  const pattern = new RegExp('<meta\\b(?=[^>]*\\b'+attr+'=["\']'+key+'["\'])[^>]*>', 'i');
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => tag+'\n</head>');
}

async function prerender(path) {
  const chunks = [];
  const destination = new Writable({
    write(chunk, _encoding, callback) { chunks.push(Buffer.from(chunk)); callback(); },
  });
  await renderPage(path, destination);
  return Buffer.concat(chunks).toString('utf8');
}
for (const [path, data] of Object.entries(routes)) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) throw Error('Invalid route '+path);
  const url = origin+path;
  const image = origin+'/share/'+(path==='/'?'home':path.slice(1).replaceAll('/','--'))+'.png';
  let html = template.replace(/<title>[^<]*<\/title>/i, () => '<title>'+escape(data.title)+'</title>')
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, () => '<link rel="canonical" href="'+url+'" />');
  for (const [attr,key,value] of [
    ['name','description',data.description],['name','robots','index, follow'],
    ['property','og:title',data.title],['property','og:description',data.description],
    ['property','og:url',url],['property','og:image',image],
    ['name','twitter:title',data.title],['name','twitter:description',data.description],['name','twitter:image',image]
  ]) html = meta(html,attr,key,value);

  html=html.replace('</head>',()=>preloads(path)+'\n</head>');
  const content = await prerender(path);
  if (!content.includes('<h1') || content.includes('This page could not be displayed') || content.includes('This guide could not be found')) throw Error('Incomplete page '+path);
  if (!html.includes('<div id="root"></div>')) throw Error('Missing root container for '+path);
  html = html.replace('<div id="root"></div>', () => '<div id="root">'+content+'</div>');
  const file = path==='/'?'dist/index.html':'dist'+path+'.html';
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,html);
}
const missing = await prerender('/not-a-real-habari-page');
writeFileSync('dist/404.html', meta(template.replace(/<title>[^<]*<\/title>/i, '<title>Page not found | HABARI</title>')
  .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, '')
  .replace('<div id="root"></div>', () => '<div id="root">'+missing+'</div>'), 'name', 'robots', 'noindex, follow'));
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(routes).map(path=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Generated visible, route-specific HTML for '+Object.keys(routes).length+' routes');
