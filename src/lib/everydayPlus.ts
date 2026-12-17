export const GPA_POINTS:Record<string,number>={'A+':4,'A':4,'A-':3.7,'B+':3.3,'B':3,'B-':2.7,'C+':2.3,'C':2,'C-':1.7,'D+':1.3,'D':1,'D-':0.7,'F':0};
export function calculateGpa(courses:{grade:string;credits:number}[]){
  if(!courses.length||courses.length>30||!courses.every(c=>Object.prototype.hasOwnProperty.call(GPA_POINTS,c.grade)&&Number.isFinite(c.credits)&&c.credits>0&&c.credits<=100))return null;
  const credits=courses.reduce((n,c)=>n+c.credits,0);
  const points=courses.reduce((n,c)=>n+c.credits*GPA_POINTS[c.grade],0);
  return {credits,points,gpa:points/credits};
}
export function shuffle<T>(items:readonly T[],random:()=>number=Math.random):T[]{
  const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;
}
export function calendarDays(year:number,month:number,monday:boolean):(number|null)[] {
  if(!Number.isInteger(year)||year<1900||year>2100||!Number.isInteger(month)||month<0||month>11)return [];
  const first=new Date(Date.UTC(year,month,1)).getUTCDay();
  const length=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  const offset=(first+(monday?6:0))%7;
  const cells:(number|null)[]=[...Array<null>(offset).fill(null),...Array.from({length},(_,i)=>i+1)];
  while(cells.length%7)cells.push(null);return cells;
}
// A completed Sudoku is created by permuting valid bands, stacks and digits.
function sudokuSolutions(board:number[],limit:number):number{
  let selected=-1,options:number[]=[];
  for(let i=0;i<81;i++)if(board[i]===0){
    const row=Math.floor(i/9),col=i%9,used=new Set<number>();
    for(let j=0;j<9;j++){used.add(board[row*9+j]);used.add(board[j*9+col]);used.add(board[(Math.floor(row/3)*3+Math.floor(j/3))*9+Math.floor(col/3)*3+j%3]);}
    const choices=[1,2,3,4,5,6,7,8,9].filter(n=>!used.has(n));
    if(choices.length===0)return 0;
    if(selected<0||choices.length<options.length){selected=i;options=choices;if(choices.length===1)break;}
  }
  if(selected<0)return 1;
  let count=0;for(const choice of options){board[selected]=choice;count+=sudokuSolutions(board,limit-count);board[selected]=0;if(count>=limit)return count;}
  return count;
}
export function createSudoku(challenge:boolean,random:()=>number=Math.random):{puzzle:number[];solution:number[]}{
  const groups=()=>shuffle([0,1,2],random).flatMap(group=>shuffle([0,1,2],random).map(i=>3*group+i));
  const rows=groups(),cols=groups(),digits=shuffle([1,2,3,4,5,6,7,8,9],random);
  const solution=rows.flatMap(row=>cols.map(col=>digits[(row*3+Math.floor(row/3)+col)%9]));
  const puzzle=[...solution];let removed=0;
  for(const index of shuffle(Array.from({length:81},(_,i)=>i),random)){
    const old=puzzle[index];puzzle[index]=0;
    if(sudokuSolutions([...puzzle],2)===1){removed++;if(removed>=(challenge?48:38))break;}
    else puzzle[index]=old;
  }
  return {puzzle,solution};
}
export function validSudokuSolution(board:number[]):boolean{
  if(board.length!==81||!board.every(n=>Number.isInteger(n)&&n>=1&&n<=9))return false;
  for(let i=0;i<9;i++){
    if(new Set(board.slice(i*9,i*9+9)).size!==9||new Set(Array.from({length:9},(_,r)=>board[r*9+i])).size!==9||new Set(Array.from({length:9},(_,j)=>board[(Math.floor(i/3)*3+Math.floor(j/3))*9+(i%3)*3+j%3])).size!==9)return false;
  }
  return true;
}
export function countSudokuSolutions(board:number[]){return sudokuSolutions([...board],2);}
export const MEMORY_SYMBOLS=['🌙','🍋','🐢','🎈','🌻','🚲','🦋','⭐'];
export function memoryDeck(pairs:number,random:()=>number=Math.random){const values=MEMORY_SYMBOLS.slice(0,pairs);return shuffle([...values,...values],random);}
export const VOCABULARY=[
  {prompt:'The train will ___ at noon.',options:['depart','collect','repair','borrow'],answer:'depart',explanation:'Depart means to leave a place.'},
  {prompt:'Which word means very small?',options:['tiny','wide','heavy','rapid'],answer:'tiny',explanation:'Tiny describes something very small.'},
  {prompt:'Please ___ your notes before the exam.',options:['review','travel','deliver','unfold'],answer:'review',explanation:'Review means to examine or study again.'},
  {prompt:'A person you can trust is ___.',options:['reliable','distant','fragile','frequent'],answer:'reliable',explanation:'Reliable means dependable; you can count on that person.'},
  {prompt:'Which word means the opposite of scarce?',options:['plentiful','empty','rare','brief'],answer:'plentiful',explanation:'Plentiful means available in large amounts.'},
  {prompt:'She gave a ___ description with only the key points.',options:['concise','noisy','steep','shallow'],answer:'concise',explanation:'Concise means short but clear and informative.'},
  {prompt:'To postpone a meeting means to ___.',options:['delay it','cancel it forever','start it early','record it'],answer:'delay it',explanation:'Postpone means move something to a later time.'},
  {prompt:'His idea was ___, or possible to carry out.',options:['feasible','rigid','urgent','external'],answer:'feasible',explanation:'Feasible means practical or possible.'},
  {prompt:'Choose a synonym for cautious.',options:['careful','careless','sleepy','generous'],answer:'careful',explanation:'Cautious describes someone who acts with care.'},
  {prompt:'The directions were ___, so we knew exactly where to go.',options:['clear','uneven','dull','silent'],answer:'clear',explanation:'Clear directions are easy to understand.'},
  {prompt:'To estimate means to ___.',options:['make an approximate calculation','hide a mistake','add a signature','reject a request'],answer:'make an approximate calculation',explanation:'An estimate is an approximate amount or judgment.'},
  {prompt:'The team will ___ a new schedule next week.',options:['implement','evaporate','imitate','disagree'],answer:'implement',explanation:'Implement means to put a plan into effect.'},
  {prompt:'Which word means able to change when needed?',options:['flexible','fixed','limited','brittle'],answer:'flexible',explanation:'Flexible means adaptable or able to bend.'},
  {prompt:'The library is ___ to all students.',options:['accessible','invisible','uncertain','temporary'],answer:'accessible',explanation:'Accessible means possible to reach or use.'},
  {prompt:'To verify a detail means to ___.',options:['check that it is true','make it larger','write it twice','guess its meaning'],answer:'check that it is true',explanation:'Verify means confirm accuracy or truth.'},
  {prompt:'The evidence was ___, so we needed more information.',options:['insufficient','complete','precise','obvious'],answer:'insufficient',explanation:'Insufficient means not enough.'},
  {prompt:'A solution that saves time and effort is ___.',options:['efficient','confusing','delicate','unlikely'],answer:'efficient',explanation:'Efficient means achieving results without unnecessary waste.'},
  {prompt:'Which word means to make something better?',options:['improve','reduce','prevent','remove'],answer:'improve',explanation:'Improve means to enhance or become better.'},
  {prompt:'The two offers are ___; their costs are almost the same.',options:['comparable','invisible','separate','impossible'],answer:'comparable',explanation:'Comparable means similar enough to compare.'},
  {prompt:'To prioritize tasks means to ___.',options:['decide which are most important','remove all tasks','complete every task at once','ignore deadlines'],answer:'decide which are most important',explanation:'Prioritize means rank by importance.'},
] as const;
export function textStats(value:string){return {words:value.trim()?value.trim().split(/\s+/).length:0,characters:value.length,lines:value?value.split(/\r?\n/).length:0};}
// Reject unsupported/spanned/encrypted ZIPs and oversized decompressed DOCX archives before extraction.
export function validateDocxArchive(buffer:ArrayBuffer):boolean{
  if(buffer.byteLength<22||buffer.byteLength>15*1024*1024)return false;
  const view=new DataView(buffer);let end=-1;
  for(let i=buffer.byteLength-22;i>=Math.max(0,buffer.byteLength-65557);i--)if(view.getUint32(i,true)===0x06054b50&&i+22+view.getUint16(i+20,true)===buffer.byteLength){end=i;break;}
  if(end<0||view.getUint16(end+4,true)!==0||view.getUint16(end+6,true)!==0)return false;
  const count=view.getUint16(end+10,true),size=view.getUint32(end+12,true),offset=view.getUint32(end+16,true);
  if(count===0||count>3000||offset+size>end)return false;
  let pos=offset,total=0,documentFound=false;
  for(let i=0;i<count;i++){
    if(pos+46>offset+size||view.getUint32(pos,true)!==0x02014b50||(view.getUint16(pos+8,true)&1))return false;
    total+=view.getUint32(pos+24,true);if(total>80*1024*1024)return false;
    const length=view.getUint16(pos+28,true),extra=view.getUint16(pos+30,true),comment=view.getUint16(pos+32,true);
    if(pos+46+length+extra+comment>offset+size)return false;
    const name=new TextDecoder().decode(new Uint8Array(buffer,pos+46,length));
    if(name==='word/document.xml')documentFound=true;
    pos+=46+length+extra+comment;
  }
  return documentFound;
}
