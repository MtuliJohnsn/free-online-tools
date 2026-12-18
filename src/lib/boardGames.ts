export const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export type Mark='X'|'O';
export function threeWinner(board:(Mark|null)[]):Mark|'draw'|null{
 for(const [a,b,c] of LINES3)if(board[a]&&board[a]===board[b]&&board[b]===board[c])return board[a];
 return board.every(Boolean)?'draw':null;
}
export function bestThree(board:(Mark|null)[],side:Mark):number{
 if(threeWinner(board))return -1;
 function solve(b:(Mark|null)[],turn:Mark,depth:number):number{
 const result=threeWinner(b);if(result)return result==='draw'?0:result===side?10-depth:depth-10;
 const scores=b.flatMap((x,i)=>x?[]:[solve(b.map((v,j)=>i===j?turn:v),turn==='X'?'O':'X',depth+1)]);
 return turn===side?Math.max(...scores):Math.min(...scores);
 }
 let best=-1,score=-Infinity;for(let i=0;i<9;i++){if(board[i])continue;const value=solve(board.map((v,j)=>i===j?side:v),side==='X'?'O':'X',1);if(value>score){score=value;best=i;}}return best;
}
export type Token=1|2;
export function dropFour(board:(Token|null)[],col:number,token:Token){
 if(col<0||col>6||!Number.isInteger(col))return null;
 for(let r=5;r>=0;r--){const i=r*7+col;if(!board[i]){const next=board.slice();next[i]=token;return next;}}return null;
}
export function fourWinner(board:(Token|null)[]):Token|'draw'|null{
 for(let r=0;r<6;r++)for(let c=0;c<7;c++){const t=board[r*7+c];if(!t)continue;for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]])if([1,2,3].every(d=>r+dr*d>=0&&r+dr*d<6&&c+dc*d>=0&&c+dc*d<7&&board[(r+dr*d)*7+c+dc*d]===t))return t;}
 return board.every(Boolean)?'draw':null;
}
export function bestFour(board:(Token|null)[],token:Token):number{
 if(fourWinner(board))return -1;
 const cols=[3,2,4,1,5,0,6].filter(c=>!board[c]);
 for(const c of cols)if(fourWinner(dropFour(board,c,token)!)===token)return c;
 const other=token===1?2:1;
 for(const c of cols)if(fourWinner(dropFour(board,c,other)!)===other)return c;
 return cols.find(c=>{const next=dropFour(board,c,token)!;return !cols.some(d=>{const b=dropFour(next,d,other);return b&&fourWinner(b)===other;});})??cols[0]??-1;
}
export const nextSquare=(i:number,dr:number,dc:number,size:number):number|null=>{
 const r=Math.floor(i/size)+dr,c=i%size+dc;return r>=0&&r<size&&c>=0&&c<size?r*size+c:null;
};
export function slideTile(board:number[],i:number):number[]{
 const blank=board.indexOf(0);if(![[-1,0],[1,0],[0,-1],[0,1]].some(([dr,dc])=>nextSquare(blank,dr,dc,4)===i))return board;
 const next=board.slice();[next[blank],next[i]]=[next[i],next[blank]];return next;
}
export const solvedTile=()=>[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
export const isSolvedTile=(b:number[])=>b.length===16&&b.every((x,i)=>x===(i===15?0:i+1));
export function scrambleTile(steps=100){
 let board=solvedTile(),last=-1;for(let s=0;s<steps;s++){const blank=board.indexOf(0),choices=[[-1,0],[1,0],[0,-1],[0,1]].map(([dr,dc])=>nextSquare(blank,dr,dc,4)).filter((i):i is number=>i!==null&&i!==last);const next=choices[Math.floor(Math.random()*choices.length)];board=slideTile(board,next);last=blank;}return isSolvedTile(board)?slideTile(board,14):board;
}
export function nearby(i:number,size:number){const out:number[]=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const n=nextSquare(i,dr,dc,size);if(n!==null)out.push(n);}return out;}
export function makeMines(first:number,size=8,count=10){const excluded=new Set([first,...nearby(first,size)]);const options=Array.from({length:size*size},(_,i)=>i).filter(i=>!excluded.has(i));for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return new Set(options.slice(0,count));}
export function revealMines(mines:Set<number>,revealed:Set<number>,flags:Set<number>,start:number,size=8):Set<number>{
 const out=new Set(revealed),pending=[start];while(pending.length){const i=pending.pop()!;if(out.has(i)||flags.has(i)||mines.has(i))continue;out.add(i);const neighbors=nearby(i,size);if(!neighbors.some(n=>mines.has(n)))pending.push(...neighbors);}return out;
}
export function randomFree(size:number,occupied:number[]){const options=Array.from({length:size*size},(_,i)=>i).filter(i=>!occupied.includes(i));return options.length?options[Math.floor(Math.random()*options.length)]:null;}
export type Direction='up'|'down'|'left'|'right';
export const DELTA:Record<Direction,[number,number]>={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]};
export type Chase={player:number;hunter:number;gem:number;score:number;steps:number;over:boolean};
export const initialChase=():Chase=>({player:0,hunter:63,gem:27,score:0,steps:0,over:false});
export function chaseMove(state:Chase,direction:Direction):Chase{
 if(state.over)return state;const t=nextSquare(state.player,...DELTA[direction],8);if(t===null)return state;
 let hunter=state.hunter,gem=state.gem,score=state.score;const steps=state.steps+1;
 if(t===hunter)return {...state,player:t,steps,over:true};
 if(t===gem){score++;gem=randomFree(8,[t,hunter])!;}
 if(steps%2===0||score>=5){
 const r=Math.floor(hunter/8),c=hunter%8,tr=Math.floor(t/8),tc=t%8;
 const dr=Math.sign(tr-r),dc=Math.sign(tc-c);
 hunter=nextSquare(hunter,Math.abs(tr-r)>=Math.abs(tc-c)?dr:0,Math.abs(tr-r)>=Math.abs(tc-c)?0:dc,8)??hunter;
 }
 // Keep every collectible visible and reachable unless the round ended.
 if(hunter!==t&&gem===hunter)gem=randomFree(8,[t,hunter])!;
 return {player:t,hunter,gem,score,steps,over:hunter===t};
}
export type Trail={body:number[];direction:Direction;fruit:number|null;score:number;over:boolean;won:boolean};
export function initialTrail():Trail{return {body:[102,101,100],direction:'right',fruit:109,score:0,over:false,won:false};}
export function trailMove(state:Trail,desired:Direction,size=14):Trail{
 if(state.over||state.won)return state;const current=DELTA[state.direction],next=DELTA[desired];const dir=current[0]+next[0]===0&&current[1]+next[1]===0?state.direction:desired;
 const head=nextSquare(state.body[0],...DELTA[dir],size),eating=head===state.fruit;
 if(head===null||state.body.slice(0,eating?undefined:-1).includes(head))return {...state,over:true};
 const body=[head,...state.body];if(!eating)body.pop();const fruit=eating?randomFree(size,body):state.fruit;
 return {body,direction:dir,fruit,score:state.score+(eating?1:0),over:false,won:fruit===null};
}

// Difficulty changes the pace, not the board rules. Keep the original medium
// speed curve and record separate local scores so different modes are comparable.
export const TRAIL_LEVELS = {
 easy:{label:'Easy',start:320,minimum:170,step:6},
 medium:{label:'Medium',start:245,minimum:105,step:8},
 hard:{label:'Hard',start:180,minimum:80,step:9},
 expert:{label:'Expert',start:125,minimum:55,step:10},
} as const;
export type TrailLevel=keyof typeof TRAIL_LEVELS;
export type TrailScores=Record<TrailLevel,number>;
export const TRAIL_BEST_KEY='habari.snake.best.v1';
export const TRAIL_MAX_SCORE=14*14-3;
export const EMPTY_TRAIL_SCORES:TrailScores={easy:0,medium:0,hard:0,expert:0};
export function trailDelay(level:TrailLevel,score:number):number{
 const config=TRAIL_LEVELS[level];
 return Math.max(config.minimum,config.start-Math.max(0,Math.floor(score))*config.step);
}
export function readTrailScores(raw:string|null):TrailScores{
 const scores={...EMPTY_TRAIL_SCORES};
 try{
  const value:unknown=JSON.parse(raw??'null');
  if(!value||typeof value!=='object'||Array.isArray(value))return scores;
  const saved=value as Record<string,unknown>;
  for(const key of Object.keys(scores) as TrailLevel[]){
   const n=saved[key];
   if(typeof n==='number'&&Number.isSafeInteger(n)&&n>=0&&n<=TRAIL_MAX_SCORE)scores[key]=n;
  }
 }catch{/* A malformed or unavailable preference starts with empty scores. */}
 return scores;
}
export function recordTrailScore(scores:TrailScores,level:TrailLevel,score:number):TrailScores{
 if(!Number.isSafeInteger(score)||score<0||score>TRAIL_MAX_SCORE||score<=scores[level])return scores;
 return {...scores,[level]:score};
}
export function trailSwipe(dx:number,dy:number,threshold=18):Direction|undefined{
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.max(Math.abs(dx),Math.abs(dy))<threshold)return undefined;
 return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
}
