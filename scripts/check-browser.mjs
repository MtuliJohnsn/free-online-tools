import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright';
import ts from 'typescript';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import pngjs from 'pngjs';
import { PDFDocument, StandardFonts } from 'pdf-lib';
const { PNG }=pngjs;
const BASE='http://127.0.0.1:4173';
const directory=readFileSync('src/data/tools.ts','utf8');
const tools=[...directory.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"],[\s\S]*?\bcategory:\s*['"]([a-z]+)['"]/g)].map(m=>({path:'/tools/'+m[1],category:m[2]}));
const utilities=tools.filter(tool=>tool.category!=='ai').map(tool=>tool.path);
assert.equal(utilities.length,82);
const routeSource=readFileSync('src/generated/routeMeta.ts','utf8');
const routes=JSON.parse(routeSource.slice(routeSource.indexOf('= {')+2).trim().replace(/;$/,''));
const mainRoutes=Object.keys(routes).filter(path=>!path.startsWith('/tools/'));
const aiRoutes=Object.keys(routes).filter(path=>path.startsWith('/tools/')&&!utilities.includes(path));
assert.equal(aiRoutes.length,100);
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],{stdio:'inherit'});
let browser;
try {
 let started=false;
 for(let i=0;i<60;i++){
  try { const response=await fetch(BASE);if(response.ok){started=true;break;} } catch { /* Preview is starting. */ }
  await sleep(250);
 }
 assert.ok(started,'Production preview did not start');
 browser=await chromium.launch({headless:true});
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce',acceptDownloads:true});
 const desktop=await browser.newContext({viewport:{width:1366,height:900},reducedMotion:'reduce',acceptDownloads:true});
 const checked=[];
 const overflow=[];
 async function audit(context,paths,mobileLayout=false){
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  for(const path of paths){
   errors.length=0;
   const response=await page.goto(BASE+path,{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,path);
   if(utilities.includes(path)) await page.getByTestId('habari-interactive-tool').waitFor({state:'visible',timeout:15000});
   await page.locator('main h1').waitFor({state:'visible',timeout:15000});
   assert.equal(await page.locator('main h1').count(),1,path);
   assert.ok(!await page.getByRole('heading',{name:/This page could not be displayed|This guide could not be found/i}).count(),path);
   assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://habari.uk'+path,path);
   assert.deepEqual(errors,[],path+' runtime errors');
   if(mobileLayout){
    const layout=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    if(layout.scroll>layout.width+4) overflow.push({path,...layout});
   }
   // Validate client-rendered links as well as the prerendered crawl graph.
   const anchors=await page.locator('main a[href]').evaluateAll(nodes=>nodes.map(node=>({href:node.getAttribute('href')})));
   for(const {href} of anchors){if(!href)continue;const url=new URL(href,BASE+path);if(url.origin!==BASE&&url.origin!=='https://habari.uk')continue;const target=url.pathname.replace(/\/$/,'')||'/';if(/\.(png|svg|pdf|txt|xml|jpg|jpeg|webp)$/i.test(target))continue;assert.ok(routes[target],path+' links to unknown route '+href);if(url.hash&&target===path)assert.ok(await page.locator('[id="'+decodeURIComponent(url.hash.slice(1))+'"]').count(),path+' has invalid hash '+href);}
   checked.push(path);
  }
  await page.close();
 }
 await audit(mobile,[...mainRoutes,...utilities,...aiRoutes],true);
 await audit(desktop,[...mainRoutes,...utilities,...aiRoutes]);
 assert.equal(checked.length,Object.keys(routes).length*2);
 console.log('Browser page render checks passed:',checked.length,'page/viewport combinations;',utilities.length,'utilities and',aiRoutes.length,'AI guides at mobile and desktop widths');
 // Reject mobile page-wide overflow and inspect the named routes.
 assert.deepEqual(overflow,[],'Mobile viewport overflow; inspect named routes');
 // Validate the real homepage and shared color button in fresh browser contexts.
 for (const width of [320,390,768,1280,1366]) {
  const homeContext=await browser.newContext({viewport:{width,height:844},isMobile:width<=390,hasTouch:width<=390,reducedMotion:'reduce'});
  const home=await homeContext.newPage();
  const errors=[];home.on('pageerror',error=>errors.push(error.message));
  await home.goto(BASE);
  await home.getByRole('heading',{name:'Learn. Create. Solve.',level:1}).waitFor();
  await home.locator('#featured-guide-heading').waitFor({state:'visible'});
  const editorialOrder=await home.evaluate(()=>({
    featured:document.querySelector('#featured-guide-heading').compareDocumentPosition(document.querySelector('#featured-tools-heading')),
    guides:document.querySelector('#home-guides-heading').compareDocumentPosition(document.querySelector('#tools-heading')),
  }));
  assert.ok(editorialOrder.featured & 4,'Lead tutorial before featured tools');
  assert.ok(editorialOrder.guides & 4,'Guide collection before directory');
  assert.equal(await home.locator('header a[href="/free-movies"]').count(),0);
  await home.locator('footer a[href="/free-movies"]').waitFor({state:'visible'});
  const root=home.locator('[data-habari-color]');
  const button=home.getByRole('button',{name:'Change website color',exact:true});
  const checkLayout=async label=>{
    const dimensions=await home.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,header:document.querySelector('header')?.scrollWidth}));
    assert.ok(dimensions.scroll<=dimensions.width+4,label+' document overflow at '+width);
    assert.ok(dimensions.header<=dimensions.width+4,label+' header overflow at '+width);
  };
  assert.equal(await button.count(),1);
  assert.equal(await root.getAttribute('data-habari-color'),'default');
  await checkLayout('Initial homepage');
  const palettes=['default','blue','green','purple','orange','rose','default'];
  const accentValues=['#4338ca','#1d4ed8','#047857','#7e22ce','#c2410c','#be123c','#4338ca'];
  const canvasValues=['#e0e7ff','#dbeafe','#d1fae5','#ede9fe','#ffedd5','#ffe4e6','#e0e7ff'];
  const surfaceValues=['#f4f5ff','#f1f7ff','#f0fdf7','#faf5ff','#fff7ed','#fff1f2','#f4f5ff'];
  const deepValues=['#312e81','#1e40af','#065f46','#6b21a8','#9a3412','#9f1239','#312e81'];
  const inkValues=['#18203e','#132c4e','#123b32','#30204f','#482819','#462335','#18203e'];
  const rgb=hex=>'rgb('+[1,3,5].map(pos=>parseInt(hex.slice(pos,pos+2),16)).join(', ')+')';
  async function checkFullPalette(index){
   const colors=await home.evaluate(()=>({
    shell:getComputedStyle(document.querySelector('.habari-site')).backgroundColor,
    canvas:getComputedStyle(document.querySelector('main')).backgroundColor,
    header:getComputedStyle(document.querySelector('.habari-global-header')).backgroundColor,
    footer:getComputedStyle(document.querySelector('.habari-global-footer')).backgroundColor,
    card:getComputedStyle(document.querySelector('main .habari-home-tile')).backgroundColor
   }));
   assert.deepEqual(colors,{shell:rgb(canvasValues[index]),canvas:rgb(canvasValues[index]),header:rgb(deepValues[index]),footer:rgb(inkValues[index]),card:rgb(surfaceValues[index])},'Full page surfaces at '+width+' px, '+palettes[index]);
  }
  await checkFullPalette(0);

  for(let i=1;i<palettes.length;i++){
    await button.click();
    assert.equal(await root.getAttribute('data-habari-color'),palettes[i]);
    assert.equal(await root.evaluate(el=>getComputedStyle(el).getPropertyValue('--habari-accent').trim()),accentValues[i]);
    const renderedColor='rgb('+[1,3,5].map(pos=>parseInt(accentValues[i].slice(pos,pos+2),16)).join(', ')+')';
    // Even reduced-motion CSS uses a very short transition. Wait for the
    // computed heading color to reach the target, not just the palette state.
    await home.waitForFunction(expected=>getComputedStyle(document.querySelector('#home-heading span')).color===expected,renderedColor,{timeout:3000});
    assert.equal(await home.locator('#home-heading span').evaluate(el=>getComputedStyle(el).color),renderedColor);
    await checkFullPalette(i);
    await checkLayout('Palette '+palettes[i]);
  }
  await button.click();
  assert.equal(await root.getAttribute('data-habari-color'),'blue');
  await home.reload();await button.waitFor();
  assert.equal(await root.getAttribute('data-habari-color'),'blue');
  const search=home.getByRole('searchbox',{name:'Search tools',exact:true});
  await search.fill('QR Code Generator');
  const results=home.getByTestId('home-search-results');
  await results.getByRole('link',{name:/QR Code Generator/}).first().waitFor();
  await checkLayout('Search results');
  await search.fill('no-match-habari-xyz');
  await results.getByRole('heading',{name:'No matching tools',exact:true}).waitFor();
  await home.getByRole('button',{name:'Clear tool search',exact:true}).click();
  assert.equal(await search.inputValue(),'');
  const filters=home.getByRole('group',{name:'Filter tools by category'});
  await filters.getByRole('button',{name:'Calculators',exact:true}).click();
  await results.waitFor();
  assert.equal(await filters.getByRole('button',{name:'Calculators',exact:true}).getAttribute('aria-pressed'),'true');
  await checkLayout('Filtered homepage');
  await home.getByRole('button',{name:'Clear tool search',exact:true}).click();
  await home.getByLabel('Original price ($)',{exact:true}).fill('100');
  await home.getByLabel('Discount (%)',{exact:true}).fill('20');
  await home.getByLabel('Shipping ($)',{exact:true}).fill('5');
  assert.equal(await home.getByTestId('home-budget-total').innerText(),'$85.00');
  await search.fill('QR Code Generator');
  await results.getByRole('link',{name:/QR Code Generator/}).first().click();
  await home.waitForURL(BASE+'/tools/qr-code-generator');
  await home.getByTestId('habari-interactive-tool').waitFor();
  assert.equal(await root.getAttribute('data-habari-color'),'blue');
  await home.locator('header').getByRole('link',{name:'HABARI home',exact:true}).click();
  await home.waitForURL(BASE+'/');
  const recent=home.getByRole('region',{name:'Recently used'});
  await recent.getByRole('link',{name:'QR Code Generator',exact:true}).waitFor();
  await home.getByRole('button',{name:'Clear recent tools',exact:true}).click();
  await home.reload();await search.waitFor();
  assert.equal(await home.getByRole('region',{name:'Recently used'}).count(),0);
  assert.equal(await root.getAttribute('data-habari-color'),'blue');
  await home.evaluate(()=>localStorage.setItem('habari.color.v1','invalid-palette'));
  await home.reload();await button.waitFor();
  assert.equal(await root.getAttribute('data-habari-color'),'default');
  assert.deepEqual(errors,[],'Homepage browser errors at '+width);
  await homeContext.close();
 }
 console.log('Editorial-first homepage and secondary movie navigation: 320–1366px, one six-color cycle, actual accent styles, persistence, search, category filtering, recent tools, and worked price example passed');

 // Verify the selected palette affects real page surfaces across every page family.
 const themedRoutes=['/tools','/tools?tab=ai','/tools?tab=creative','/tool-finder','/guides',
   mainRoutes.find(path=>path.startsWith('/guides/')),'/games','/free-movies','/about','/contact',
   '/privacy','/terms','/ai-tools','/ai-creative-tools','/tools/discount-calculator',aiRoutes[0]];
 const heroSelector='main .habari-home-hero, main .habari-masthead, main .habari-tool-hero';
 const sitewideOverflow=[];
 for(const width of [320,390,768,1280,1366]){
  const context=await browser.newContext({viewport:{width,height:844},isMobile:width<=390,hasTouch:width<=390,reducedMotion:'reduce'});
  const themed=await context.newPage();
  for(const path of themedRoutes){
   assert.ok(path,'A representative theme route must exist');
   await themed.goto(BASE+path,{waitUntil:'domcontentloaded'});
   await themed.locator('main h1').waitFor({state:'visible'});
   const hero=themed.locator(heroSelector).first();
   await hero.waitFor();
   const colorButton=themed.getByRole('button',{name:'Change website color',exact:true});
   assert.equal(await colorButton.count(),1,path);
   const root=themed.locator('[data-habari-color]');
   await themed.waitForFunction(()=>{const root=document.querySelector('[data-habari-color]');return root?.getAttribute('data-habari-color')===(localStorage.getItem('habari.color.v1')||'default');});
   const original=await root.getAttribute('data-habari-color');
   const chromeColors={
    default:['#e0e7ff','#312e81','#18203e'],blue:['#dbeafe','#1e40af','#132c4e'],green:['#d1fae5','#065f46','#123b32'],
    purple:['#ede9fe','#6b21a8','#30204f'],orange:['#ffedd5','#9a3412','#482819'],rose:['#ffe4e6','#9f1239','#462335']
   };
   const expectedChrome=id=>{const [canvas,header,footer]=chromeColors[id];return [canvas,canvas,header,footer].map(hex=>'rgb('+[1,3,5].map(pos=>parseInt(hex.slice(pos,pos+2),16)).join(', ')+')');};
   const readChrome=()=>themed.evaluate(()=>['.habari-site','main','.habari-global-header','.habari-global-footer'].map(selector=>getComputedStyle(document.querySelector(selector)).backgroundColor));
   const waitChrome=expected=>themed.waitForFunction(expected=>['.habari-site','main','.habari-global-header','.habari-global-footer'].every((selector,i)=>getComputedStyle(document.querySelector(selector)).backgroundColor===expected[i]),expected,{timeout:3000});
   await waitChrome(expectedChrome(original));
   const before=await hero.evaluate(el=>getComputedStyle(el).backgroundImage);
   const beforeChrome=await readChrome();
   await colorButton.focus();
   assert.ok(await colorButton.evaluate(el=>el===document.activeElement),path+' keyboard focus');
   await themed.keyboard.press('Enter');
   const paletteIds=Object.keys(chromeColors);
   const nextColor=paletteIds[(paletteIds.indexOf(original)+1)%paletteIds.length];
   await themed.waitForFunction(id=>document.querySelector('[data-habari-color]')?.getAttribute('data-habari-color')===id,nextColor,{timeout:3000});
   assert.equal(await root.getAttribute('data-habari-color'),nextColor,path+' color cycle');
   await themed.waitForFunction(({selector,before})=>{
     const element=document.querySelector(selector);
     return element&&getComputedStyle(element).backgroundImage!==before;
   },{selector:heroSelector,before},{timeout:3000});
   const selected=await root.getAttribute('data-habari-color');
   const wanted=expectedChrome(selected);
   await waitChrome(wanted);
   const afterChrome=await readChrome();
   assert.deepEqual(afterChrome,wanted,path+' complete page palette');
   for(let i=0;i<beforeChrome.length;i++)assert.notEqual(afterChrome[i],beforeChrome[i],path+' page surface '+i+' did not change');
   assert.equal(afterChrome[0],afterChrome[1],path+' main canvas fills the page');
   const layout=await themed.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
   if(layout.scroll>layout.width+4){
    const offenders=await themed.evaluate(()=>[...document.querySelectorAll('main *')].filter(el=>el.getBoundingClientRect().right>document.documentElement.clientWidth+4).slice(0,5).map(el=>({tag:el.tagName,classes:el.getAttribute('class')?.slice(0,140),text:el.textContent?.slice(0,50)})));
    sitewideOverflow.push({path,viewport:width,...layout,offenders});
   }
   if(path.startsWith('/tools?tab=')){
    assert.equal(await themed.getByRole('tab',{selected:true}).count(),1);
   }
  }
  await context.close();
 }
 assert.deepEqual(sitewideOverflow,[],'Sitewide overflow at representative widths');
 console.log('Site-wide actual palette surfaces, keyboard color cycling, active tabs and layout checked across '+themedRoutes.length+' page families at five widths');
 // Check the dedicated games navigation and reciprocal guide links at both viewport sizes.
 for(const context of [desktop,mobile]){
  const gamePage=await context.newPage();
  await gamePage.goto(BASE);
  if(context===mobile)await gamePage.getByRole('button',{name:'Open menu'}).click();
  const nav=gamePage.getByRole('navigation',{name:context===mobile?'Mobile navigation':'Main navigation'});
  await nav.getByRole('link',{name:'Free Games',exact:true}).click();
  await gamePage.waitForURL(BASE+'/games');
  await gamePage.getByRole('heading',{name:'Free Online Games',level:1}).waitFor();
  assert.equal(await gamePage.locator('[data-game-card]').count(),10);
  await gamePage.locator('[data-game-card="chess"]').getByRole('link',{name:'Play Chess',exact:true}).click();
  await gamePage.waitForURL(BASE+'/tools/chess');
  await gamePage.getByTestId('habari-interactive-tool').waitFor();
  await gamePage.getByRole('navigation',{name:'Breadcrumb'}).getByRole('link',{name:'Free Games',exact:true}).click();
  await gamePage.waitForURL(BASE+'/games');
  await gamePage.getByRole('link',{name:'Game strategies and guides',exact:true}).click();
  await gamePage.waitForURL(BASE+'/guides#game-guides');
  await gamePage.locator('#game-guides').waitFor({state:'visible'});
  assert.equal(await gamePage.locator('article[id^="game-guide-"]').count(),10);
  const chess=gamePage.locator('#game-guide-chess');
  await chess.getByText('Check your reasoning',{exact:true}).click();
  assert.equal(await chess.locator('details').getAttribute('open'),'');
  await chess.getByRole('link',{name:'Full instructions',exact:true}).click();
  await gamePage.waitForURL(BASE+'/tools/chess#tool-guide-title');
  await gamePage.locator('#tool-guide-title').waitFor();
  await gamePage.goto(BASE+'/tools?workflow=games');
  await gamePage.locator('main a[href="/tools/random-number-generator"]').first().waitFor();
  await gamePage.locator('main a[href="/tools/choice-wheel"]').first().waitFor();
  await gamePage.close();
 }
 console.log('Dedicated Games navigation, all ten strategy exercises, game instructions and legacy collection passed on desktop and mobile');
 // Search/filter the actual guide library without dropping public links.
 mkdirSync('artifacts/editorial',{recursive:true});
 const practiceSlugs=['qr-codes-that-scan','json-validation-with-real-examples','convert-csv-to-json-without-changing-identifiers','presentation-word-and-time-budget','compare-sale-prices-with-shipping-and-fees','compare-fixed-rate-loan-terms','calculate-net-shift-hours-across-midnight','remove-sensitive-details-before-ai-requests','estimate-ai-api-costs-with-your-own-rates','compress-image-without-losing-readability'];
 for (const context of [desktop,mobile]) {
   const guidePage=await context.newPage();
   await guidePage.goto(BASE+'/guides');
   await guidePage.getByRole('searchbox',{name:'Search learning guides'}).waitFor();
   assert.equal(await guidePage.locator('[data-guide-card]').count(),30);
   assert.match(await guidePage.getByTestId('guide-result-count').innerText(),/30 of 30/);
   await guidePage.screenshot({path:'artifacts/editorial/guide-library-'+(context===mobile?'mobile':'desktop')+'.png'});
   const filter=guidePage.getByRole('group',{name:'Filter learning guides by category'});
   await filter.getByRole('button',{name:'Study & learning',exact:true}).click();
   assert.ok(await guidePage.locator('[data-guide-card]').count()>0);
   assert.equal(await guidePage.locator('[data-guide-card]:not([data-guide-category="Study & learning"])').count(),0);
   await guidePage.getByRole('searchbox',{name:'Search learning guides'}).fill('impossible-match-xyz');
   await guidePage.getByRole('heading',{name:'No matching guides'}).waitFor();
   await guidePage.getByRole('button',{name:'Reset filters',exact:true}).click();
   assert.equal(await guidePage.locator('[data-guide-card]').count(),30);
   await guidePage.getByRole('checkbox',{name:'Interactive practice only'}).check();
   assert.equal(await guidePage.locator('[data-guide-card]').count(),practiceSlugs.length);
   await guidePage.getByRole('button',{name:'Reset filters',exact:true}).click();
   await guidePage.getByRole('searchbox',{name:'Search learning guides'}).fill('QR Code Generator');
   assert.ok(await guidePage.locator('[data-guide-card="qr-codes-that-scan"]').count());
   assert.ok(await guidePage.locator('[data-guide-card]').count()<30);
   await guidePage.getByRole('button',{name:'Clear guide search',exact:true}).click();
   assert.equal(await guidePage.locator('[data-guide-card]').count(),30);
   assert.equal(await guidePage.locator('article[id^="game-guide-"]').count(),10);
   await guidePage.close();
   for (const slug of practiceSlugs) {
     const labPage=await context.newPage();
     await labPage.goto(BASE+'/guides/'+slug);
     const lab=labPage.locator('[data-guide-practice="'+slug+'"]');
     await lab.waitFor({state:'visible'});
     await labPage.getByRole('link',{name:'Try the exercise',exact:true}).click();
     assert.equal(await labPage.locator('aside section').last().locator('ul li').count(),4);
     for (let i=0;i<2;i++) {
       await lab.getByRole('group',{name:'Choose a practice example'}).getByRole('button').nth(i).click();
       const expected=await lab.getByTestId('practice-expected').innerText();
       await lab.getByRole('button',{name:'Run example',exact:true}).click();
       await lab.getByTestId('practice-actual').waitFor({state:'visible'});
       assert.equal(await lab.getByTestId('practice-actual').innerText(),expected,slug+' case '+i);
       assert.equal(await lab.getByTestId('practice-match').innerText(),'Matches the expected result');
       if(slug==='qr-codes-that-scan'){
         const data=await lab.locator('img').getAttribute('src');
         assert.ok(data?.startsWith('data:image/png;base64,'));
         const png=PNG.sync.read(Buffer.from(data.split(',')[1],'base64'));
         assert.equal(jsQR(new Uint8ClampedArray(png.data),png.width,png.height)?.data,expected,'Decode QR sample');
       }
     }
     const downloadPromise=labPage.waitForEvent('download');
     await lab.getByRole('button',{name:'Download worksheet'}).click();
     const worksheet=await downloadPromise;
     assert.equal(worksheet.suggestedFilename(),'habari-'+slug+'-worksheet.txt');
     const worksheetText=readFileSync(await worksheet.path(),'utf8');
     assert.ok(worksheetText.includes('Case 1:')&&worksheetText.includes('Case 2:')&&worksheetText.includes('Expected result:')&&worksheetText.includes('Your observed result:'),slug+' worksheet content');
     if(['qr-codes-that-scan','compare-sale-prices-with-shipping-and-fees','remove-sensitive-details-before-ai-requests'].includes(slug)){
       await lab.screenshot({path:'artifacts/editorial/'+slug+'-'+(context===mobile?'mobile':'desktop')+'.png'});
     }
     await lab.getByRole('button',{name:'Reset',exact:true}).click();
     assert.equal(await lab.getByTestId('practice-actual').count(),0);
     await labPage.close();
   }
 }
 console.log('Guide search, combined filters, 40 actual practice results, QR decode, 20 worksheet downloads, related links and QA screenshots passed on desktop/mobile');
 // Review the real link list without contacting or playing third-party titles.
 const movieNames=['Internet Archive','Tubi','Pluto TV','YouTube Free Movies','Plex','The Roku Channel','Xumo Play','Sling Freestream','Kanopy','Hoopla'];
 for(const context of [desktop,mobile]){
  const page=await context.newPage();
  await page.goto(BASE+'/free-movies');
  const cards=page.locator('[data-movie-service]');
  await cards.first().waitFor();
  assert.equal(await cards.count(),10);
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-movie-service'))),movieNames);
  for(const name of movieNames){
   const card=page.locator('[data-movie-service="'+name+'"]');
   const destination=card.locator('[data-movie-provider]');
   const reference=card.locator('[data-movie-source]');
   for(const anchor of [destination,reference]){
    assert.ok((await anchor.getAttribute('href')).startsWith('https://'));
    assert.equal(await anchor.getAttribute('target'),'_blank');
    assert.match(await anchor.getAttribute('rel'),/noopener/);
   }
   await card.getByRole('heading',{name:'Before watching'}).waitFor();
  }
  assert.equal(await page.locator('[data-movie-provider="Internet Archive"]').getAttribute('href'),'https://archive.org/details/prelinger');
  assert.equal(await page.locator('main iframe, main video, main ins.adsbygoogle').count(),0);
  await page.getByRole('button',{name:'Library card',exact:true}).focus();
  await page.keyboard.press('Enter');
  assert.equal(await cards.count(),2);
  const search=page.getByRole('searchbox',{name:'Search movie services'});
  await search.fill('kanopy');
  assert.equal(await cards.count(),1);
  await page.getByRole('button',{name:'Ad-supported',exact:true}).click();
  await page.getByRole('heading',{name:'No services found'}).waitFor();
  await page.getByRole('button',{name:'Clear search and filters'}).click();
  assert.equal(await cards.count(),10);
  assert.equal(await search.inputValue(),'');
  await page.screenshot({path:'artifacts/editorial/movie-guide-'+(context===mobile?'mobile':'desktop')+'.png'});
  await page.close();
 }
 // Exercise priority AI worksheets, with independent source links and real tool crosslinks.
 const finalWorksheetSlugs=['languagetool','descript','bolt-new','quillbot','cursor','replit','microsoft-copilot','adcreative-ai'];
 for(const context of [desktop,mobile]){
  const page=await context.newPage();
  for(const slug of finalWorksheetSlugs){
   await page.goto(BASE+'/tools/'+slug);
   const section=page.locator('[data-editorial-worksheet="'+slug+'"]');
   await section.waitFor();
   assert.equal(await section.locator('strong').filter({hasText:'Expected:'}).count(),3);
   assert.equal(await section.locator('strong').filter({hasText:'How to check:'}).count(),3);
   const target=await section.getByRole('link').getAttribute('href');
   assert.ok(utilities.includes(target),slug+' worksheet must lead to an existing HABARI utility');
  }
  await page.close();
 }
 // Fresh, isolated mobile-width laboratory observations. No external resources are
 // blocked or rewritten; results are local preview timing, not field Core Web Vitals.
 const observations=[];
 for(const path of ['/','/guides','/guides/qr-codes-that-scan','/tools/languagetool','/free-movies']){
  const context=await browser.newContext({viewport:{width:320,height:740},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const page=await context.newPage();
  await page.goto(BASE+path,{waitUntil:'load'});
  await page.locator('main h1').waitFor();
  await page.keyboard.press('Tab');
  const skip=page.getByRole('link',{name:'Skip to content',exact:true});
  assert.ok(await skip.evaluate(el=>el===document.activeElement),path+' skip link first keyboard stop');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement?.id),'main',path+' keyboard skip target');
  const measured=await page.evaluate(()=>{
   const nav=performance.getEntriesByType('navigation')[0];
   const resources=performance.getEntriesByType('resource');
   const scripts=resources.filter(r=>r.initiatorType==='script'||r.name.endsWith('.js'));
   return {domContentLoadedMs:Math.round(nav.domContentLoadedEventEnd),loadMs:Math.round(nav.loadEventEnd),scriptCount:scripts.length,scriptEncodedBytes:scripts.reduce((n,r)=>n+r.encodedBodySize,0),viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth};
  });
  assert.ok(measured.scrollWidth<=measured.viewport+4,path+' narrow-mobile overflow');
  assert.equal(await page.locator('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]').count(),0,'Ad requests must remain disabled');
  observations.push({path,...measured});
  await context.close();
 }
 writeFileSync('artifacts/editorial/mobile-preview-observations.json',JSON.stringify({scope:'320px cold-context local production preview; not live Lighthouse or field data',observations},null,2)+'\n');
 console.log('Final editorial QA: ten providers, official gateways and source cards, desktop/mobile filters, 16 worksheet checks, keyboard skip navigation, 320px layout and disabled ad script passed');


 // Keep the legacy URL while exercising the Snake entry, four speed modes,
 // persisted level-specific scores, keyboard steering and real touch events.
 for(const context of [desktop,mobile]){
  const snake=await context.newPage();
  await snake.goto(BASE+'/games');
  const snakeCard=snake.locator('[data-game-card="trail-garden"]');
  await snakeCard.getByRole('link',{name:'Play HABARI Snake (Trail Garden)',exact:true}).click();
  await snake.waitForURL(BASE+'/tools/trail-garden');
  await snake.getByRole('heading',{name:'HABARI Snake (Trail Garden)',level:1}).waitFor();
  const work=snake.getByTestId('habari-interactive-tool');
  const board=work.getByTestId('snake-board');
  await board.waitFor();
  await snake.evaluate(()=>localStorage.removeItem('habari.snake.best.v1'));
  await snake.reload();await board.waitFor();
  const level=work.getByLabel('Difficulty',{exact:true});
  const scores=work.getByTestId('snake-score');
  const best=work.getByTestId('snake-best');
  for(const [id,delay] of [['easy','320'],['medium','245'],['hard','180'],['expert','125']]){
   await level.selectOption(id);
   assert.equal(await board.getAttribute('data-delay'),delay);
   assert.equal(await work.getByRole('button',{name:'Resume',exact:true}).isEnabled(),false);
  }
  await level.selectOption('easy');
  await work.getByRole('button',{name:'Start new game',exact:true}).click();
  await snake.waitForFunction(()=>Number(document.querySelector('[data-testid="snake-score"]')?.textContent)>=1,null,{timeout:7000});
  await work.getByRole('button',{name:'Pause',exact:true}).click();
  const earned=Number(await scores.innerText());assert.ok(earned>=1);
  assert.equal(Number(await best.innerText()),earned);
  await snake.waitForFunction(score=>JSON.parse(localStorage.getItem('habari.snake.best.v1')||'{}').easy===score,earned);
  const pausedHead=await board.getAttribute('data-head');await sleep(400);assert.equal(await board.getAttribute('data-head'),pausedHead);
  await snake.reload();await board.waitFor();
  await level.selectOption('easy');
  assert.equal(Number(await best.innerText()),earned);
  await level.selectOption('hard');assert.equal(await best.innerText(),'0');
  await level.selectOption('easy');
  await work.getByRole('button',{name:'Start new game',exact:true}).click();
  if(context===desktop){
   await board.press('ArrowUp');
  }else{
   await board.scrollIntoViewIfNeeded();
   const rect=await board.boundingBox();
   assert.ok(rect);
   const cdp=await context.newCDPSession(snake);
   const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-38}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await cdp.detach();
  }
  await snake.waitForFunction(()=>document.querySelector('[data-testid="snake-board"]')?.getAttribute('data-direction')==='up',null,{timeout:3000});
  await work.getByRole('button',{name:'Pause',exact:true}).click();
  const dims=await snake.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(dims.scroll<=dims.width+4,'Snake board must fit');
  await snake.close();
 }
 console.log('HABARI Snake browser: legacy link, four levels, growth, pause, independent best scores, keyboard and touch swipe passed');

 // Exercise the world clock on desktop and mobile. Read all cards atomically
 // so the comparison uses one captured epoch instead of racing a second tick.
 for(const context of [desktop,mobile]){
  const clockPage=await context.newPage();
  await clockPage.goto(BASE+'/tools/live-digital-clock');
  const mainClock=clockPage.getByTestId('clock-primary');
  await mainClock.waitFor({state:'visible'});
  const initialZone=await mainClock.getAttribute('data-clock-zone');
  const search=clockPage.getByRole('searchbox',{name:'Search time zones'});
  const select=clockPage.getByLabel('Time zone',{exact:true});
  const setMain=clockPage.getByRole('button',{name:'Set main clock',exact:true});
  const addClock=clockPage.getByRole('button',{name:'Add comparison clock',exact:true});
  async function chooseZone(query,zone){
    await search.fill(query);
    await select.selectOption(zone);
  }
  async function verifyClockCards(format,count){
    const cards=await clockPage.locator('[data-clock-zone]').evaluateAll(nodes=>nodes.map(node=>({
      zone:node.getAttribute('data-clock-zone'),epoch:Number(node.getAttribute('data-clock-epoch')),
      format:node.getAttribute('data-clock-format'),time:node.querySelector('[data-testid="clock-digital"]').textContent,
      date:node.querySelector('[data-testid="clock-date"]').textContent,
      offset:node.querySelector('[data-testid="clock-offset"]').textContent,
      hands:['hour','minute','second'].map(hand=>node.querySelector('[data-hand="'+hand+'"]').getAttribute('transform'))
    })));
    assert.equal(cards.length,count);
    assert.equal(new Set(cards.map(card=>card.zone)).size,count,'No duplicate comparison clocks');
    assert.equal(new Set(cards.map(card=>card.epoch)).size,1,'All clock faces share one timestamp');
    for(const card of cards){
      assert.equal(card.format,format);
      const parts=new Intl.DateTimeFormat('en-US',{timeZone:card.zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(card.epoch);
      const part=type=>Number(parts.find(item=>item.type===type).value);
      const hour=part('hour'),minute=part('minute'),second=part('second'),pad=n=>String(n).padStart(2,'0');
      const text=pad(format==='12'?(hour%12||12):hour)+':'+pad(minute)+':'+pad(second)+(format==='12'?(hour<12?' AM':' PM'):'');
      assert.equal(card.time,text,card.zone+' digital reading');
      assert.equal(card.date,new Intl.DateTimeFormat('en-US',{timeZone:card.zone,weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(card.epoch));
      const offset=Math.round((Date.UTC(part('year'),part('month')-1,part('day'),hour,minute,second)-Math.floor(card.epoch/1000)*1000)/60_000);
      const total=Math.abs(offset);
      assert.equal(card.offset,'UTC'+(offset<0?'-':'+')+pad(Math.floor(total/60))+':'+pad(total%60));
      const expected=[(hour%12)*30+minute/2+second/120,minute*6+second/10,second*6];
      card.hands.forEach((hand,index)=>{const number=Number(/^rotate\(([-\d.]+)/.exec(hand)?.[1]);assert.ok(Math.abs(number-expected[index])<1e-9,card.zone+' analog hand '+index);});
    }
    return cards[0].epoch;
  }
  await verifyClockCards('24',1);
  await search.fill('not-a-real-city');
  assert.ok(await select.isDisabled());
  assert.ok(await setMain.isDisabled());
  assert.ok(await addClock.isDisabled());
  await chooseZone('Kathmandu','Asia/Kathmandu');
  await setMain.click();
  await clockPage.locator('[data-testid="clock-primary"][data-clock-zone="Asia/Kathmandu"]').waitFor();
  await mainClock.getByText('UTC+05:45',{exact:true}).waitFor();
  assert.ok(await addClock.isDisabled(),'Cannot duplicate main clock');
  for(const [query,zone] of [['New York','America/New_York'],['Dar es Salaam','Africa/Dar_es_Salaam'],['Tokyo','Asia/Tokyo'],['UTC','UTC']]){
    await chooseZone(query,zone);
    await addClock.click();
    await clockPage.locator('[data-testid="clock-comparison"][data-clock-zone="'+zone+'"]').waitFor();
    assert.ok(await addClock.isDisabled(),'Cannot duplicate comparison clock');
  }
  await verifyClockCards('24',5);
  await chooseZone('London','Europe/London');
  assert.ok(await addClock.isDisabled(),'Four comparison clock cap');
  await clockPage.getByRole('button',{name:'Remove New York clock',exact:true}).click();
  await addClock.click();
  await clockPage.locator('[data-testid="clock-comparison"][data-clock-zone="Europe/London"]').waitFor();
  await clockPage.getByText('12-hour',{exact:true}).click();
  assert.ok(await clockPage.getByRole('radio',{name:'12-hour',exact:true}).isChecked());
  const priorEpoch=await verifyClockCards('12',5);
  await clockPage.waitForFunction(previous=>Number(document.querySelector('[data-testid="clock-primary"]').getAttribute('data-clock-epoch'))>previous,priorEpoch);
  await verifyClockCards('12',5);
  if(context===mobile){
    const layout=await clockPage.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    assert.ok(layout.scroll<=layout.width+4,'Multi-clock layout overflows mobile viewport');
  }
  await clockPage.getByRole('button',{name:'Use my local time',exact:true}).click();
  await clockPage.locator('[data-testid="clock-primary"][data-clock-zone="'+initialZone+'"]').waitFor();
  await clockPage.getByRole('button',{name:'Reset clocks',exact:true}).click();
  assert.equal(await clockPage.getByTestId('clock-comparison').count(),0);
  assert.ok(await clockPage.getByRole('radio',{name:'24-hour',exact:true}).isChecked());
  await verifyClockCards('24',1);
  await clockPage.close();
 }
 console.log('Live world clock passed desktop and mobile: local detection, worldwide search, 12/24 hour digital and analog sync, non-hour offset, add/remove, cap, live ticks and reset');
 const page=await desktop.newPage();
 const runtimeErrors=[];
 page.on('pageerror',e=>runtimeErrors.push(e.message));
 async function tool(slug) {
   await page.goto(BASE+'/tools/'+slug,{waitUntil:'domcontentloaded'});
   await page.getByTestId('habari-interactive-tool').waitFor({state:'visible'});
 }
 async function qrRead(expected) {
   const img=page.getByRole('img',{name:/Generated QR code/});
   await img.waitFor({state:'visible'});
   const href=await page.getByRole('link',{name:'Download QR PNG'}).getAttribute('href');
   assert.ok(href?.startsWith('data:image/png;base64,'));
   const png=PNG.sync.read(Buffer.from(href.split(',')[1],'base64'));
   const decoded=jsQR(new Uint8ClampedArray(png.data),png.width,png.height);
   assert.equal(decoded?.data,expected,'QR scanner should recover expected payload');
   return png;
 }
 await tool('qr-code-generator');
 let png=await qrRead('https://habari.uk');
 assert.equal(png.width,384);assert.equal(png.height,384);
 assert.equal(await page.getByLabel('Name color').isEnabled(),false);
 assert.ok(png.data.every((channel,i)=>i%4===3?channel===255:(channel===0||channel===255)),'Unnamed QR must contain only black and white pixels');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('HABARI Studio');
 await page.getByRole('img',{name:'Generated QR code with name: HABARI Studio',exact:true}).waitFor();
 png=await qrRead('https://habari.uk');
 assert.equal(png.width,384);assert.equal(png.height,384);
 assert.equal(await page.getByLabel('Error correction').inputValue(),'H');
 assert.equal(await page.getByLabel('Error correction').isEnabled(),false);
 const decodedNamed=jsQR(new Uint8ClampedArray(png.data),png.width,png.height);
 const namedMatrix=QRCode.create('https://habari.uk',{version:decodedNamed.version,errorCorrectionLevel:'H'}).modules;
 const namedCell=Math.floor(png.width/(namedMatrix.size+8)),namedOffset=Math.floor((png.width-namedMatrix.size*namedCell)/2);
 let changed=0;
 for(let r=0;r<namedMatrix.size;r++)for(let c=0;c<namedMatrix.size;c++){
  const x=namedOffset+c*namedCell+Math.floor(namedCell/2),y=namedOffset+r*namedCell+Math.floor(namedCell/2);
  const pixel=(y*png.width+x)*4;
  const dark=(png.data[pixel]+png.data[pixel+1]+png.data[pixel+2])/3<160;
  if(dark!==Boolean(namedMatrix.get(r,c))){
   changed++;
   assert.ok(Math.abs(r-(namedMatrix.size-1)/2)<=Math.ceil(namedMatrix.size*.17/2)&&Math.abs(c-(namedMatrix.size-1)/2)<=Math.ceil(namedMatrix.size*.43/2),'Name modifications must be confined to center');
   assert.equal(namedMatrix.reservedBit[r*namedMatrix.size+c],0,'Centered name must not overwrite functional modules');
  }
 }
 assert.ok(changed>0,'Printed name must visibly modify the center of the QR matrix');
 assert.equal(await page.getByLabel('Foreground color').count(),0);
 assert.equal(await page.getByLabel('Background color').count(),0);
 assert.equal(await page.getByLabel('Name color').inputValue(),'#2563eb');
 function verifyNameColor(png,r,g,b){
  let colored=0,solid=0;
  for(let y=0;y<png.height;y++)for(let x=0;x<png.width;x++){
   const i=(y*png.width+x)*4,red=png.data[i],green=png.data[i+1],blue=png.data[i+2];
   if(red!==green||red!==blue){
    colored++;if(red===r&&green===g&&blue===b)solid++;
    assert.ok(Math.abs(x-png.width/2)<png.width*.23&&Math.abs(y-png.height/2)<png.height*.10,'Only central name pixels may have color');
   }else if(Math.abs(x-png.width/2)>=png.width*.23||Math.abs(y-png.height/2)>=png.height*.10)assert.ok(red===0||red===255,'QR pattern outside name must stay pure black and white');
  }
  assert.ok(colored>0&&solid>0,'Name must contain chosen color');
 }
 verifyNameColor(png,37,99,235);
 await page.getByLabel('Name color').fill('#b91c1c');
 png=await qrRead('https://habari.uk');verifyNameColor(png,185,28,28);
 await page.getByLabel('PNG size').selectOption('256');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('HABARI');
 png=await qrRead('https://habari.uk');assert.equal(png.width,256);assert.equal(png.height,256);
 await page.getByLabel('PNG size').selectOption('512');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('Ocean View Property Services');
 png=await qrRead('https://habari.uk');assert.equal(png.width,512);assert.equal(png.height,512);
 await page.getByLabel('PNG size').selectOption('384');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('HABARI Studio');
 assert.equal(await page.locator('input[type="file"]').count(),0,'QR generator must not offer photo, logo or PDF uploads');
 await page.getByLabel('Name color').fill('#ffffff');
 await page.getByText('Choose a darker name color for strong contrast against white.',{exact:true}).waitFor();
 assert.equal(await page.getByRole('link',{name:'Download QR PNG'}).count(),0);
 await page.getByLabel('Name color').fill('#2563eb');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('HABARI');
 await page.getByLabel('QR code type').selectOption('text');
 await page.getByLabel('Text',{exact:true}).fill('Original sample text');
 await qrRead('Original sample text');
 await page.getByLabel('QR code type').selectOption('wifi');
 await page.getByLabel('Network name (SSID)').fill('Guest');
 await page.getByLabel('Wi-Fi password',{exact:true}).fill('sample123');
 await qrRead('WIFI:T:WPA;S:Guest;P:sample123;;');
 await page.getByLabel('QR code type').selectOption('whatsapp');
 await page.getByLabel('WhatsApp phone number with country code').fill('+1 202 555 0100');
 assert.equal(await page.getByLabel('Prefilled message (optional)').count(),0,'WhatsApp QR must not offer a prefilled message');
 assert.equal(await page.locator('textarea').count(),0,'WhatsApp QR accepts the phone number only');
 await qrRead('https://wa.me/12025550100');
 await page.getByLabel('QR code type').selectOption('contact');
 await page.getByLabel('First name',{exact:true}).fill('Sam');
 await page.getByLabel('Last name',{exact:true}).fill('Example');
 await page.getByLabel('Company (optional)',{exact:true}).fill('Habari');
 await qrRead('BEGIN:VCARD\r\nVERSION:3.0\r\nN:Example;Sam;;;\r\nFN:Sam Example\r\nORG:Habari\r\nEND:VCARD');
 console.log('All five QR payloads, colored names on black-and-white square PNG, no file uploads, and name contrast rejection decoded or verified');
 await tool('mortgage-calculator');
 await page.getByText('$1,838.92',{exact:true}).waitFor();
 await page.getByLabel('Down payment',{exact:true}).fill('30000');
 await page.getByText('$1,838.92',{exact:true}).waitFor({state:'hidden'});
 await page.getByRole('button',{name:'Reset example'}).click();
 await page.getByText('$1,838.92',{exact:true}).waitFor();
 await tool('gpa-calculator');
 await page.getByText('3.50 / 4.00',{exact:true}).waitFor();
 await page.getByRole('combobox',{name:'Grade for course 2',exact:true}).selectOption('A');
 await page.getByText('4.00 / 4.00',{exact:true}).waitFor();
 // Follow task-based links in the production SPA, then use the browser history.
 await tool('english-vocabulary-quiz');
 await page.getByRole('navigation',{name:'Continue this workflow'}).getByRole('link',{name:'Flashcard Study Tool',exact:true}).click();
 await page.waitForURL(BASE+'/tools/flashcard-study');
 await page.getByTestId('habari-interactive-tool').waitFor();
 await page.getByRole('navigation',{name:'Continue this workflow'}).getByRole('link',{name:'View collection'}).click();
 await page.waitForURL(BASE+'/tools?workflow=study');
 await page.getByRole('link',{name:/English Vocabulary Quiz/}).first().waitFor();
 assert.equal(await page.getByRole('link',{name:/QR Code Generator/}).count(),0,'Study collection must not contain unrelated QR tool');
 await page.goBack();await page.getByTestId('habari-interactive-tool').waitFor();
 await page.goto(BASE+'/tools/chatgpt',{waitUntil:'domcontentloaded'});
 const aiNav=page.getByRole('navigation',{name:'Related guides and free tools'});
 await aiNav.getByRole('link',{name:'AI Prompt Builder',exact:true}).click();
 await page.waitForURL(BASE+'/tools/ai-prompt-builder');
 await page.getByTestId('habari-interactive-tool').waitFor();
 console.log('Workflow navigation, deep-linked task filters, browser back and AI-to-utility links passed');
 await tool('english-vocabulary-quiz');
 assert.equal(await page.getByRole('button',{name:'Advanced',exact:true}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Expert',exact:true}).click();
 await page.getByLabel('Questions per round').selectOption('20');
 await page.getByRole('heading',{name:'Question 1 of 20',exact:true}).waitFor();
 await page.getByLabel('Questions per round').selectOption('10');
 const originalVocabulary=readFileSync('src/lib/everydayPlus.ts','utf8');
 const vocabRows=new Map(originalVocabulary.split('\n').filter(line=>line.trim().startsWith('["')&&line.trim().endsWith('],')).map(line=>JSON.parse(line.trim().slice(0,-1))).map(row=>[row[0],row]));
 for(let i=0;i<10;i++){
   await page.getByRole('heading',{name:'Question '+(i+1)+' of 10',exact:true}).waitFor();
   const prompt=await page.getByTestId('vocab-question').innerText();
   const entry=vocabRows.get(prompt);assert.ok(entry,'Expert question comes from original bank');
   await page.getByTestId('vocab-option').getByText(entry[i===0?2:1],{exact:true}).click();
   await page.getByRole('button',{name:i===9?'See score':'Next question',exact:true}).click();
 }
 await page.getByText('90%',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Practice missed questions'}).click();
 await page.getByRole('heading',{name:'Question 1 of 1',exact:true}).waitFor();
 const reviewPrompt=await page.getByTestId('vocab-question').innerText();
 await page.getByTestId('vocab-option').getByText(vocabRows.get(reviewPrompt)[1],{exact:true}).click();
 await page.getByRole('button',{name:'See score',exact:true}).click();
 await page.getByText('100%',{exact:true}).waitFor();
 console.log('Expert vocabulary default/levels, 10/20 rounds, score and missed-question retry passed');
 await tool('math-practice');
 const mathSource=ts.transpileModule(readFileSync('src/lib/mathChallenge.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText;
 const math=await import('data:text/javascript;base64,'+Buffer.from(mathSource).toString('base64'));
 const mathAnswers=new Map();
 for(let level=0;level<7;level++)for(let kind=0;kind<5;kind++)for(let n=2;n<=17;n++)for(let m=2;m<=7;m++){
   const q=math.makeChallengeQuestion(level,kind,n,m);mathAnswers.set(q.prompt,q.answer);
 }
 await page.getByTestId('math-level').waitFor();
 assert.equal(await page.getByTestId('math-level').innerText(),'Level 1 — Beginner');
 assert.ok(await page.getByRole('button',{name:'Level 2 — Easy (locked)',exact:true}).isDisabled());
 await page.getByRole('button',{name:'Start challenge',exact:true}).click();
 async function mathRound(score){
   for(let i=0;i<10;i++){
     await page.getByRole('heading',{name:'Question '+(i+1)+' of 10',exact:true}).waitFor();
     const prompt=await page.getByTestId('math-question').innerText();
     const expected=mathAnswers.get(prompt);assert.notEqual(expected,undefined,prompt);
     if(await page.getByTestId('math-option').count()){
       const options=await page.getByTestId('math-option').allTextContents();
       const value=i<score?expected:options.map(Number).find(n=>n!==expected);
       await page.getByRole('button',{name:String(value),exact:true}).click();
     }else{
       await page.getByLabel('Your answer',{exact:true}).fill(String(i<score?expected:expected+100));
       await page.getByRole('button',{name:'Check answer',exact:true}).click();
     }
     await page.getByRole('button',{name:i===9?'See results':'Next question',exact:true}).click();
   }
   assert.equal(await page.getByTestId('math-score').innerText(),score+'/10');
 }
 await mathRound(4);
 await page.getByRole('heading',{name:'Keep practising',exact:true}).waitFor();
 assert.ok(await page.getByRole('button',{name:'Level 2 — Easy (locked)',exact:true}).isDisabled());
 await page.getByRole('button',{name:'Try this level again',exact:true}).click();
 await mathRound(5);
 await page.getByRole('heading',{name:'Next level unlocked!',exact:true}).waitFor();
 await page.getByRole('button',{name:'Next challenge',exact:true}).click();
 assert.equal(await page.getByTestId('math-level').innerText(),'Level 2 — Easy');
 await page.reload();await page.getByTestId('habari-interactive-tool').waitFor();
 assert.equal(await page.getByTestId('math-level').innerText(),'Level 2 — Easy');
 await page.getByRole('button',{name:'Arithmetic practice',exact:true}).click();
 await page.getByRole('button',{name:'Start practice',exact:true}).click();
 await page.getByLabel('Your answer',{exact:true}).waitFor();
 console.log('Adaptive math browser flow: 4/10 retry, 5/10 advancement, local progress and legacy arithmetic passed');
 await tool('flashcard-study');
 await page.getByText('0 cards ready',{exact:true}).waitFor();
 await page.getByText('Your deck is empty',{exact:true}).waitFor();
 assert.ok(await page.getByRole('button',{name:'Start studying',exact:true}).isDisabled());
 await page.getByRole('button',{name:'Paste list',exact:true}).click();
 assert.equal(await page.getByLabel('Your flashcard deck',{exact:true}).inputValue(),'');
 await page.getByRole('button',{name:'Add cards',exact:true}).click();
 await page.getByRole('button',{name:'Load vocabulary deck (12)',exact:true}).click();
 await page.getByText('12 cards ready',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Clear draft',exact:true}).click();
 for(const [front,back] of [['Sample question one','First answer'],['Sample question two','Second answer']]){
   await page.getByLabel('Question or term',{exact:true}).fill(front);
   await page.getByLabel('Answer or definition',{exact:true}).fill(back);
   await page.getByRole('button',{name:'Add card',exact:true}).click();
 }
 await page.getByText('2 cards ready',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Save deck on this device',exact:true}).click();
 await page.getByText('Deck saved in this browser.',{exact:true}).waitFor();
 await page.reload();await page.getByTestId('habari-interactive-tool').waitFor();
 await page.getByText('2 cards ready',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Start studying',exact:true}).click();
 assert.equal(await page.getByTestId('flashcard-text').innerText(),'Sample question one');
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click();
 assert.equal(await page.getByTestId('flashcard-text').innerText(),'First answer');
 await page.getByRole('button',{name:'Study again',exact:true}).click();
 assert.equal(await page.getByTestId('flashcard-text').innerText(),'Sample question two');
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click();
 await page.getByRole('button',{name:'I knew it',exact:true}).click();
 assert.equal(await page.getByTestId('flashcard-text').innerText(),'Sample question one');
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click();
 await page.getByRole('button',{name:'I knew it',exact:true}).click();
 await page.getByRole('heading',{name:'Deck completed',exact:true}).waitFor();
 await page.getByRole('button',{name:'Edit deck',exact:true}).click();
 await page.getByRole('button',{name:'Remove saved deck',exact:true}).click();
 await page.getByRole('button',{name:'Paste list',exact:true}).click();
 await page.getByLabel('Your flashcard deck',{exact:true}).fill('Paste question | Paste answer');
 await page.getByRole('button',{name:'Start studying',exact:true}).click();
 await page.getByText('Paste question',{exact:true}).waitFor();
 await page.reload();await page.getByTestId('habari-interactive-tool').waitFor();
 await page.getByText('0 cards ready',{exact:true}).waitFor();
 console.log('Flashcard visual builder, local save, reveal, retry, completion and paste list passed');
 await tool('online-notepad');
 await page.getByLabel('Your notes').fill('A temporary test note.');
 await page.getByRole('button',{name:'Save note on this device'}).click();
 await page.getByText('Note saved in this browser.',{exact:true}).waitFor();
 await page.reload();
 await page.getByTestId('habari-interactive-tool').waitFor();
 assert.equal(await page.getByLabel('Your notes').inputValue(),'A temporary test note.');
 await page.getByRole('button',{name:'Remove saved note'}).click();
 await page.getByRole('button',{name:'Clear open note'}).click();
 await page.reload();
 await page.getByTestId('habari-interactive-tool').waitFor();
 assert.equal(await page.getByLabel('Your notes').inputValue(),'');
 await tool('pdf-to-image-converter');
 const pdf=await PDFDocument.create(), font=await pdf.embedFont(StandardFonts.Helvetica);
 pdf.addPage([200,100]).drawText('HABARI test',{x:15,y:50,font,size:14});
 await page.getByLabel('Choose PDF').setInputFiles({name:'sample.pdf',mimeType:'application/pdf',buffer:Buffer.from(await pdf.save())});
 await page.getByRole('button',{name:'Convert selected page'}).click({timeout:20000});
 await page.getByRole('img',{name:'Converted PDF page preview'}).waitFor({timeout:20000});
 const pdfDownload=page.waitForEvent('download');
 await page.getByRole('button',{name:'Download image'}).click();
 assert.equal((await pdfDownload).suggestedFilename(),'habari-pdf-page-1.png');
 await tool('regex-tester');
 let workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Regular expression').fill('\\d+');
 await workspace.getByLabel('Test text').fill('One 123 and 456');
 await workspace.getByText('2 matches found.',{exact:true}).waitFor({timeout:10000});
 await workspace.getByLabel('Regular expression').fill('(?=.)');
 await workspace.getByRole('button',{name:'u',exact:true}).click();
 await workspace.getByLabel('Test text').fill('😀x');
 await workspace.getByText('2 matches found.',{exact:true}).waitFor();
 await workspace.getByText('at index 2',{exact:true}).waitFor();
 await workspace.getByLabel('Regular expression').fill('^(a+)+$');
 await workspace.getByLabel('Test text').fill('a'.repeat(1500)+'!');
 await workspace.getByText(/This pattern took too long/).waitFor({timeout:10000});
 await workspace.getByRole('button',{name:'Clear all'}).click();
 await workspace.getByLabel('Regular expression').fill('cat');
 await workspace.getByLabel('Test text').fill('cat dog cat');
 await workspace.getByText('2 matches found.',{exact:true}).waitFor({timeout:10000});
 console.log('Regex worker Unicode matches, timeout and recovery passed');
 await tool('text-diff-checker');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Original text').fill('alpha\nbeta\ngamma');
 await workspace.getByLabel('Changed text').fill('alpha\nnew\nbeta\ngamma');
 await workspace.getByText('+1 added',{exact:true}).waitFor();
 await workspace.getByText('-0 removed',{exact:true}).waitFor();
 await workspace.getByLabel('Changed text').fill('x\n'.repeat(1201));
 await workspace.getByText(/Use up to 1,200 lines/).waitFor();
 await tool('age-calculator');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Date of birth').fill('2000-02-29');
 await workspace.getByLabel('Calculate age on').fill('2026-02-28');
 await workspace.getByText('26 years, 0 months, 0 days',{exact:true}).waitFor();
 await workspace.getByText('Today!',{exact:true}).waitFor();
 await tool('json-formatter');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('JSON input').fill('{"id":9007199254740993}');
 await workspace.getByText(/exceeds the safe JavaScript/).waitFor();
 await workspace.getByLabel('JSON input').fill('{"id":"9007199254740993"}');
 await workspace.getByRole('button',{name:'Minify'}).click();
 await workspace.locator('pre').filter({hasText:'{"id":"9007199254740993"}'}).waitFor();
 await tool('base64-encoder-decoder');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Decode',exact:true}).click();
 await workspace.getByLabel('Base64 to decode').fill('/w==');
 await workspace.getByText(/not valid UTF-8 text/).waitFor();
 await workspace.getByLabel('Base64 to decode').fill('SGVsbG8=');
 await workspace.getByText('Hello',{exact:true}).waitFor();
 await tool('random-number-generator');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Generate numbers'}).click();
 await workspace.getByRole('list',{name:'Generated numbers'}).waitFor();
 await workspace.getByLabel('Minimum').fill('7');
 assert.equal(await workspace.getByRole('list',{name:'Generated numbers'}).count(),0);
 await tool('uuid-generator');
 workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('How many UUIDs?').fill('1.5');
 await workspace.getByText('Enter a whole number from 1 to 100.',{exact:true}).waitFor();
 assert.equal(await workspace.getByRole('button',{name:'Generate',exact:true}).isEnabled(),false);
 await workspace.getByLabel('How many UUIDs?').fill('3');
 await workspace.getByRole('button',{name:'Generate',exact:true}).click();
 assert.equal(await workspace.locator('li').count(),3);
 console.log('Text diff, leap-day age, JSON precision, Base64, random and UUID interactions passed');
 // URL filters must survive browser history/reloads and never silently revert tabs.
 await page.goto(BASE+'/tools?workflow=study');
 await page.getByRole('link',{name:/English Vocabulary Quiz/}).waitFor();
 await page.getByRole('tab',{name:/AI Tools/}).click();
 await page.waitForURL(BASE+'/tools?tab=ai');
 await page.getByRole('tab',{name:/AI Tools/}).waitFor();
 await page.reload();
 assert.equal(await page.getByRole('tab',{name:/AI Tools/}).getAttribute('aria-selected'),'true');
 await page.getByRole('button',{name:/^Writing\s*\d+$/}).click();
 await page.waitForURL(/category=Writing/);
 await page.getByRole('link',{name:/Grammarly/}).waitFor();
 await page.goBack();
 await page.waitForURL(BASE+'/tools?tab=ai');
 await page.goBack();
 await page.waitForURL(BASE+'/tools?workflow=study');
 await page.getByRole('link',{name:/English Vocabulary Quiz/}).waitFor();
 await page.getByRole('tab',{name:/Creative AI/}).click();
 await page.waitForURL(BASE+'/tools?tab=creative');
 await page.getByRole('link',{name:/ComfyUI/}).first().waitFor({timeout:15000});
 await page.goto(BASE+'/tools?category=not-a-valid-category');
 await page.getByRole('link',{name:/QR Code Generator/}).waitFor();
 console.log('Directory filters, reload, history, creative lazy loading and invalid category recovery passed');


 await tool('chess');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Opponent').selectOption('local');
 await workspace.getByRole('button',{name:'e2 White pawn',exact:true}).click();
 await workspace.getByRole('button',{name:'e4 empty',exact:true}).click();
 await workspace.getByRole('button',{name:'e4 White pawn',exact:true}).waitFor();
 await workspace.getByText('Black to move',{exact:true}).waitFor();
 await workspace.getByRole('button',{name:'Undo move'}).click();
 await workspace.getByRole('button',{name:'e2 White pawn',exact:true}).waitFor();
 await tool('chase-game');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Move right'}).click();
 assert.equal(await workspace.getByLabel('Chase arena, use arrow keys').locator('[aria-label="Player"]').count(),1);
 await workspace.getByRole('button',{name:'New game'}).click();
 await tool('tic-tac-toe');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Opponent').selectOption('local');
 for(const i of [1,4,2,5,3])await workspace.getByRole('button',{name:'Square '+i+', empty'}).click();
 await workspace.getByText('X wins!',{exact:true}).waitFor();
 await tool('four-in-a-row');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Opponent').selectOption('local');
 for(const col of [1,2,1,2,1,2,1])await workspace.getByRole('button',{name:'Drop in column '+col,exact:true}).click();
 await workspace.getByText('Amber wins!',{exact:true}).waitFor();
 await tool('sliding-puzzle');workspace=page.getByTestId('habari-interactive-tool');
 const tiles=workspace.getByRole('group',{name:'Sliding puzzle'}).getByRole('button');
 const labels=await tiles.evaluateAll(buttons=>buttons.map(b=>b.getAttribute('aria-label')));
 const blank=labels.indexOf('Empty square');assert.ok(blank>=0);
 await tiles.nth(blank%4===0?blank+1:blank-1).click();
 await workspace.getByText('1 move',{exact:true}).waitFor();
 await tool('minefield-puzzle');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Cell 1, covered',exact:true}).click();
 await workspace.getByRole('button',{name:'Cell 1, 0 nearby mines',exact:true}).waitFor();
 await tool('trail-garden');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Start new game'}).click();
 await workspace.getByRole('button',{name:'Pause',exact:true}).click();
 await workspace.getByText('Paused / ready',{exact:true}).waitFor();
 await tool('reaction-test');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:/Start reaction test/}).click();
 await workspace.getByRole('button',{name:/Wait for green/}).click();
 await workspace.getByText('Too soon!',{exact:true}).waitFor();
 await tool('choice-wheel');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Choices, one per line').fill('Alpha\nBeta');
 await workspace.getByRole('button',{name:'Spin the wheel'}).click();
 await workspace.getByRole('status').getByText(/^(Alpha|Beta)$/).waitFor();
 await tool('stopwatch');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByRole('button',{name:'Start',exact:true}).click();
 await workspace.getByRole('button',{name:'Record lap'}).click();
 await workspace.getByRole('list',{name:'Recorded laps'}).getByText('Lap 1').waitFor();
 await workspace.getByRole('button',{name:'Pause',exact:true}).click();
 await tool('countdown-timer');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Minutes',{exact:true}).fill('0');
 await workspace.getByLabel('Seconds',{exact:true}).fill('1');
 await workspace.getByRole('button',{name:'Start',exact:true}).click();
 await workspace.getByText('Time is up!',{exact:true}).waitFor({timeout:10000});
 await tool('work-hours-calculator');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByText('7 h 30 min',{exact:true}).waitFor();
 await workspace.getByLabel('Start time').fill('22:00');
 await workspace.getByLabel('End time').fill('06:00');
 await workspace.getByText('7.50 decimal hours · crosses midnight',{exact:true}).waitFor();
 await tool('line-sorter');workspace=page.getByTestId('habari-interactive-tool');
 assert.equal(await workspace.getByLabel('Sorted lines').inputValue(),'Apple\nBanana\nCherry');
 await tool('compound-growth-calculator');workspace=page.getByTestId('habari-interactive-tool');
 await workspace.getByLabel('Assumed annual return (%)').fill('0');
 await workspace.getByLabel('Years',{exact:true}).fill('1');
 await workspace.getByText('$2,200.00',{exact:true}).first().waitFor();
 console.log('All eight games and six new free tools passed interaction checks');

 assert.deepEqual(runtimeErrors,[],'Tool interaction runtime errors');
 console.log('Mortgage, GPA, notepad local save/remove and PDF-to-PNG browser interactions passed');
 await page.close();
 const navigation=await mobile.newPage();
 await navigation.goto(BASE);
 await navigation.getByRole('button',{name:'Open menu'}).click();
 await navigation.keyboard.press('Escape');
 await navigation.getByRole('button',{name:'Open menu'}).waitFor();
 await navigation.getByRole('button',{name:'Open menu'}).click();
 await navigation.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'All tools'}).click();
 await navigation.getByRole('heading',{name:'Discover tools. Create what’s next.'}).waitFor();
 await navigation.getByRole('searchbox',{name:'Search the collection'}).fill('QR Code Generator');
 await navigation.getByRole('link',{name:/QR Code Generator/}).click();
 await navigation.getByTestId('habari-interactive-tool').waitFor();
 await navigation.getByLabel('Company or personal name (optional)',{exact:true}).fill('Mobile name');
 await navigation.getByRole('img',{name:'Generated QR code with name: Mobile name'}).waitFor();
 console.log('Mobile menu, tool directory search and navigation passed');
 await navigation.goto(BASE+'/tools/habit-tracker');
 await navigation.getByTestId('habari-interactive-tool').waitFor();
 await navigation.getByLabel('New habit',{exact:true}).fill('Sample walk');
 await navigation.getByRole('button',{name:'Add habit'}).click();
 const habitCheck=navigation.getByRole('button',{name:/Sample walk, Mon/});
 await habitCheck.click();
 assert.equal(await habitCheck.getAttribute('aria-pressed'),'true');
 const mobileHabitLayout=await navigation.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,tableWidth:document.querySelector('[aria-label="Weekly habit table"]')?.clientWidth}));
 assert.ok(mobileHabitLayout.scroll<=mobileHabitLayout.width+4 && mobileHabitLayout.tableWidth<=mobileHabitLayout.width,'Populated habit table must not extend beyond the mobile viewport');
 console.log('Mobile habit tracking and contained table passed');
 await navigation.goto(BASE+'/tools/math-practice');
 await navigation.getByTestId('habari-interactive-tool').waitFor();
 await navigation.getByRole('button',{name:'Start challenge',exact:true}).click();
 await navigation.getByTestId('math-question').waitFor();
 const mobileMathLayout=await navigation.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(mobileMathLayout.scroll<=mobileMathLayout.width+4,'Adaptive math fits mobile');
 await navigation.goto(BASE+'/tools/flashcard-study');
 await navigation.getByTestId('habari-interactive-tool').waitFor();
 await navigation.getByText('0 cards ready',{exact:true}).waitFor();
 await navigation.getByRole('button',{name:'Load vocabulary deck (12)',exact:true}).click();
 await navigation.getByRole('button',{name:'Start studying',exact:true}).click();
 await navigation.getByRole('button',{name:'Reveal answer',exact:true}).click();
 await navigation.getByRole('button',{name:'Study again',exact:true}).waitFor();
 const flashLayout=await navigation.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(flashLayout.scroll<=flashLayout.width+4,'Revealed mobile flashcard fits viewport');
 await navigation.goto(BASE+'/tools/english-vocabulary-quiz');
 await navigation.getByTestId('habari-interactive-tool').waitFor();
 await navigation.getByRole('button',{name:'Expert',exact:true}).click();
 await navigation.getByTestId('vocab-option').first().click();
 await navigation.getByRole('button',{name:'Next question',exact:true}).waitFor();
 const vocabularyLayout=await navigation.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(vocabularyLayout.scroll<=vocabularyLayout.width+4,'Answered mobile vocabulary question fits viewport');
 // Exercise narrow phones and tablet widths after interactions, not only initial render.
 await navigation.setViewportSize({width:320,height:740});
 await navigation.goto(BASE+'/tools/chess');
 let gameWorkspace=navigation.getByTestId('habari-interactive-tool');
 await gameWorkspace.getByLabel('Opponent').selectOption('local');
 await gameWorkspace.getByRole('button',{name:'e2 White pawn',exact:true}).tap();
 await gameWorkspace.getByRole('button',{name:'e4 empty',exact:true}).tap();
 await gameWorkspace.getByRole('button',{name:'e4 White pawn',exact:true}).waitFor();
 const checkViewport=async (p,label)=>{const layout=await p.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(layout.scroll<=layout.width+4,label+' overflows '+layout.scroll+' > '+layout.width);};
 await checkViewport(navigation,'Chess on narrow phone');
 await navigation.goto(BASE+'/tools/chase-game');
 gameWorkspace=navigation.getByTestId('habari-interactive-tool');
 await gameWorkspace.getByRole('button',{name:'Move right'}).tap();
 await gameWorkspace.getByRole('button',{name:'Move down'}).tap();
 await checkViewport(navigation,'Chase on narrow phone');
 await navigation.goto(BASE+'/tools/trail-garden');
 gameWorkspace=navigation.getByTestId('habari-interactive-tool');
 assert.equal(await gameWorkspace.getByRole('button',{name:'Resume',exact:true}).isEnabled(),false);
 await gameWorkspace.getByRole('button',{name:'Start new game'}).tap();
 await gameWorkspace.getByRole('button',{name:'Pause',exact:true}).tap();
 await gameWorkspace.getByRole('button',{name:'Resume',exact:true}).waitFor();
 await checkViewport(navigation,'Trail garden on narrow phone');
 await navigation.goto(BASE+'/tools/stopwatch');
 gameWorkspace=navigation.getByTestId('habari-interactive-tool');
 await gameWorkspace.getByText('00:00:00.0',{exact:true}).waitFor();
 await gameWorkspace.getByRole('button',{name:'Start',exact:true}).tap();
 await gameWorkspace.getByRole('button',{name:'Record lap'}).tap();
 await gameWorkspace.getByRole('button',{name:'Pause',exact:true}).tap();
 await checkViewport(navigation,'Stopwatch with lap on narrow phone');
 await navigation.goto(BASE+'/tools/compound-growth-calculator');
 gameWorkspace=navigation.getByTestId('habari-interactive-tool');
 await gameWorkspace.getByLabel('Initial balance ($)',{exact:true}).fill('100000000');
 await gameWorkspace.getByLabel('Monthly contribution ($)',{exact:true}).fill('1000000');
 await gameWorkspace.getByLabel('Assumed annual return (%)').fill('50');
 await gameWorkspace.getByLabel('Years',{exact:true}).fill('50');
 await gameWorkspace.getByText(/Projected balances must stay at or below/).waitFor();
 await checkViewport(navigation,'Compound projection on narrow phone');
 for(const width of [320,768,1280]){
  await navigation.setViewportSize({width,height:820});
  await navigation.goto(BASE+'/tools?workflow=games');
  await navigation.getByRole('link',{name:/Chess Play classic chess/}).waitFor();
  await checkViewport(navigation,'Free games directory at '+width);
 }
 console.log('Small-phone gameplay, timers, projection validation, and 320/768/1280px directory layout passed');
 console.log('Mobile vocabulary and flashcard interactions passed');
 await mobile.close();await desktop.close();
} finally {
 await browser?.close();
 server.kill();
}
