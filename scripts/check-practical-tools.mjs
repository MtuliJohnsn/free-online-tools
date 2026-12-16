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
 const f=await import(pathToFileURL(resolve(temp,'practicalTools.mjs')).href);
 const {processPdfs}=await import(pathToFileURL(resolve(temp,'pdfTools.mjs')).href);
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
 // Build real synthetic PDFs and verify merge order, extraction and rotation.
 const doc=await PDFDocument.create();doc.addPage([100,150]);doc.addPage([200,300]);doc.addPage([300,450]);const bytes=await doc.save();
 const doc2=await PDFDocument.create();doc2.addPage([400,600]);const bytes2=await doc2.save();
 const merged=await processPdfs([bytes,bytes2],'merge');const mergedDoc=await PDFDocument.load(merged.bytes);assert.equal(merged.pages,4);assert.equal(mergedDoc.getPage(3).getWidth(),400);
 const extracted=await processPdfs([bytes],'extract','3,1');const extractedDoc=await PDFDocument.load(extracted.bytes);assert.equal(extracted.pages,2);assert.equal(extractedDoc.getPage(0).getWidth(),300);assert.equal(extractedDoc.getPage(1).getWidth(),100);
 const rotated=await processPdfs([bytes],'rotate','2',90);const rotatedDoc=await PDFDocument.load(rotated.bytes);assert.equal(rotatedDoc.getPage(1).getRotation().angle,90);assert.equal(rotatedDoc.getPage(0).getRotation().angle,0);
 await assert.rejects(()=>processPdfs([bytes],'extract','4'),/range/);
 assert.deepEqual(f.parsePdfPages('3,1-2,3',3),[2,0,1]);
 console.log('Practical utilities tests passed: invoice, expense, pay, prompt, token cost, masking, units, CSV, image sizing, QR and PDF operations');
} finally { rmSync(temp,{recursive:true,force:true}); }
