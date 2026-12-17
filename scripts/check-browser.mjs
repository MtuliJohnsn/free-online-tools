import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import pngjs from 'pngjs';
import { PDFDocument, StandardFonts } from 'pdf-lib';
const { PNG }=pngjs;
const BASE='http://127.0.0.1:4173';
const directory=readFileSync('src/data/tools.ts','utf8');
const tools=[...directory.matchAll(/\bslug:\s*['"]([a-z0-9-]+)['"],[\s\S]*?\bcategory:\s*['"]([a-z]+)['"]/g)].map(m=>({path:'/tools/'+m[1],category:m[2]}));
const utilities=tools.filter(tool=>tool.category!=='ai').map(tool=>tool.path);
assert.equal(utilities.length,68);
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
 await tool('flashcard-study');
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
 assert.deepEqual(runtimeErrors,[],'Tool interaction runtime errors');
 console.log('Mortgage, GPA, notepad local save/remove and PDF-to-PNG browser interactions passed');
 await page.close();
 const navigation=await mobile.newPage();
 await navigation.goto(BASE);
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
 await navigation.goto(BASE+'/tools/flashcard-study');
 await navigation.getByTestId('habari-interactive-tool').waitFor();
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
 console.log('Mobile vocabulary and flashcard interactions passed');
 await mobile.close();await desktop.close();
} finally {
 await browser?.close();
 server.kill();
}
