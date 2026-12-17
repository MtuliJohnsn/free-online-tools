import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright';
import jsQR from 'jsqr';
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
   checked.push(path);
  }
  await page.close();
 }
 await audit(mobile,[...mainRoutes,...utilities],true);
 await audit(desktop,[...mainRoutes,...utilities]);
 console.log('Browser page render checks passed:',checked.length,'page/viewport combinations;',utilities.length,'utilities at mobile and desktop widths');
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
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('HABARI Studio');
 await page.getByRole('img',{name:'Generated QR code with name: HABARI Studio',exact:true}).waitFor();
 png=await qrRead('https://habari.uk');
 assert.equal(png.width,384);assert.ok(png.height>384);
 assert.ok(png.data.subarray(384*384*4).some((channel,i)=>i%4!==3&&channel<128),'The downloaded caption contains visible text');
 const logo=new PNG({width:32,height:32});
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){const i=(y*32+x)*4;logo.data.set(x>7&&x<24&&y>7&&y<24?[15,47,88,255]:[255,255,255,255],i);}
 await page.getByLabel('Business logo (optional)',{exact:true}).setInputFiles({name:'sample-logo.png',mimeType:'image/png',buffer:PNG.sync.write(logo)});
 await page.getByRole('button',{name:'Remove logo'}).waitFor();
 assert.equal(await page.getByLabel('Error correction').inputValue(),'H');
 await qrRead('https://habari.uk');
 await page.getByRole('button',{name:'Remove logo'}).click();
 await page.getByLabel('Foreground color').fill('#ffffff');
 await page.getByText('Choose a darker foreground and a lighter background with strong contrast.',{exact:true}).waitFor();
 assert.equal(await page.getByRole('link',{name:'Download QR PNG'}).count(),0);
 await page.getByLabel('Foreground color').fill('#000000');
 await page.getByLabel('Company or personal name (optional)',{exact:true}).fill('');
 await page.getByLabel('QR code type').selectOption('text');
 await page.getByLabel('Text',{exact:true}).fill('Original sample text');
 await qrRead('Original sample text');
 await page.getByLabel('QR code type').selectOption('wifi');
 await page.getByLabel('Network name (SSID)').fill('Guest');
 await page.getByLabel('Wi-Fi password',{exact:true}).fill('sample123');
 await qrRead('WIFI:T:WPA;S:Guest;P:sample123;;');
 await page.getByLabel('QR code type').selectOption('whatsapp');
 await page.getByLabel('WhatsApp phone number with country code').fill('+1 202 555 0100');
 await page.getByLabel('Prefilled message (optional)').fill('Hello!');
 await qrRead('https://wa.me/12025550100?text=Hello!');
 await page.getByLabel('QR code type').selectOption('contact');
 await page.getByLabel('First name',{exact:true}).fill('Sam');
 await page.getByLabel('Last name',{exact:true}).fill('Example');
 await page.getByLabel('Company (optional)',{exact:true}).fill('Habari');
 await qrRead('BEGIN:VCARD\r\nVERSION:3.0\r\nN:Example;Sam;;;\r\nFN:Sam Example\r\nORG:Habari\r\nEND:VCARD');
 console.log('All five QR payloads, caption in downloaded PNG, logo QR, and contrast rejection decoded or verified');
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
 await mobile.close();await desktop.close();
} finally {
 await browser?.close();
 server.kill();
}
