import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import ts from 'typescript';
const guideSource = readFileSync('src/data/toolGuideDetails.ts', 'utf8');
const guideModule = ts.transpileModule(guideSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { TOOL_GUIDE_DETAILS: guides } = await import('data:text/javascript;base64,' + Buffer.from(guideModule).toString('base64'));
// Reuse the same editorial guide data as the interactive page.
const aiSource = readFileSync('src/pages/tools/AIToolGuide.tsx', 'utf8');
const aiStart = aiSource.indexOf('const GUIDES:');
const aiEnd = aiSource.indexOf('\n};', aiStart);
if (aiStart < 0 || aiEnd < 0) throw Error('AI guide data not found');
const aiModule = ts.transpileModule(aiSource.slice(aiStart, aiEnd + 3).replace('const GUIDES:', 'export const GUIDES:'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { GUIDES: aiGuides } = await import('data:text/javascript;base64,' + Buffer.from(aiModule).toString('base64'));
const source = readFileSync('src/generated/routeMeta.ts', 'utf8');
const routes = JSON.parse(source.slice(source.indexOf('= {') + 2).trim().replace(/;$/, ''));
const origin = 'https://habari.uk';
const escape = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const template = readFileSync('dist/index.html','utf8');
function meta(html, attr, key, value) {
  const tag = '<meta '+attr+'="'+key+'" content="'+escape(value)+'" />';
  const pattern = new RegExp('<meta\\b(?=[^>]*\\b'+attr+'=["\']'+key+'["\'])[^>]*>', 'i');
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => tag+'\n</head>');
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
  const guide = path.startsWith('/tools/') ? guides[path.slice(7)] : undefined;
  const aiGuide = path.startsWith('/tools/') ? aiGuides[path.slice(7)] : undefined;
  if (aiGuide && !guide) {
    const fallback = '<noscript><main><h1>'+escape(data.title)+'</h1><p>'+escape(aiGuide.overview)+'</p><h2>Best for</h2><p>'+escape(aiGuide.bestFor)+'</p><h2>How to get started</h2><ol>'+aiGuide.workflow.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol><h2>Questions and answers</h2>'+aiGuide.questions.map(f=>'<h3>'+escape(f.question)+'</h3><p>'+escape(f.answer)+'</p>').join('')+'<p><a href="/ai-tools">Browse AI guides</a></p></main></noscript>';
    if (!html.includes('</body>')) throw Error('Missing body for '+path);
    html = html.replace('</body>', () => fallback+'\n</body>');
  }
  if (guide) {
    const fallback = '<noscript><main><h1>'+escape(data.title.split(' — ')[0])+'</h1><p>'+escape(guide.overview)+'</p><h2>Practical example</h2><p>'+escape(guide.example)+'</p><h2>Important limitations</h2><p>'+escape(guide.check)+'</p><h2>Frequently asked questions</h2>'+guide.faqs.map(f=>'<h3>'+escape(f.question)+'</h3><p>'+escape(f.answer)+'</p>').join('')+'<p>Enable JavaScript to use the interactive tool.</p><p><a href="/tools">Browse all tools</a> · <a href="/about">About HABARI</a></p></main></noscript>';
    if (!html.includes('</body>')) throw Error('Missing body for '+path);
    html = html.replace('</body>', () => fallback+'\n</body>');
  }
  const file = path==='/'?'dist/index.html':'dist'+path+'.html';
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,html);
}
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(routes).map(path=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Generated SEO HTML for '+Object.keys(routes).length+' routes');
