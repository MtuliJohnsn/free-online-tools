export type Side='w'|'b';
export type Kind='p'|'n'|'b'|'r'|'q'|'k';
export type Piece={side:Side;kind:Kind};
export type Move={from:number;to:number;promotion?:Kind;castle?:'king'|'queen';enPassant?:boolean};
export type Position={board:(Piece|null)[];turn:Side;rights:string;ep:number|null;halfmove:number;ply:number};
export const opposite=(s:Side):Side=>s==='w'?'b':'w';
export const squareName=(i:number)=>String.fromCharCode(97+i%8)+(8-Math.floor(i/8));
const inside=(r:number,c:number)=>r>=0&&r<8&&c>=0&&c<8;
const at=(r:number,c:number)=>r*8+c;
const row=(i:number)=>Math.floor(i/8);
const col=(i:number)=>i%8;
const knight=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const diagonal=[[-1,-1],[-1,1],[1,-1],[1,1]];
const straight=[[-1,0],[1,0],[0,-1],[0,1]];
const adjacent=[...diagonal,...straight];
export function initialChess():Position{
 const board:(Piece|null)[]=Array(64).fill(null);
 const back:Kind[]=['r','n','b','q','k','b','n','r'];
 for(let c=0;c<8;c++){board[c]={side:'b',kind:back[c]};board[8+c]={side:'b',kind:'p'};board[48+c]={side:'w',kind:'p'};board[56+c]={side:'w',kind:back[c]};}
 return {board,turn:'w',rights:'KQkq',ep:null,halfmove:0,ply:0};
}
export function attacked(board:Position['board'],target:number,by:Side):boolean{
 const r=row(target),c=col(target);
 for(const dc of [-1,1]){const sr=r+(by==='w'?1:-1),sc=c+dc;if(inside(sr,sc)){const p=board[at(sr,sc)];if(p?.side===by&&p.kind==='p')return true;}}
 for(const [dr,dc] of knight){if(inside(r+dr,c+dc)){const p=board[at(r+dr,c+dc)];if(p?.side===by&&p.kind==='n')return true;}}
 for(const [dr,dc] of adjacent){for(let d=1;d<8;d++){const nr=r+dr*d,nc=c+dc*d;if(!inside(nr,nc))break;const p=board[at(nr,nc)];if(!p)continue;if(p.side===by&&(p.kind==='q'||(d===1&&p.kind==='k')||(dr&&dc?p.kind==='b':p.kind==='r')))return true;break;}}
 return false;
}
export function inCheck(p:Position,side=p.turn):boolean{
 const i=p.board.findIndex(x=>x?.side===side&&x.kind==='k');
 return i<0||attacked(p.board,i,opposite(side));
}
function pseudo(p:Position,from:number):Move[]{
 const piece=p.board[from];if(!piece||piece.side!==p.turn)return [];
 const out:Move[]=[],r=row(from),c=col(from),enemy=opposite(piece.side);
 const add=(to:number,extra:Partial<Move>={})=>{
  const dest=p.board[to];if(dest?.side===piece.side||dest?.kind==='k')return;
  if(piece.kind==='p'&&(row(to)===0||row(to)===7)){for(const promotion of ['q','r','b','n'] as Kind[])out.push({from,to,...extra,promotion});}
  else out.push({from,to,...extra});
 };
 if(piece.kind==='p'){
  const dr=piece.side==='w'?-1:1;
  if(inside(r+dr,c)&&!p.board[at(r+dr,c)]){add(at(r+dr,c));const home=piece.side==='w'?6:1;if(r===home&&!p.board[at(r+2*dr,c)])add(at(r+2*dr,c));}
  for(const dc of [-1,1]){if(!inside(r+dr,c+dc))continue;const to=at(r+dr,c+dc);if(p.board[to]?.side===enemy)add(to);else if(p.ep===to&&!p.board[to]&&p.board[at(r,c+dc)]?.side===enemy&&p.board[at(r,c+dc)]?.kind==='p')add(to,{enPassant:true});}
 }else{
  const directions=piece.kind==='n'?knight:piece.kind==='b'?diagonal:piece.kind==='r'?straight:adjacent;
  const limit=piece.kind==='n'||piece.kind==='k'?1:7;
  for(const [dr,dc] of directions){for(let d=1;d<=limit;d++){const nr=r+dr*d,nc=c+dc*d;if(!inside(nr,nc))break;const to=at(nr,nc);add(to);if(p.board[to])break;}}
  if(piece.kind==='k'&&from===(piece.side==='w'?60:4)&&!inCheck(p)){
   const base=from-4;const rights=piece.side==='w'?['K','Q']:['k','q'];
   if(p.rights.includes(rights[0])&&p.board[base+7]?.side===piece.side&&p.board[base+7]?.kind==='r'&&!p.board[from+1]&&!p.board[from+2]&&!attacked(p.board,from+1,enemy)&&!attacked(p.board,from+2,enemy))add(from+2,{castle:'king'});
   if(p.rights.includes(rights[1])&&p.board[base]?.side===piece.side&&p.board[base]?.kind==='r'&&!p.board[from-1]&&!p.board[from-2]&&!p.board[from-3]&&!attacked(p.board,from-1,enemy)&&!attacked(p.board,from-2,enemy))add(from-2,{castle:'queen'});
  }
 }
 return out;
}
export function applyChess(p:Position,m:Move):Position{
 const board=p.board.slice(),piece=board[m.from]!;
 const capture=board[m.to]||m.enPassant;
 board[m.from]=null;board[m.to]={...piece,kind:m.promotion??piece.kind};
 if(m.enPassant)board[at(row(m.from),col(m.to))]=null;
 if(m.castle){const rookFrom=m.castle==='king'?m.from+3:m.from-4,rookTo=m.castle==='king'?m.from+1:m.from-1;board[rookTo]=board[rookFrom];board[rookFrom]=null;}
 let rights=p.rights;
 if(piece.kind==='k')rights=rights.replace(piece.side==='w'?/[KQ]/g:/[kq]/g,'');
 for(const [sq,key] of [[0,'q'],[7,'k'],[56,'Q'],[63,'K']] as const)if(m.from===sq||m.to===sq)rights=rights.replace(key,'');
 return {board,turn:opposite(p.turn),rights,ep:piece.kind==='p'&&Math.abs(m.to-m.from)===16?(m.to+m.from)/2:null,halfmove:piece.kind==='p'||capture?0:p.halfmove+1,ply:p.ply+1};
}
export function legalChess(p:Position,from?:number):Move[]{
 const indices=from===undefined?Array.from({length:64},(_,i)=>i):[from];
 return indices.flatMap(i=>pseudo(p,i)).filter(m=>!inCheck(applyChess(p,m),p.turn));
}
export function positionKey(p:Position):string{
 const ep=p.ep!==null&&legalChess(p).some(m=>m.enPassant)?p.ep:'-';
 return p.board.map(x=>x?x.side+x.kind:'--').join('')+' '+p.turn+' '+p.rights+' '+ep;
}
export function chessStatus(p:Position,history:Position[]=[]):string|null{
 const moves=legalChess(p);
 if(!moves.length)return inCheck(p)?(p.turn==='w'?'Black':'White')+' wins by checkmate':'Draw by stalemate';
 const nonKings=p.board.map((piece,i)=>({piece,i})).filter(x=>x.piece&&x.piece.kind!=='k');
 if(nonKings.length===0||(nonKings.length===1&&['b','n'].includes(nonKings[0].piece!.kind))||(nonKings.length>0&&nonKings.every(x=>x.piece!.kind==='b'&&(row(x.i)+col(x.i))%2===(row(nonKings[0].i)+col(nonKings[0].i))%2)))return 'Draw: insufficient material';
 if(p.halfmove>=100)return 'Draw by fifty-move rule';
 const key=positionKey(p);
 if(history.filter(x=>x.turn===p.turn&&positionKey(x)===key).length>=3)return 'Draw by threefold repetition';
 return null;
}
const values:Record<Kind,number>={p:100,n:320,b:330,r:500,q:900,k:20000};
function evaluate(p:Position,side:Side){
 return p.board.reduce((sum,piece,i)=>{if(!piece)return sum;const center=7-Math.abs(3.5-row(i))-Math.abs(3.5-col(i));const points=values[piece.kind]+(piece.kind==='k'?0:center*3);return sum+(piece.side===side?points:-points);},0);
}
export function computerChess(p:Position):Move|undefined{
 const moves=legalChess(p);if(!moves.length)return undefined;
 let best=moves[0],score=-Infinity;
 for(const move of moves){const next=applyChess(p,move),replies=legalChess(next);let value;
 if(!replies.length)value=inCheck(next)?1e7:0;
 else value=Math.min(...replies.map(reply=>{const after=applyChess(next,reply);if(inCheck(after)&&!legalChess(after).length)return -1e7;return evaluate(after,p.turn);}));
 value+=Math.random()*.2;if(value>score){score=value;best=move;}
 }
 return best;
}
