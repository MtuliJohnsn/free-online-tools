import assert from 'node:assert/strict';
import { readFileSync,writeFileSync,mkdtempSync,rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
import { checkAdaptiveMath } from './check-math-challenge.mjs';
import { checkSitePreferences } from './check-site-preferences.mjs';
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
 compile('src/lib/devtools.ts','devtools.mjs');
 compile('src/lib/calculators.ts','calculators.mjs');
 compile('src/lib/sellerPricing.ts','sellerPricing.mjs');
 compile('src/lib/chessGame.ts','chessGame.mjs');
 compile('src/lib/boardGames.ts','boardGames.mjs');
 compile('src/lib/extraFreeTools.ts','extraFreeTools.mjs');
 compile('src/lib/timezone.ts','timezone.mjs');
 compile('src/lib/mathChallenge.ts','mathChallenge.mjs');
 compile('src/lib/sitePreferences.ts','sitePreferences.mjs');
 checkSitePreferences(await import(pathToFileURL(resolve(temp,'sitePreferences.mjs')).href));
 checkAdaptiveMath(await import(pathToFileURL(resolve(temp,'mathChallenge.mjs')).href));
 const clock=await import(pathToFileURL(resolve(temp,'timezone.mjs')).href);
 const moment=Date.UTC(2026,0,1,18,30,45);
 const dar=clock.getClockSnapshot(moment,'Africa/Dar_es_Salaam','24');
 const ktm=clock.getClockSnapshot(moment,'Asia/Kathmandu','24');
 assert.equal(dar.time,'21:30:45');assert.equal(dar.offset,'UTC+03:00');assert.equal(dar.wall.day,1);
 assert.equal(ktm.time,'00:15:45');assert.equal(ktm.offset,'UTC+05:45');assert.equal(ktm.wall.day,2);
 assert.equal(ktm.hourAngle,7.875);assert.equal(ktm.minuteAngle,94.5);assert.equal(ktm.secondAngle,270);
 assert.equal(clock.getClockSnapshot(moment,'Africa/Dar_es_Salaam','12').time,'09:30:45 PM');
 assert.equal(clock.getClockSnapshot(moment,'Asia/Kathmandu','12').time,'12:15:45 AM');
 assert.equal(clock.getClockSnapshot(moment,'Asia/Kolkata','24').offset,'UTC+05:30');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,0,1,0),'UTC','24').time,'00:00:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,0,1,0),'UTC','12').time,'12:00:00 AM');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,0,1,12),'UTC','12').time,'12:00:00 PM');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,0,1,12),'America/New_York','24').offset,'UTC-05:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,6,1,12),'America/New_York','24').offset,'UTC-04:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,0,1,12),'Europe/London','24').offset,'UTC+00:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,6,1,12),'Europe/London','24').offset,'UTC+01:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2026,6,1,12),'Pacific/Chatham','24').offset,'UTC+12:45');
 const beforeSpring=clock.getClockSnapshot(Date.UTC(2026,2,8,6,59,59),'America/New_York','24');
 const afterSpring=clock.getClockSnapshot(Date.UTC(2026,2,8,7),'America/New_York','24');
 assert.equal(beforeSpring.time,'01:59:59');assert.equal(beforeSpring.offset,'UTC-05:00');
 assert.equal(afterSpring.time,'03:00:00');assert.equal(afterSpring.offset,'UTC-04:00');
 const firstFall=clock.getClockSnapshot(Date.UTC(2026,10,1,5,30),'America/New_York','24');
 const secondFall=clock.getClockSnapshot(Date.UTC(2026,10,1,6,30),'America/New_York','24');
 assert.equal(firstFall.time,'01:30:00');assert.equal(secondFall.time,'01:30:00');
 assert.equal(firstFall.offset,'UTC-04:00');assert.equal(secondFall.offset,'UTC-05:00');
 assert.equal(clock.getClockSnapshot(Date.UTC(2024,2,1,0),'UTC','24').dayOfYear,61);
 assert.equal(clock.getClockSnapshot(Date.UTC(2025,11,31,23,59,59),'Pacific/Kiritimati','24').dayOfYear,1);
 const zoneList=clock.getClockZones();
 for(const zone of ['UTC','America/New_York','Europe/London','Africa/Dar_es_Salaam','Asia/Dubai','Asia/Tokyo','Asia/Kathmandu',clock.getLocalTimeZone()])assert.ok(zoneList.includes(zone),zone);
 assert.ok(clock.searchClockZones(zoneList,'dar es salaam').includes('Africa/Dar_es_Salaam'));
 assert.ok(clock.searchClockZones(zoneList,'new_york').includes('America/New_York'));
 assert.equal(clock.searchClockZones(zoneList,'not-a-real-city').length,0);
 console.log('World clock: local and global zones, digital and analog angles, fractional offsets, midnight/noon, date rollover, leap year and DST transitions passed');
 const chess=await import(pathToFileURL(resolve(temp,'chessGame.mjs')).href);
 const games=await import(pathToFileURL(resolve(temp,'boardGames.mjs')).href);
 const extras=await import(pathToFileURL(resolve(temp,'extraFreeTools.mjs')).href);
 const startChess=chess.initialChess();
 const perft=(p,depth)=>depth===0?1:chess.legalChess(p).reduce((sum,m)=>sum+perft(chess.applyChess(p,m),depth-1),0);
 assert.equal(perft(startChess,1),20);assert.equal(perft(startChess,2),400);assert.equal(perft(startChess,3),8902);
 const chessMove=(p,from,to,promotion)=>{const move=chess.legalChess(p).find(m=>chess.squareName(m.from)===from&&chess.squareName(m.to)===to&&m.promotion===promotion);assert.ok(move,from+' '+to);return chess.applyChess(p,move);};
 let mate=startChess;for(const [from,to] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])mate=chessMove(mate,from,to);
 assert.equal(chess.chessStatus(mate),'Black wins by checkmate');
 let ep=startChess;for(const [from,to] of [['e2','e4'],['a7','a6'],['e4','e5'],['d7','d5']])ep=chessMove(ep,from,to);
 const enPassant=chess.legalChess(ep).find(m=>m.enPassant);assert.ok(enPassant);ep=chess.applyChess(ep,enPassant);assert.equal(ep.board[27],null);assert.equal(ep.board[19].kind,'p');
 let cast=startChess;for(const [from,to] of [['e2','e4'],['a7','a6'],['g1','f3'],['a6','a5'],['f1','e2'],['b7','b6']])cast=chessMove(cast,from,to);
 const castle=chess.legalChess(cast).find(m=>m.castle==='king');assert.ok(castle);cast=chess.applyChess(cast,castle);assert.equal(cast.board[62].kind,'k');assert.equal(cast.board[61].kind,'r');
 let promote={board:Array(64).fill(null),turn:'w',rights:'',ep:null,halfmove:0,ply:0};promote.board[8]={side:'w',kind:'p'};promote.board[63]={side:'w',kind:'k'};promote.board[7]={side:'b',kind:'k'};assert.deepEqual(chess.legalChess(promote,8).map(m=>m.promotion).sort(),['b','n','q','r']);
 const computerMove=chess.computerChess(startChess);assert.ok(chess.legalChess(startChess).some(m=>JSON.stringify(m)===JSON.stringify(computerMove)));
 assert.equal(games.threeWinner(['X','X','X',null,null,null,null,null,null]),'X');
 assert.equal(games.bestThree(['X','X',null,'O',null,null,null,null,null],'O'),2);
 let four=Array(42).fill(null);for(let i=0;i<4;i++)four=games.dropFour(four,3,1);assert.equal(games.fourWinner(four),1);
 let slide=games.solvedTile();slide=games.slideTile(slide,14);assert.ok(!games.isSolvedTile(slide));assert.ok(games.isSolvedTile(games.slideTile(slide,15)));assert.ok(!games.isSolvedTile(games.scrambleTile()));
 const mineSet=games.makeMines(0);assert.equal(mineSet.size,10);assert.ok(![0,...games.nearby(0,8)].some(x=>mineSet.has(x)));assert.ok(games.revealMines(mineSet,new Set(),new Set(),0).has(0));
 const chased=games.chaseMove(games.initialChase(),'right');assert.equal(chased.player,1);assert.equal(chased.steps,1);assert.equal(games.chaseMove(chased,'up'),chased);
 const trail=games.trailMove(games.initialTrail(),'left');assert.equal(trail.direction,'right');assert.equal(trail.body[0],103);
 // HABARI Snake retains the legacy medium curve and independently validates
 // four levels, scoring, local persistence data and gesture interpretation.
 const levels=['easy','medium','hard','expert'];
 assert.deepEqual(Object.keys(games.TRAIL_LEVELS),levels);
 assert.deepEqual(levels.map(level=>games.trailDelay(level,0)),[320,245,180,125]);
 assert.equal(games.trailDelay('medium',3),221);
 for(const level of levels){
  assert.ok(games.trailDelay(level,10)<games.trailDelay(level,0),level);
  assert.equal(games.trailDelay(level,193),games.TRAIL_LEVELS[level].minimum);
 }
 assert.equal(games.trailSwipe(5,5),undefined);
 assert.equal(games.trailSwipe(35,8),'right');
 assert.equal(games.trailSwipe(-35,8),'left');
 assert.equal(games.trailSwipe(5,-35),'up');
 assert.equal(games.trailSwipe(5,35),'down');
 assert.equal(games.trailSwipe(NaN,35),undefined);
 const emptyBest=games.readTrailScores(null);
 assert.deepEqual(emptyBest,{easy:0,medium:0,hard:0,expert:0});
 assert.deepEqual(games.readTrailScores('invalid'),emptyBest);
 assert.deepEqual(games.readTrailScores('{"easy":3,"medium":-1,"hard":194,"expert":"7","other":22}'),{easy:3,medium:0,hard:0,expert:0});
 const bestEasy=games.recordTrailScore(emptyBest,'easy',4);
 assert.deepEqual(bestEasy,{easy:4,medium:0,hard:0,expert:0});
 assert.equal(games.recordTrailScore(bestEasy,'easy',2),bestEasy);
 assert.equal(games.recordTrailScore(bestEasy,'hard',194),bestEasy);
 assert.deepEqual(games.readTrailScores(JSON.stringify(games.recordTrailScore(bestEasy,'expert',7))),{easy:4,medium:0,hard:0,expert:7});
 let round=games.initialTrail();for(let i=0;i<7;i++)round=games.trailMove(round,'right');
 assert.equal(round.score,1);assert.equal(round.body.length,4);assert.equal(round.body[0],109);assert.ok(!round.body.includes(round.fruit));
 const collision=games.trailMove({body:[13,12,11],direction:'right',fruit:30,score:0,over:false,won:false},'right');
 assert.equal(collision.over,true);
 console.log('HABARI Snake: four speed curves, swipe directions, safe best-score parsing, growth, reversal and wall collision passed');

 assert.deepEqual(extras.choiceList(' Apple \\nApple\\nPear'.replaceAll('\\n','\n')),['Apple','Pear']);
 assert.equal(extras.workMinutes('22:00','06:00',30),450);assert.equal(extras.workMinutes('09:00','17:00',30),450);assert.equal(extras.workMinutes('09:00','09:00',1),null);
 assert.equal(extras.sortLines('Banana\nApple\nCherry\nApple','asc',true,true),'Apple\nBanana\nCherry');
 assert.equal(extras.compoundEstimate(1000,100,0,1).balance,2200);assert.ok(Math.abs(extras.compoundEstimate(1000,0,10,1).balance-1100)<1e-8);
 assert.equal(extras.elapsedLabel(3661000),'01:01:01');
 // Special position contains castling, pinned pieces and all piece types.
 const fromFen=(fen)=>{const [layout,turn,rights,ep]=fen.split(' ');const board=[];for(const token of layout){if(token==='/')continue;if(/^\d$/.test(token))board.push(...Array(Number(token)).fill(null));else board.push({side:token===token.toUpperCase()?'w':'b',kind:token.toLowerCase()});}return {board,turn,rights: rights==='-'?'':rights,ep:ep==='-'?null:8*(8-Number(ep[1]))+ep.charCodeAt(0)-97,halfmove:0,ply:0};};
 const complexChess=fromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -');
 assert.equal(perft(complexChess,1),48);assert.equal(perft(complexChess,2),2039);
 const threat=chessMove(chessMove(startChess,'f2','f3'),'e7','e5');
 const safeReply=chess.applyChess(threat,chess.computerChess(threat));
 assert.ok(!chess.legalChess(safeReply).some(m=>chess.chessStatus(chess.applyChess(safeReply,m))==='Black wins by checkmate'));
 assert.equal(chess.chessStatus(startChess,[startChess,startChess,startChess]),'Draw by threefold repetition');
 assert.equal(games.isSolvedTile([]),false);
 assert.equal(games.bestThree(['X','X','X',null,null,null,null,null,null],'O'),-1);
 assert.equal(games.bestFour(four,2),-1);
 const hiddenGem=games.chaseMove({player:2,hunter:27,gem:19,score:0,steps:1,over:false},'down');
 assert.equal(hiddenGem.hunter,19);assert.notEqual(hiddenGem.gem,hiddenGem.hunter);assert.notEqual(hiddenGem.gem,hiddenGem.player);
 const tailMove=games.trailMove({body:[4,3,0,1],direction:'right',fruit:8,score:1,over:false,won:false},'up',3);
 assert.equal(tailMove.over,false);assert.deepEqual(tailMove.body,[1,4,3,0]);
 assert.deepEqual(extras.choiceList('Apple\rPear\r\nPlum\nApple'),['Apple','Pear','Plum']);
 assert.equal(extras.sortLines('Banana\rApple\r\napple\nCherry','asc',true,true),'Apple\nBanana\nCherry');
 assert.equal(extras.compoundEstimate(1e8,1e6,50,50),null);
 assert.equal(extras.stopwatchLabel(1234),'00:00:01.2');
 console.log('Game reliability, mixed line endings, projection cap and timer precision passed');
 console.log('Chess legal move/perft, board-game logic, chase, trail and six extra utility checks passed');
 const dev=await import(pathToFileURL(resolve(temp,'devtools.mjs')).href);
 const calc=await import(pathToFileURL(resolve(temp,'calculators.mjs')).href);
 const {calculateSellerPricing}=await import(pathToFileURL(resolve(temp,'sellerPricing.mjs')).href);
 // Legacy utility boundary checks, including Unicode and inserted/deleted lines.
 const inserted=dev.computeDiff('alpha\nbeta\ngamma','alpha\nnew\nbeta\ngamma');
 assert.deepEqual(inserted.map(row=>[row.type,row.text]),[['equal','alpha'],['added','new'],['equal','beta'],['equal','gamma']]);
 assert.deepEqual(dev.computeDiff('','one'),[{type:'added',text:'one',newNum:1}]);
 assert.deepEqual(dev.computeDiff('a\r\nb','a\nb').map(row=>row.type),['equal','equal']);
 assert.equal(dev.computeDiff('one\ntwo\nthree','one\nthree').filter(row=>row.type==='removed').length,1);
 assert.ok(dev.validateDiff('x\n'.repeat(1201),''));
 assert.deepEqual(dev.testRegex('(?=.)','gu','😀x').matches.map(row=>row.index),[0,2]);
 assert.equal(dev.testRegex('a','g','a'.repeat(501)).truncated,true);
 assert.equal(dev.testRegex('[','g','x').ok,false);
 assert.equal(dev.testRegex('a','g','a'.repeat(30001)).ok,false);
 assert.equal(dev.decodeBase64('/w==').ok,false);
 assert.equal(dev.decodeBase64(dev.encodeBase64('😀 Habari')).output,'😀 Habari');
 assert.equal(dev.safeUrlEncode('\ud800').ok,false);
 assert.equal(dev.formatJson('{"id":9007199254740993}',false).ok,false);
 assert.equal(dev.formatJson('{"value":1e999}',false).ok,false);
 const date=value=>calc.parseIsoDate(value);
 const monthEnd=calc.calculateAge(date('2000-01-31'),date('2026-02-28'));
 assert.deepEqual([monthEnd.years,monthEnd.months,monthEnd.days],[26,1,0]);
 const leap=calc.calculateAge(date('2000-02-29'),date('2026-02-28'));
 assert.deepEqual([leap.years,leap.months,leap.days,leap.nextBirthdayInDays],[26,0,0,0]);
 const tinyRate=calc.buildLoanSchedule(1200,1e-14,12);
 assert.ok(Number.isFinite(tinyRate.monthlyPayment)&&Math.abs(tinyRate.monthlyPayment-100)<1e-8);
 assert.equal(tinyRate.rows.at(-1).balance,0);
 assert.ok(Number.isFinite(calc.calculatePercentOf(100,1e308)));
 console.log('Legacy utility Unicode, comparison, calendar and loan boundary checks passed');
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
 assert.deepEqual(z.parseDeck('').cards,[]);
 assert.match(z.parseDeck('').error,/at least one card/);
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

 // Reconcile the fictional practice fixtures in the editorial guides with the
 // same pure functions that power the public utilities.
 const editorialCsv = [
  'item_id,label,quantity,note',
  '0007,"Paper, blue",12,ready',
  '0010,"Marker ""fine"" tip",3,',
  '0011,Glue,0,review',
  '0042,Scissors,,count pending',
  '9007199254740993,Storage box,1,check label',
 ].join('\n');
 assert.deepEqual(f.csvToJson(editorialCsv),[
  {item_id:'0007',label:'Paper, blue',quantity:'12',note:'ready'},
  {item_id:'0010',label:'Marker "fine" tip',quantity:'3',note:''},
  {item_id:'0011',label:'Glue',quantity:'0',note:'review'},
  {item_id:'0042',label:'Scissors',quantity:'',note:'count pending'},
  {item_id:'9007199254740993',label:'Storage box',quantity:'1',note:'check label'},
 ]);
 assert.throws(()=>f.csvToJson(editorialCsv.replace('quantity,note','quantity,label')),/unique/);
 assert.throws(()=>f.csvToJson(editorialCsv.replace('"Paper, blue"','Paper, blue')),/fields/);
 assert.throws(()=>f.csvToJson(editorialCsv.replace('tip",3,','tip,3,')),/closing quote/);
 assert.deepEqual(f.fittedImageSize(2400,3600,1800),{width:1200,height:1800});
 const editorialOriginal=[
  'Cedar Workshop: Saturday session',
  'Doors open at 9:00 am.',
  'The session starts at 9:15 am.',
  'Register by noon on Wednesday.',
  'The room has 18 places; registration is required.',
  'Bring a pencil; paper will be provided.',
 ];
 const editorialRevision=[
  ...editorialOriginal.slice(0,2),
  'The session starts at 9:30 am.',
  'Register by noon on Thursday.',
  'The room has 18 places; drop-ins are welcome.',
  'Bring a pencil. Paper will be provided.',
 ];
 const compareCounts=(a,b)=>{
  const rows=dev.computeDiff(a.join('\n'),b.join('\n'));
  return Object.fromEntries(['equal','removed','added'].map(type=>[type,rows.filter(row=>row.type===type).length]));
 };
 assert.deepEqual(compareCounts(editorialOriginal,editorialRevision),{equal:2,removed:4,added:4});
 assert.deepEqual(compareCounts(editorialOriginal,[...editorialOriginal.slice(0,5),editorialRevision[5]]),{equal:5,removed:1,added:1});
 assert.deepEqual(compareCounts(editorialOriginal,[editorialOriginal[0],'See the registration desk for directions.',...editorialRevision.slice(1)]),{equal:2,removed:4,added:5});
 console.log('Editorial CSV, image sizing and draft comparison fixtures passed');

 // Check the original worked examples in the next editorial batch.
 const plannedTasksFixture=[
  {id:1,title:'verify room numbers',priority:'High',done:true},
  {id:2,title:'send checked schedule',priority:'High',done:true},
  {id:3,title:'compare supply counts',priority:'High',done:true},
  {id:4,title:'mark and share missing items',priority:'High',done:true},
  {id:5,title:'draft volunteer briefing',priority:'Normal',done:true},
  {id:6,title:'review briefing',priority:'Normal',done:false},
 ];
 assert.deepEqual(z.summarizeTasks(plannedTasksFixture),{total:6,done:5,remaining:1});
 assert.equal(240-15-15-20-30,160);
 assert.equal(20+15+40+15+35+25,150);
 assert.equal(160-150,10);
 const habitGuideRows=[
  {id:1,name:'Reading',days:[true,true,false,true,true,false,true]},
  {id:2,name:'File organization',days:[true,false,true,false,true,true,false]},
  {id:3,name:'Self-check',days:[false,true,false,true,false,false,true]},
 ];
 assert.equal(y.mondayDate('2027-08-04'),'2027-08-02');
 assert.equal(y.dateAtOffset('2027-08-02',6),'2027-08-08');
 assert.deepEqual(y.habitProgress(habitGuideRows),{done:12,total:21});
 assert.equal(habitGuideRows.reduce((n,h)=>n+h.days.slice(0,3).filter(Boolean).length,0),5);
 assert.equal(z.timerLabel(z.secondsRemaining(20*60*1000,12*60*1000)),'08:00');
 assert.equal(5+20+5+15+5+10,60);
 const fixturePortrait=imagePageLayout(1200,1600,'letter','auto',24);
 const fixtureLandscape=imagePageLayout(1600,1200,'letter','auto',24);
 const fixtureThird=imagePageLayout(900,1200,'letter','auto',24);
 for(const [p,expected] of [
  [fixturePortrait,[612,792,558,744,27,24]],
  [fixtureLandscape,[792,612,744,558,24,27]],
  [fixtureThird,[612,792,558,744,27,24]],
 ]){
  [p.pageWidth,p.pageHeight,p.width,p.height,p.x,p.y].forEach((n,i)=>approx(n,expected[i]));
 }
 console.log('Editorial planner, habit week, focus interval and image PDF layout fixtures passed');

 // Original arithmetic and source-verification fixtures from the editorial guide.
 assert.deepEqual([38+27,84-39,6*14,96/8,57+48,92-56,9*12,105/7],[65,45,84,12,105,36,108,15]);
 assert.deepEqual([7*13,46+38,81-57,126/9],[91,84,24,14]);
 assert.deepEqual([16-11,16-(11+2),24-19,24-20],[5,3,5,4]);
 const editorialCounts=[15,6,3];
 assert.equal(editorialCounts.reduce((a,b)=>a+b,0),24);
 assert.equal(15/24*100,62.5);
 assert.equal(24/40*100,60);
 assert.equal(15/40*100,37.5);
 assert.equal(18/30*100,60);
 assert.equal(4/8*100,50);
 const editorialPromptInputs={role:'A careful editor of community event notices.',task:'Draft a short public notice and a separate staff-only verification checklist from the supplied source.',context:'Confirmed: Saturday 10 am to noon; 12 workstations; Thursday 6 pm deadline; one item per participant. Unresolved: exact date, location, fee and additional room.',format:'Two clearly labeled sections.',constraints:'Do not invent dates or fees or guarantee repairs.',checks:'Verify 12 workstations and one item per participant.'};
 const editorialPrompt=f.makePrompt(editorialPromptInputs);
 assert.equal(editorialPrompt,['Role:\n'+editorialPromptInputs.role,'Task:\n'+editorialPromptInputs.task,'Context:\n'+editorialPromptInputs.context,'Desired output:\n'+editorialPromptInputs.format,'Constraints:\n'+editorialPromptInputs.constraints,'Review before answering:\n'+editorialPromptInputs.checks].join('\n\n'));
 assert.equal(f.makePrompt({...editorialPromptInputs,task:'  '}),'');
 console.log('Editorial arithmetic, quiz, evidence and prompt-builder fixtures passed');

 // Check the original Phase 6 illustrative worksheets.
 approx(2.4/16,.15);approx(4/32,.125);approx(3.75/24,.15625);
 approx(4+3.3+3.6+3.85+1.75,16.5);
 approx(4.8+3.3+3.75+4.2+1.75,17.8);
 const gpaGuide=plus.calculateGpa([{grade:'B+',credits:3},{grade:'A-',credits:4},{grade:'A',credits:2},{grade:'C',credits:1}]);
 assert.equal(gpaGuide.credits,10);approx(gpaGuide.points,34.7);approx(gpaGuide.gpa,3.47);
 approx((96+34.7)/40,3.2675);approx((52*3.3-130.7)/12,40.9/12);
 const workedShifts=[['08:10','16:25',35],['21:45','05:20',30],['07:30','15:45',45],['18:50','01:10',20],['09:00','13:15',0]];
 const workedMinutes=workedShifts.map(args=>extras.workMinutes(...args));
 assert.deepEqual(workedMinutes,[460,425,450,360,255]);assert.equal(workedMinutes.reduce((a,b)=>a+b,0),1950);
 assert.equal(extras.workMinutes('06:00','06:00',0),0);
 const privacySample='Pine Lantern Club will hold a kit-sorting session on Thursday. Contact demo@example.com. The project notes are at https://example.com/kit?ref=demo. Server note 192.0.2.18. Coordinator Rowan Example is assigned to move six empty boxes. Three people have offered to help; one more is requested. Registration closes Wednesday at 5 pm. Internal room label STORAGE-17.';
 const maskedGuide=f.redactText(privacySample,{email:true,phone:true,url:true,ipv4:true,custom:'Pine Lantern Club\nRowan Example\nSTORAGE-17'});
 assert.deepEqual({...maskedGuide.counts},{URL:1,EMAIL:1,IP:1,CUSTOM:3});
 assert.ok(maskedGuide.output.includes('Wednesday at 5 pm')&&maskedGuide.output.includes('one more is requested'));
 assert.ok(!maskedGuide.output.includes('demo@example.com')&&!maskedGuide.output.includes('Rowan Example'));
 approx(f.estimateAiCost(600,180,2,8,800).total,2.112);approx(f.estimateAiCost(600,180,2,8,850).total,2.244);
 approx(f.estimateAiCost(600,350,2,8,800).total,3.20);approx(f.estimateAiCost(900,350,2,8,850).total,3.91);
 approx(f.estimateAiCost(400,100,2,8,500).total+f.estimateAiCost(1500,500,2,8,100).total,1.50);
 assert.equal(f.approximateTokens('Sort the bins by label.',4),6);assert.equal(f.approximateTokens('Sort the bins by label.',3),8);
 assert.deepEqual([18-7,12-5,9-3,15-4],[11,7,6,11]);assert.equal(11+8+5+11,35);
 console.log('Editorial grocery, GPA, shift, privacy, token-budget and inventory fixtures passed');

 // Phase 7 independently reproducible loan, savings, pricing, renovation and visual worksheets.
 const loanGuideA=calc.buildLoanSchedule(6000,6,24),loanGuideB=calc.buildLoanSchedule(6000,6,36),loanGuideC=calc.buildLoanSchedule(6000,7.5,24);
 const twoDecimals=value=>Number(value.toFixed(2));
 assert.deepEqual([loanGuideA,loanGuideB,loanGuideC].map(x=>[twoDecimals(x.monthlyPayment),twoDecimals(x.totalPaid),twoDecimals(x.totalInterest)]),[[265.92,6382.17,382.17],[182.53,6571.14,571.14],[270,6479.94,479.94]]);
 approx(loanGuideA.rows[0].interest,30);assert.equal(twoDecimals(loanGuideA.rows[11].balance),3089.75);
 for(const schedule of [loanGuideA,loanGuideB,loanGuideC]){approx(schedule.rows.reduce((n,row)=>n+row.principal,0),6000);approx(schedule.rows.at(-1).balance,0);}
 approx(calc.buildLoanSchedule(6000,0,24).monthlyPayment,250);assert.equal(twoDecimals(calc.buildLoanSchedule(6120,6,24).totalPaid),6509.81);
 const savingsGuide=finance.savingsEstimate({goal:170000,balance:30000,monthly:14000,rate:0,months:10});
 assert.equal(savingsGuide.required,14000);assert.equal(savingsGuide.projected,170000);assert.equal(savingsGuide.estimatedInterest,0);
 assert.equal(finance.savingsEstimate({goal:100000,balance:20000,monthly:0,rate:0,months:6}).required,13334);
 assert.equal(finance.savingsEstimate({goal:170000,balance:108000,monthly:14000,rate:0,months:4}).required,15500);
 approx(finance.savingsEstimate({goal:70000,balance:50000,monthly:10000,rate:240,months:2}).projected,70220.2);
 const sellerGuide=calculateSellerPricing({price:19,productCost:5.4,shipping:4.8,advertising:2.2,fixedFee:.3,feePercent:3,reservePercent:5,targetMargin:20});
 approx(sellerGuide.contribution,4.78);assert.equal(sellerGuide.breakEvenPrice,13.81);assert.equal(sellerGuide.targetPrice,17.64);
 const stressedSeller=calculateSellerPricing({price:19,productCost:5.4,shipping:7.2,advertising:2.2,fixedFee:.3,feePercent:3,reservePercent:5,targetMargin:20});
 approx(stressedSeller.contribution,2.38);assert.equal(stressedSeller.breakEvenPrice,16.42);assert.equal(stressedSeller.targetPrice,20.98);assert.equal(Math.ceil(95.6/.58),165);
 const renovationGuide=[{low:90000,high:130000},{low:140000,high:210000},{low:25000,high:45000}];
 assert.deepEqual(property.renovationEstimate(renovationGuide,1500),{subtotalLow:255000,subtotalHigh:385000,bufferLow:38250,bufferHigh:57750,totalLow:293250,totalHigh:442750});
 const expandedRenovation=property.renovationEstimate([...renovationGuide,{low:18000,high:26000}],1500);
 assert.equal(expandedRenovation.totalLow,313950);assert.equal(expandedRenovation.totalHigh,472650);
 const narrowedRenovation=property.renovationEstimate([...renovationGuide.slice(0,2),{low:32000,high:32000}],1500);
 assert.equal(narrowedRenovation.totalLow,301300);assert.equal(narrowedRenovation.totalHigh,427800);
 approx((1500-480)/1500*100,68);assert.equal(800+1200+480,2480);
 assert.equal(4*3,12);assert.equal(5+10+5,20);
 console.log('Editorial loan, savings, seller pricing, renovation and visual worksheet fixtures passed');
 console.log('Practical utilities tests passed, including date, UTM, text cleanup, JSON/JSONL, subtitle, and image to PDF operations');
} finally { rmSync(temp,{recursive:true,force:true}); }
