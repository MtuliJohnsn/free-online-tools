import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

// Dependency-free PNG rendering for social crawlers (which often reject SVG).
const source = readFileSync('src/generated/routeMeta.ts', 'utf8');
const routes = JSON.parse(source.slice(source.indexOf('= {') + 2).trim().replace(/;$/, ''));
const W = 1200, H = 630;
const glyphs = {
 A:'01110/10001/10001/11111/10001/10001/10001',B:'11110/10001/10001/11110/10001/10001/11110',C:'01111/10000/10000/10000/10000/10000/01111',D:'11110/10001/10001/10001/10001/10001/11110',E:'11111/10000/10000/11110/10000/10000/11111',F:'11111/10000/10000/11110/10000/10000/10000',G:'01111/10000/10000/10111/10001/10001/01111',H:'10001/10001/10001/11111/10001/10001/10001',I:'11111/00100/00100/00100/00100/00100/11111',J:'00111/00010/00010/00010/10010/10010/01100',K:'10001/10010/10100/11000/10100/10010/10001',L:'10000/10000/10000/10000/10000/10000/11111',M:'10001/11011/10101/10101/10001/10001/10001',N:'10001/11001/10101/10011/10001/10001/10001',O:'01110/10001/10001/10001/10001/10001/01110',P:'11110/10001/10001/11110/10000/10000/10000',Q:'01110/10001/10001/10001/10101/10010/01101',R:'11110/10001/10001/11110/10100/10010/10001',S:'01111/10000/10000/01110/00001/00001/11110',T:'11111/00100/00100/00100/00100/00100/00100',U:'10001/10001/10001/10001/10001/10001/01110',V:'10001/10001/10001/10001/10001/01010/00100',W:'10001/10001/10001/10101/10101/11011/10001',X:'10001/10001/01010/00100/01010/10001/10001',Y:'10001/10001/01010/00100/00100/00100/00100',Z:'11111/00001/00010/00100/01000/10000/11111',
 '0':'01110/10001/10011/10101/11001/10001/01110','1':'00100/01100/00100/00100/00100/00100/01110','2':'01110/10001/00001/00010/00100/01000/11111','3':'11110/00001/00001/01110/00001/00001/11110','4':'00010/00110/01010/10010/11111/00010/00010','5':'11111/10000/10000/11110/00001/00001/11110','6':'01110/10000/10000/11110/10001/10001/01110','7':'11111/00001/00010/00100/01000/01000/01000','8':'01110/10001/10001/01110/10001/10001/01110','9':'01110/10001/10001/01111/00001/00001/01110','-':'00000/00000/00000/11111/00000/00000/00000','.':'00000/00000/00000/00000/00000/00110/00110','&':'01100/10010/10100/01000/10101/10010/01101',':':'00000/00100/00100/00000/00100/00100/00000'
};
function chunk(type, data) {
 const name = Buffer.from(type); const bytes = Buffer.concat([name,data]); let crc = 0xffffffff;
 for (const b of bytes) { crc ^= b; for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0); }
 const head=Buffer.alloc(4), tail=Buffer.alloc(4); head.writeUInt32BE(data.length); tail.writeUInt32BE((crc^0xffffffff)>>>0); return Buffer.concat([head,bytes,tail]);
}
function render(title, label) {
 const stride=W*3+1, raw=Buffer.alloc(stride*H);
 for(let y=0;y<H;y++) for(let x=0;x<W;x++){const p=y*stride+1+x*3; const glow=Math.max(0,1-Math.hypot((x-1050)/850,(y-100)/650)); const grid=(x%60===0||y%60===0)?5:0; raw[p]=12+Math.round(glow*36)+grid;raw[p+1]=19+Math.round(glow*24)+grid;raw[p+2]=37+Math.round(glow*74)+grid;}
 function rect(x,y,w,h,c){for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++){const p=j*stride+1+i*3;raw[p]=c[0];raw[p+1]=c[1];raw[p+2]=c[2];}}
 function text(value,x,y,s,c){for(const ch of value.toUpperCase()){const g=glyphs[ch];if(g)g.split('/').forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')rect(x+i*s,y+j*s,s,s,c);}));x+=6*s;}}
 rect(64,65,12,500,[99,232,249]); text('HABARI',100,76,8,[103,232,249]); text(label,100,168,4,[174,190,255]);
 const words=title.toUpperCase().replace(/[^A-Z0-9 &.:-]/g,' ').split(/\s+/).filter(Boolean).flatMap(w=>w.match(/.{1,23}/g)||[]);
 const lines=[];let line='';for(const word of words){if(line&&(line+' '+word).length>23){lines.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)lines.push(line);
 const scale=lines.length>4?6:7; lines.slice(0,5).forEach((l,i)=>text(l,100,235+i*(scale*9),scale,[244,247,255]));
 rect(100,550,1000,2,[74,91,145]);text('HABARI.UK',100,574,4,[174,190,255]);
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
mkdirSync('dist/share',{recursive:true});
for(const [path,meta] of Object.entries(routes)){
 const key=path==='/'?'home':path.slice(1).replaceAll('/','--');
 const title=meta.title.split(' | HABARI')[0].split(' — ')[0];
 const label=path==='/free-movies'?'STREAMING GUIDE':path.startsWith('/tools/')?'EXPLORE THE TOOL':'DISCOVER ONLINE TOOLS';
 writeFileSync('dist/share/'+key+'.png',render(title,label));
}
console.log('Generated '+Object.keys(routes).length+' social preview PNGs');
