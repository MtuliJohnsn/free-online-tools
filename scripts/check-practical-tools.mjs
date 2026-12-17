import assert from 'node:assert/strict';
import { readFileSync,writeFileSync,mkdtempSync,rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
import QRCode from 'qrcode';
import { PDFDocument } from 'pdf-lib';
// Transpile the same pure functions used by the client. Keep temporary
// modules within the package root so Node can resolve the PDF dependency.
const temp=mkdtempSync(resolve('.practical-tests-'));
try {
 const compile=(path,filename)=>writeFileSync(resolve(temp,filename),ts.transpileModule(readFileSync(path,'utf8'), {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}}).outputText.replace("from './practicalTools'","from './practicalTools.mjs'"));
 compile('src/lib/practicalTools.ts','practicalTools.mjs');
 compile('src/lib/pdfTools.ts','pdfTools.mjs');
 compile('src/lib/expandedTools.ts','expandedTools.mjs');
 compile('src/lib/imagePdf.ts','imagePdf.mjs');
 compile('src/lib/engagementTools.ts','engagementTools.mjs');
 compile('src/lib/everydayTools.ts','everydayTools.mjs');
 compile('src/lib/propertyTools.ts','propertyTools.mjs');
 compile('src/lib/personalFinanceTools.ts','personalFinanceTools.mjs');
 compile('src/lib/everydayPlus.ts','everydayPlus.mjs');
 compile('src/lib/qrTools.ts','qrTools.mjs');
 const f=await import(pathToFileURL(resolve(temp,'practicalTools.mjs')).href);
 const {processPdfs}=await import(pathToFileURL(resolve(temp,'pdfTools.mjs')).href);
 const x=await import(pathToFileURL(resolve(temp,'expandedTools.mjs')).href);
 const {imagesToPdf,imagePageLayout}=await import(pathToFileURL(resolve(temp,'imagePdf.mjs')).href);
 const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' should equal '+b);
 // Invoices: discount is applied before tax.
 assert.deepEqual(f.calculateInvoice([{quantity:2,rate:50}],10,5),{amounts:[100],subtotal:100,discountAmount:10,taxable:90,taxAmount:4.5,total:94.5});
 assert.equal(f.calculateInvoice([{quantity:-1,rate:50}],0,0),null);
 assert.equal(f.calculateInvoice([{quantity:1,rate:5.99}],101,0),null);
 // Expenses, weekly pay, annual salary.
 const e=f.summarizeExpenses([{category:'Supplies',amount:45},{category:'Software',amount:25},{category:'Marketing',amount:80}],200);
 assert.equal(e.total,150);assert.equal(e.remaining,50);assert.equal(e.groups.Marketing,80);
 assert.equal(f.summarizeExpenses([{category:'Other',amount:-1}],10),null);
 const w=f.calculateWeeklyPay(20,45,40,1.5,52);
 assert.equal(w.weekly,950);assert.equal(w.overtime,150);assert.equal(w.annual,49400);
 assert.equal(f.calculateWeeklyPay(20,169,40,1.5,52),null);
 assert.equal(f.calculateWeeklyPay(20,40,40,1.5,0.5),null);
 approx(f.salaryEquivalent(52000,40,52).hourly,25);
 // Prompt, approximate token and cost calculations.
 assert.equal(f.makePrompt({role:'',task:'Summarize notes',context:'',format:'Bullets',constraints:'',checks:''}),'Task:\nSummarize notes\n\nDesired output:\nBullets');
 assert.equal(f.approximateTokens('abcdefghij',4),3);
 const a=f.estimateAiCost(1000,500,1,3,100);approx(a.perCall,.0025);approx(a.total,.25);
 assert.equal(f.estimateAiCost(1000,500,1,-3,100),null);
 const redacted=f.redactText('Email sample@example.com; URL https://example.com; IP 192.0.2.1; Project A+B',{email:true,url:true,ipv4:true,phone:false,custom:'A+B'});
 assert.equal(redacted.output,'Email [EMAIL]; URL [URL] IP [IP]; Project [CUSTOM]');
 assert.equal(redacted.counts.CUSTOM,1);
 const phoneOptions={email:true,url:true,ipv4:true,phone:true,custom:''};
 for(const phone of ['+1 (555) 123-4567','(555) 123-4567','555-123-4567','5551234567','+44 20 7946 0958']){
   const result=f.redactText('Call '+phone+'.',phoneOptions);
   assert.equal(result.output,'Call [PHONE].',phone);
   assert.equal(result.counts.PHONE,1);
 }
 assert.equal(f.redactText('Contact sample@example.com or +1 (555) 123-4567. Visit https://example.com for the sample project. Server: 192.0.2.1.',phoneOptions).output,'Contact [EMAIL] or [PHONE]. Visit [URL] for the sample project. Server: [IP].');
 // Unit conversions and quoted CSV.
 approx(f.convertUnit(5,'length','km','mi'),5000/1609.344);approx(f.convertUnit(32,'temperature','F','C'),0);
 assert.equal(f.convertUnit(-274,'temperature','C','F'),null);
 approx(f.convertUnit(1,'mass','lb','g'),453.59237);
 const csv=f.csvToJson('sku,name,notes\r\n001,"Coffee, ground","He said ""hi""\nnext line"');
 assert.deepEqual(csv,[{sku:'001',name:'Coffee, ground',notes:'He said "hi"\nnext line'}]);
 assert.deepEqual(f.csvToJson('a;b\n1;2',';'),[{a:'1',b:'2'}]);
 assert.throws(()=>f.csvToJson('a,a\n1,2'),/unique/);
 assert.throws(()=>f.csvToJson('a,b\n1'),/fields/);
 assert.throws(()=>f.csvToJson('a,b\n1,"bad'),/closing quote/);
 assert.equal(f.escapeCsvCell('=1+1'),'"\'=1+1"');
 // Image size and QR geometry.
 assert.deepEqual(f.fittedImageSize(3200,2400,1600),{width:1600,height:1200});
 assert.deepEqual(f.fittedImageSize(300,200,1600),{width:300,height:200});
 assert.equal(f.fittedImageSize(10000,10000,1600),null);
 const qr=QRCode.create('https://habari.uk',{errorCorrectionLevel:'M'});assert.ok(qr.modules.size>=21);
 assert.match(await QRCode.toDataURL('https://habari.uk',{width:384,margin:4}),/^data:image\/png;base64,/);
 // QR content modes, safe appearance and quiet zones on actual QR matrices.
 const q=await import(pathToFileURL(resolve(temp,'qrTools.mjs')).href);
 const qFields={...q.initialQrFields};
 assert.equal(q.makeQrPayload('website',qFields).value,'https://habari.uk');
 assert.ok(q.makeQrPayload('website',{...qFields,website:'javascript:alert(1)'}).error);
 assert.ok(q.makeQrPayload('website',{...qFields,website:'https://user:password@example.com'}).error);
 assert.equal(q.makeQrPayload('text',{...qFields,text:' hello\nworld '}).value,' hello\nworld ');
 assert.equal(q.makeQrPayload('wifi',{...qFields,ssid:'Cafe;East',wifiPassword:'P:a\\ss,word',hidden:true}).value,'WIFI:T:WPA;S:Cafe\\;East;P:P\\:a\\\\ss\\,word;H:true;;');
 assert.equal(q.makeQrPayload('wifi',{...qFields,ssid:'Guest',security:'nopass',wifiPassword:'ignored'}).value,'WIFI:T:nopass;S:Guest;;');
 assert.ok(q.makeQrPayload('wifi',{...qFields,ssid:'Private'}).error);
 assert.equal(q.makeQrPayload('whatsapp',{...qFields,whatsappPhone:'+1 (555) 123-4567'}).value,'https://wa.me/15551234567');
 assert.ok(q.makeQrPayload('whatsapp',{...qFields,whatsappPhone:'0123456789'}).error);
 const contact=q.makeQrPayload('contact',{...qFields,given:'Jane',family:'Doe',company:'A;B, Co',email:'jane@example.com',phone:'+15551234567'}).value;
 assert.equal(contact,'BEGIN:VCARD\r\nVERSION:3.0\r\nN:Doe;Jane;;;\r\nFN:Jane Doe\r\nORG:A\\;B\\, Co\r\nTEL;TYPE=CELL:+15551234567\r\nEMAIL;TYPE=INTERNET:jane@example.com\r\nEND:VCARD');
 assert.ok(q.makeQrPayload('contact',{...qFields,given:'Jane',email:'bad'}).error);
 assert.ok(q.makeQrPayload('text',{...qFields,text:'🙂'.repeat(400)}).error);
 assert.equal(q.qrColorsReadable('#000000','#ffffff'),true);
 assert.equal(q.qrColorsReadable('#2563eb','#ffffff'),true);
 assert.equal(q.qrColorsReadable('#b91c1c','#ffffff'),true);
 assert.equal(q.qrColorsReadable('#ffffff','#ffffff'),false);
 assert.equal(q.qrColorsReadable('#ffffff','#000000'),false);
 assert.equal(q.qrColorsReadable('#999999','#aaaaaa'),false);
 const measureCaption = (text,fontSize) => Array.from(text).length * fontSize * 0.62;
 assert.equal(q.normalizeQrCaption('  Habari   Company  '),'Habari Company');
 assert.equal(Array.from(q.normalizeQrCaption('🙂'.repeat(100))).length,80);
 const shortCaption=q.qrCenterLabelLayout('HABARI',117,45,measureCaption);
 assert.deepEqual(shortCaption.lines,['HABARI']);
 assert.equal(q.qrCenterLabelLayout('   ',117,45,measureCaption),null);
 const mediumCaption=q.qrCenterLabelLayout('HABARI Studio',117,45,measureCaption);
 assert.ok(mediumCaption&&mediumCaption.lines.length<=2);
 assert.equal(mediumCaption.lines.join(' '),'HABARI Studio');
 assert.equal(q.qrCenterLabelLayout('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.repeat(3),30,15,measureCaption),null);
 const reserved=new Uint8Array(33*33);
 const center=q.qrCenterPatch(33,reserved);
 assert.ok(center&&center.row*2+center.high===33&&center.col*2+center.wide===33);
 reserved[16*33+16]=1;
 assert.equal(q.qrCenterPatch(33,reserved),null);
 const matrixForName=QRCode.create('https://habari.uk',{version:4,errorCorrectionLevel:'H'}).modules;
 const patch=q.qrCenterPatch(matrixForName.size,matrixForName.reservedBit);
 assert.ok(patch);
 for(let row=patch.row;row<patch.row+patch.high;row++)for(let col=patch.col;col<patch.col+patch.wide;col++)assert.equal(matrixForName.reservedBit[row*matrixForName.size+col],0);
 for(const sample of ['https://habari.uk',contact,'WIFI:T:WPA;S:Guest;P:example;;','https://wa.me/15551234567','longer content '.repeat(30)]) {
   const m=QRCode.create(sample,{errorCorrectionLevel:'H'}).modules;
   const geom=q.qrGeometry(m.size,512);
   assert.ok(geom.offset>=4*geom.cell && 512-geom.offset-geom.span>=4*geom.cell);
   assert.match(await QRCode.toDataURL(sample,{width:512,margin:4,errorCorrectionLevel:'H'}),/^data:image\/png;base64,/);
 }
 // Build real synthetic PDFs and verify merge order, extraction and rotation.
 const doc=await PDFDocument.create();doc.addPage([100,150]);doc.addPage([200,300]);doc.addPage([300,450]);const bytes=await doc.save();
 const doc2=await PDFDocument.create();doc2.addPage([400,600]);const bytes2=await doc2.save();
 const merged=await processPdfs([bytes,bytes2],'merge');const mergedDoc=await PDFDocument.load(merged.bytes);assert.equal(merged.pages,4);assert.equal(mergedDoc.getPage(3).getWidth(),400);
 const extracted=await processPdfs([bytes],'extract','3,1');const extractedDoc=await PDFDocument.load(extracted.bytes);assert.equal(extracted.pages,2);assert.equal(extractedDoc.getPage(0).getWidth(),300);assert.equal(extractedDoc.getPage(1).getWidth(),100);
 const rotated=await processPdfs([bytes],'rotate','2',90);const rotatedDoc=await PDFDocument.load(rotated.bytes);assert.equal(rotatedDoc.getPage(1).getRotation().angle,90);assert.equal(rotatedDoc.getPage(0).getRotation().angle,0);
 await assert.rejects(()=>processPdfs([bytes],'extract','4'),/range/);
 assert.deepEqual(f.parsePdfPages('3,1-2,3',3),[2,0,1]);
 // Date ranges count UTC civil dates; start is included, end usually excluded.
 assert.deepEqual(x.dateDifference('2026-01-05','2026-01-12',false),{days:7,weekdays:5,weekendDays:2,weeks:1,remainingDays:0});
 assert.equal(x.dateDifference('2026-01-05','2026-01-12',true).weekdays,6);
 assert.equal(x.dateDifference('2024-02-28','2024-03-01',false).days,2);
 assert.equal(x.dateDifference('2026-02-30','2026-03-01',false),null);
 assert.equal(x.dateDifference('2026-03-01','2026-02-28',false),null);
 // UTM encoding and preservation of query and fragment.
 const url=new URL(x.buildUtmLink('https://example.com/p?color=red&utm_term=old#details',{source:'social media',medium:'email',campaign:'a&b',term:'',content:'link 1'}));
 assert.equal(url.searchParams.get('utm_source'),'social media');assert.equal(url.searchParams.get('utm_campaign'),'a&b');assert.equal(url.searchParams.get('color'),'red');assert.equal(url.searchParams.has('utm_term'),false);assert.equal(url.hash,'#details');
 assert.throws(()=>x.buildUtmLink('javascript:alert(1)',{source:'a',medium:'b',campaign:'c',term:'',content:''}),/HTTP/);
 // Line cleanup respects first occurrence and case.
 const clean=x.cleanLines('  Tea  \r\nCoffee\n\nTEA\nCoffee',{trim:true,blanks:true,duplicates:true,ignoreCase:true,sort:false});
 assert.deepEqual(clean,{text:'Tea\nCoffee',before:5,after:2});
 // JSON to table: quoted commas, sparse rows, formulas and nested values.
 const table=x.jsonToCsv('[{"sku":"001","name":"Coffee, ground"},{"sku":"002","quantity":5,"name":"=1+1"}]');
 assert.equal(table.rows,2);assert.equal(table.columns,3);assert.equal(table.output,'"sku","name","quantity"\r\n"001","Coffee, ground",""\r\n"002","\'=1+1","5"');
 assert.throws(()=>x.jsonToCsv('{"a":1}'),/array/);
 assert.equal(x.jsonToCsv('[{"a":{"b":1}}]',';').output,'"a"\r\n"{""b"":1}"');
 // JSONL syntax and basic chat validation, exact error line numbers.
 const good='{"messages":[{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}]}';
 assert.equal(x.validateJsonl(good+'\n',true).valid,1);assert.equal(x.validateJsonl(good+'\n\n{"a":1}',true).issues[0].line,2);
 assert.equal(x.validateJsonl('{"a":1}\n{"b":2}',false).valid,2);
 assert.equal(x.validateJsonl('{"messages":[{"role":"user","content":"Hi"}]}',true).issues.length,1);
 // Subtitle extraction handles SRT and WebVTT and rejects missing timings.
 const srt='1\n00:00:00,000 --> 00:00:01,000\n<i>Hello</i>\n\n2\n00:00:01,000 --> 00:00:02,000\nHello\n\n3\n00:00:02,000 --> 00:00:03,000\nGoodbye';
 assert.deepEqual(x.subtitleTranscript(srt,true),{text:'Hello\nGoodbye',cues:3,lines:2});
 assert.equal(x.subtitleTranscript('WEBVTT\n\nNOTE sample\nignore\n\n00:00.000 --> 00:01.000 align:start\n<v Speaker>Hello &amp; welcome</v>',true).text,'Hello & welcome');
 assert.throws(()=>x.subtitleTranscript('not a subtitle',false),/timing/);
 // Image-to-PDF: fit and actual two-page PDF document.
 const layout=imagePageLayout(1200,1800,'a4','auto',24);approx(layout.width/layout.height,2/3);assert.ok(layout.x>=24&&layout.y>=24-1e-6);
 const pixel=Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64'));
 const built=await imagesToPdf([{bytes:pixel,type:'image/png'},{bytes:pixel,type:'image/png'}],'letter','landscape',24);
 const imageDoc=await PDFDocument.load(built);assert.equal(imageDoc.getPageCount(),2);assert.equal(imageDoc.getPage(0).getWidth(),792);
 const z=await import(pathToFileURL(resolve(temp,'engagementTools.mjs')).href);
 assert.equal(z.secondsRemaining(60000,1001),59);
 assert.equal(z.secondsRemaining(60000,61000),0);
 assert.equal(z.timerLabel(1500),'25:00');
 assert.equal(z.timerLabel(9),'00:09');
 assert.deepEqual(z.parseDeck('A | B\nC | D').cards,[{front:'A',back:'B'},{front:'C',back:'D'}]);
 assert.match(z.parseDeck('invalid').error,/Line 1/);
 assert.match(z.parseDeck('Q |').error,/answer/);
 assert.equal(z.parseDeck(z.SAMPLE_DECK).cards.length,4);
 assert.equal(z.parseDeck(z.VOCABULARY_SAMPLE_DECK).cards.length,12);
 assert.deepEqual(z.flashcardQueue(4,false),[0,1,2,3]);
 assert.deepEqual([...z.flashcardQueue(12,true,()=>0.3)].sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i));
 assert.match(z.parseDeck(Array(101).fill('A | B').join('\n')).error,/100 cards/);
 assert.deepEqual(z.rateCard([0,1],0,true),{queue:[1,0],known:0});
 assert.deepEqual(z.rateCard([0,1],0,false),{queue:[1],known:1});
 assert.deepEqual(z.rateCard([],2,true),{queue:[],known:2});
 assert.deepEqual(z.typingStats('abcdefghij','abcdxxxxxx',30),{correct:4,accuracy:40,wpm:2});
 assert.deepEqual(z.typingStats('abcdefghij','abcdefghij',30),{correct:10,accuracy:100,wpm:4});
 assert.deepEqual(z.typingStats('abc','',0),{correct:0,accuracy:0,wpm:0});
 const tasks=[{id:1,title:'Review notes',priority:'High',done:false},{id:2,title:'Send draft',priority:'Normal',done:true}];
 assert.deepEqual(z.parseSavedTasks(JSON.stringify(tasks)),tasks);
 assert.deepEqual(z.summarizeTasks(tasks),{total:2,done:1,remaining:1});
 assert.deepEqual(z.parseSavedTasks(JSON.stringify([tasks[0],tasks[0]])),[]);
 assert.deepEqual(z.parseSavedTasks('bad json'),[]);
 const y=await import(pathToFileURL(resolve(temp,'everydayTools.mjs')).href);
 const draft={...y.EMPTY_RESUME,name:'Alex Morgan',headline:'Customer service',skills:'Scheduling'};
 assert.equal(y.resumeText(draft),'Alex Morgan\nCustomer service\n\nSKILLS\nScheduling\n');
 assert.deepEqual(y.resumeSections(draft),[{title:'Skills',content:'Scheduling'}]);
 assert.equal(y.mondayDate('2026-12-16'),'2026-12-14');
 assert.equal(y.mondayDate('2026-01-01'),'2025-12-29');
 assert.equal(y.mondayDate('2026-02-30'),'');
 assert.equal(y.dateAtOffset('2026-12-28',6),'2027-01-03');
 const week={week:'2026-12-14',habits:[{id:1,name:'Read',days:[true,true,false,false,false,false,false]},{id:2,name:'Organize desk',days:[false,false,true,false,false,false,false]}]};
 assert.deepEqual(y.parseHabitWeek(JSON.stringify(week)),week);
 assert.deepEqual(y.habitProgress(week.habits),{done:3,total:14});
 assert.equal(y.parseHabitWeek(JSON.stringify({...week,week:'2026-12-15'})),null);
 assert.equal(y.parseHabitWeek(JSON.stringify({...week,habits:[week.habits[0],week.habits[0]]})),null);
 const groceries=[{id:1,name:'Apples',quantity:'6',done:false},{id:2,name:'Milk',quantity:'1 carton',done:true}];
 assert.deepEqual(y.parseGroceries(JSON.stringify(groceries)),groceries);
 assert.deepEqual(y.parseGroceries(JSON.stringify([{...groceries[0],done:'no'}])),[]);
 assert.deepEqual(y.parseGroceries('garbage'),[]);
 assert.deepEqual(y.splitBill(60,15,3),{baseCents:6000,tipCents:900,totalCents:6900,eachCents:2300,extraCount:0});
 assert.deepEqual(y.splitBill(10,0,3),{baseCents:1000,tipCents:0,totalCents:1000,eachCents:333,extraCount:1});
 assert.equal(y.splitBill(10,-1,3),null);
 assert.equal(y.splitBill(10,0,0),null);
 assert.equal(y.splitBill(Infinity,0,3),null);
 for(let total=0;total<=100;total++) for(let n=1;n<=100;n++) {
   const result=y.splitBill(total/100,17,n);
   assert.equal(result.eachCents*n+result.extraCount,result.totalCents);
   assert.ok(result.extraCount<n);
 }
 for (const operation of ['Mixed','Addition','Subtraction','Multiplication','Division']) for (const difficulty of ['Easy','Challenge']) for(let i=0;i<100;i++) {
   const q=y.makeMathQuestion(operation,difficulty);
   const expected=q.symbol==='+'?q.left+q.right:q.symbol==='−'?q.left-q.right:q.symbol==='×'?q.left*q.right:q.left/q.right;
   assert.equal(q.answer,expected);assert.ok(Number.isInteger(q.answer)&&q.answer>=0);
 }
 console.log('Resume, habit tracker, shopping list, bill split and arithmetic logic tests passed');
 console.log('Focus, flashcard, typing and planner logic tests passed');
 const property=await import(pathToFileURL(resolve(temp,'propertyTools.mjs')).href);
 assert.equal(property.moneyCents('250000.25'),25000025);
 assert.equal(property.moneyCents(''),null);
 assert.equal(property.moneyCents('-1'),null);
 assert.equal(property.moneyCents('1.001'),null);
 assert.equal(property.percentBasisPoints('70.25'),7025);
 assert.equal(property.percentBasisPoints('100.01'),null);
 const wholesale={arv:25000000,repairs:4000000,fee:1000000,rule:7000,offer:12000000,ownCosts:200000};
 assert.deepEqual(property.wholesaleDeal(wholesale),{investorCeiling:13500000,maxSellerOffer:12500000,investorPriceAtTarget:13000000,grossHeadroom:1500000,targetCushion:500000,netAtTarget:800000,netAtInvestorCeiling:1300000});
 assert.equal(property.wholesaleDeal({...wholesale,offer:14000000}).netAtInvestorCeiling,null);
 assert.equal(property.wholesaleDeal({...wholesale,repairs:20000000}).maxSellerOffer,-3500000);
 assert.equal(property.wholesaleDeal({...wholesale,arv:0}),null);
 assert.equal(property.wholesaleDeal({...wholesale,rule:10001}),null);
 const flip={resale:25000000,purchase:12000000,repairs:4000000,purchaseClosing:500000,monthlyHolding:120000,months:6,sellRate:600,otherCosts:300000};
 const flipResult=property.flipEstimate(flip);
 assert.equal(flipResult.costs,19020000);
 assert.equal(flipResult.profit,5980000);
 assert.equal(property.flipEstimate({...flip,months:9}).profit,5620000);
 assert.equal(property.flipEstimate({...flip,resale:flipResult.breakEven}).profit>=0,true);
 assert.equal(property.flipEstimate({...flip,sellRate:10000}).breakEven,null);
 assert.equal(property.flipEstimate({...flip,months:121}),null);
 const rental={rent:180000,vacancy:500,mortgage:90000,operating:40000,reserve:15000,invested:4000000};
 assert.equal(property.rentalEstimate(rental).monthlyCashFlow,26000);
 assert.equal(property.rentalEstimate(rental).annualCashFlow,312000);
 assert.equal(property.rentalEstimate(rental).cashOnCash,7.8);
 assert.equal(property.rentalEstimate({...rental,vacancy:1000}).monthlyCashFlow,17000);
 assert.equal(property.rentalEstimate({...rental,invested:0}).cashOnCash,null);
 const quoted=[{low:250000,high:400000},{low:150000,high:250000},{low:500000,high:800000}];
 assert.deepEqual(property.renovationEstimate(quoted,1000),{subtotalLow:900000,subtotalHigh:1450000,bufferLow:90000,bufferHigh:145000,totalLow:990000,totalHigh:1595000});
 assert.equal(property.renovationEstimate([{low:100,high:99}],1000),null);
 assert.equal(property.renovationEstimate([],1000),null);
 console.log('Wholesale, flip, rental and renovation scenario tests passed');
 const finance=await import(pathToFileURL(resolve(temp,'personalFinanceTools.mjs')).href);
 const plus=await import(pathToFileURL(resolve(temp,'everydayPlus.mjs')).href);
 const mortgage=finance.mortgageEstimate({home:30000000,down:6000000,rate:600,years:30,annualTaxes:300000,annualInsurance:120000,hoa:5000,mortgageInsurance:0});
 assert.equal(Math.round(mortgage.principalInterest),143892);
 assert.equal(Math.round(mortgage.monthlyTotal),183892);
 assert.equal(mortgage.financed,24000000);
 assert.equal(finance.mortgageEstimate({home:100,down:101,rate:600,years:30,annualTaxes:0,annualInsurance:0,hoa:0,mortgageInsurance:0}),null);
 assert.deepEqual(finance.fixedInstallment(120000,0,12),{monthly:10000,total:120000,interest:0});
 const car=finance.carEstimate({price:3000000,fees:250000,down:500000,trade:400000,payoff:100000,rate:0,months:60});
 assert.equal(car.financed,2450000);
 assert.equal(Math.round(car.monthly),40833);
 assert.equal(car.interest,0);
 assert.equal(finance.carEstimate({price:1000,fees:0,down:0,trade:3000,payoff:0,rate:0,months:60}),null);
 assert.equal(finance.carEstimate({price:100000,fees:0,down:0,trade:10000,payoff:20000,rate:0,months:10}).financed,110000);
 const savings=finance.savingsEstimate({goal:1000000,balance:100000,monthly:30000,rate:0,months:24});
 assert.equal(savings.required,37500);assert.equal(savings.projected,820000);assert.equal(savings.gap,180000);
 assert.equal(finance.savingsEstimate({goal:1000,balance:2000,monthly:0,rate:0,months:1}).required,0);
 const savingInterest=finance.savingsEstimate({goal:100000,balance:100000,monthly:0,rate:1200,months:12});
 approx(savingInterest.projected,100000*Math.pow(1.01,12));
 assert.equal(finance.debtPayoff(120000,0,10000).months,12);
 assert.equal(finance.debtPayoff(120000,0,12000).months,10);
 assert.equal(finance.debtPayoff(500000,1800,7500).status,'not-reducing');
 assert.equal(finance.debtPayoff(500000,1800,20000).interest,131397);
 assert.equal(finance.debtPayoff(500000,1800,25000).interest,98917);
 const fuel=finance.fuelEstimate({distance:300,efficiency:30,unitPrice:3.5,metric:false,roundTrip:true,trips:1,otherCosts:0,people:2});
 assert.deepEqual(fuel,{totalDistance:600,fuel:20,fuelCost:7000,total:7000,perPerson:3500});
 const metric=finance.fuelEstimate({distance:200,efficiency:8,unitPrice:1.5,metric:true,roundTrip:false,trips:1,otherCosts:1000,people:2});
 assert.equal(metric.fuel,16);assert.equal(metric.total,3400);assert.equal(metric.perPerson,1700);
 assert.equal(finance.fuelEstimate({distance:200,efficiency:0,unitPrice:1.5,metric:true,roundTrip:false,trips:1,otherCosts:0,people:1}),null);
 assert.deepEqual(plus.calculateGpa([{grade:'A',credits:3},{grade:'B',credits:3}]),{credits:6,points:21,gpa:3.5});
 assert.equal(plus.calculateGpa([{grade:'toString',credits:3}]),null);
 assert.equal(plus.calculateGpa([{grade:'A',credits:0}]),null);
 const feb=plus.calendarDays(2028,1,true);assert.equal(feb[0],null);assert.equal(feb[1],1);assert.equal(feb.filter(day=>day!==null).length,29);
 assert.equal(plus.calendarDays(1900,1,false).filter(day=>day!==null).length,28);
 assert.equal(plus.calendarDays(2100,1,false).filter(day=>day!==null).length,28);
 assert.deepEqual(plus.calendarDays(2101,0,false),[]);
 for (let i=0;i<12;i++){
   const game=plus.createSudoku(i%2===0);
   assert.ok(plus.validSudokuSolution(game.solution));
   assert.equal(plus.countSudokuSolutions(game.puzzle),1);
   assert.ok(game.puzzle.every((value,index)=>value===0||value===game.solution[index]));
 }
 const deck=plus.memoryDeck(8);assert.equal(deck.length,16);
 for(const symbol of new Set(deck))assert.equal(deck.filter(card=>card===symbol).length,2);
 assert.equal(plus.VOCABULARY.length,120);assert.ok(plus.VOCABULARY.every(question=>question.options.includes(question.answer)&&new Set(question.options).size===4&&question.explanation.length>15));
 assert.equal(new Set(plus.VOCABULARY.map(q=>q.prompt)).size,120);
 assert.deepEqual(Object.values(plus.VOCABULARY_BANK).map(q=>q.length),[20,50,50]);
 for(const level of ['everyday','advanced','expert'])for(const count of [10,20]){
  const round=plus.vocabularyRound(level,count,()=>0.37);assert.equal(round.length,count);assert.equal(new Set(round.map(q=>q.prompt)).size,count);
  for(const question of round){assert.ok(plus.VOCABULARY_BANK[level].some(q=>q.prompt===question.prompt));assert.ok(question.options.includes(question.answer));}
 }
 assert.deepEqual(plus.textStats('Meet at noon'),{words:3,characters:12,lines:1});
 assert.equal(plus.validateDocxArchive(new ArrayBuffer(100)),false);
 // Minimal ZIP directory metadata test: bounded document XML entry, and rejected encrypted/oversized entries.
 const nameBytes=new TextEncoder().encode('word/document.xml');
 const zipBuffer=new ArrayBuffer(46+nameBytes.length+22),zipView=new DataView(zipBuffer);
 zipView.setUint32(0,0x02014b50,true);zipView.setUint32(24,200,true);zipView.setUint16(28,nameBytes.length,true);
 new Uint8Array(zipBuffer,46,nameBytes.length).set(nameBytes);
 const end=46+nameBytes.length;zipView.setUint32(end,0x06054b50,true);zipView.setUint16(end+8,1,true);zipView.setUint16(end+10,1,true);zipView.setUint32(end+12,end,true);
 assert.equal(plus.validateDocxArchive(zipBuffer),true);
 zipView.setUint16(8,1,true);assert.equal(plus.validateDocxArchive(zipBuffer),false);
 zipView.setUint16(8,0,true);zipView.setUint32(24,100*1024*1024,true);assert.equal(plus.validateDocxArchive(zipBuffer),false);
 console.log('Household calculator, GPA, quiz, memory, Sudoku, calendar, notepad and DOCX bounds tests passed');
 console.log('Practical utilities tests passed, including date, UTM, text cleanup, JSON/JSONL, subtitle, and image to PDF operations');
} finally { rmSync(temp,{recursive:true,force:true}); }
