// Squares run from a8 to h1. Positive pieces start at the bottom.
const focusChess=(()=>{
 const pawn=1, knight=2, bishop=3, rook=4, queen=5, king=6;
 const ranks=[rook,knight,bishop,queen,king,bishop,knight,rook];
 const orthogonal=[[1,0],[-1,0],[0,1],[0,-1]];
 const diagonal=[[1,1],[-1,1],[1,-1],[-1,-1]];
 const adjacent=[...orthogonal,...diagonal];
 const jumps=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
 const promotions=[queen,rook,bishop,knight];
 const castlingRights={0:8,4:12,7:4,56:2,60:3,63:1};
 const value=[0,100,320,335,500,900,0];
 const inside=(x,y)=>x>=0&&x<8&&y>=0&&y<8;
 const sideOf=piece=>Math.sign(piece);
 const coordinate=square=>'abcdefgh'[square%8]+(8-(square>>3));
 function start(){
  return {board:[...ranks.map(p=>-p),...Array(8).fill(-pawn),...Array(32).fill(0),...Array(8).fill(pawn),...ranks],side:1,rights:15,ep:-1,quiet:0};
 }
 function attacked(board,square,by){
  const x=square%8,y=square>>3;
  for(const dx of [-1,1])if(inside(x+dx,y+by)&&board[(y+by)*8+x+dx]===by*pawn)return true;
  for(const [dx,dy] of jumps)if(inside(x+dx,y+dy)&&board[(y+dy)*8+x+dx]===by*knight)return true;
  for(const [dx,dy] of adjacent){
   for(let n=1;inside(x+n*dx,y+n*dy);n++){
    const piece=board[(y+n*dy)*8+x+n*dx];
    if(!piece)continue;
    if(piece===by*queen||piece===by*(dx&&dy?bishop:rook)||n===1&&piece===by*king)return true;
    break;
   }
  }
  return false;
 }
 function check(position,side=position.side){return attacked(position.board,position.board.indexOf(side*king),-side)}
 function castle(position,side,from,list){
  const {board,rights}=position,home=side===1?60:4;
  if(from!==home||attacked(board,from,-side))return;
  for(const [direction,flag,rookDelta] of [[1,side===1?1:4,3],[-1,side===1?2:8,-4]]){
   if(!(rights&flag)||board[from+rookDelta]!==side*rook)continue;
   if(board[from+direction]||board[from+2*direction]||direction<0&&board[from-3])continue;
   // Remove the king from its starting square when checking its path.
   const crossing=board.slice();crossing[from]=0;
   if(attacked(crossing,from+direction,-side))continue;
   list.push({from,to:from+2*direction,castle:from+rookDelta});
  }
 }
 function possible(position,from){
  const {board,side,ep}=position;
  const x=from%8,y=from>>3,piece=Math.abs(board[from]),moves=[];
  const landing=to=>sideOf(board[to])!==side&&Math.abs(board[to])!==king;
  if(piece===pawn){
   const next=y-side;
   if(!inside(x,next))return moves;
   function add(to,extra={}){
    if(next===0||next===7)for(const promotion of promotions)moves.push({from,to,promotion,...extra});
    else moves.push({from,to,...extra});
   }
   if(!board[next*8+x]){
    add(next*8+x);
    if(y===(side===1?6:1)&&!board[(y-2*side)*8+x])add((y-2*side)*8+x,{double:next*8+x});
   }
   for(const dx of [-1,1]){
    if(!inside(x+dx,next))continue;
    const to=next*8+x+dx,capture=y*8+x+dx;
    if(board[to]&&landing(to))add(to);
    else if(to===ep&&!board[to]&&board[capture]===-side*pawn)add(to,{capture});
   }
   return moves;
  }
  const directions={2:jumps,3:diagonal,4:orthogonal,5:adjacent,6:adjacent}[piece];
  for(const [dx,dy] of directions){
   for(let n=1;inside(x+n*dx,y+n*dy);n++){
    const to=(y+n*dy)*8+x+n*dx;
    if(landing(to))moves.push({from,to});
    if(board[to]||piece===knight||piece===king)break;
   }
  }
  if(piece===king)castle(position,side,from,moves);
  return moves;
 }
 function apply(position,move){
  const {side,rights,quiet}=position,{from,to}=move,board=position.board.slice();
  const piece=board[from],captured=board[to]||move.capture!==undefined;
  board[from]=0;board[to]=move.promotion?side*move.promotion:piece;
  if(move.capture!==undefined)board[move.capture]=0;
  if(move.castle!==undefined){
   board[(from+to)/2]=board[move.castle];board[move.castle]=0;
  }
  return {board,side:-side,rights:rights&~((castlingRights[from]||0)|(castlingRights[to]||0)),
   ep:move.double??-1,quiet:Math.abs(piece)===pawn||captured?0:quiet+1};
 }
 function legal(position,square){
  if(square!==undefined&&sideOf(position.board[square])!==position.side)return [];
  const candidates=square===undefined?position.board.flatMap((p,i)=>sideOf(p)===position.side?possible(position,i):[]):possible(position,square);
  return candidates.filter(move=>!check(apply(position,move),position.side));
 }
 function key(position,moves=legal(position)){
  const ep=moves.some(m=>m.capture!==undefined)?position.ep:-1;
  return [position.board.join(','),position.side,position.rights,ep].join('/');
 }
 function insufficient(board){
  const minors=[];
  for(const [i,p] of board.entries()){
   const piece=Math.abs(p);
   if(piece===pawn||piece===rook||piece===queen)return false;
   if(piece===bishop||piece===knight)minors.push({piece,color:(i+(i>>3))%2});
  }
  return minors.length<=1||minors.every(m=>m.piece===bishop&&m.color===minors[0].color);
 }
 function outcome(position,moves,repeats){
  if(!moves.length)return check(position)?'mate':'stalemate';
  if(insufficient(position.board))return 'material';
  if(repeats>=5)return 'repetition';
  if(position.quiet>=150)return 'seventyFive';
  return '';
 }
 function evaluation(position,side){
  return position.board.reduce((score,p,i)=>{
   const center=7-Math.abs(i%8-3.5)-Math.abs((i>>3)-3.5);
   const type=Math.abs(p);
   return score+side*sideOf(p)*(value[type]+(type===knight||type===bishop?center*4:0));
  },0);
 }
 function computer(position,moves){
  let chosen,highest=-Infinity;
  for(const move of moves){
   const next=apply(position,move),replies=legal(next);
   const score=replies.length?Math.min(...replies.map(reply=>evaluation(apply(next,reply),position.side)))+(check(next)?20:0):check(next)?100000:0;
   if(score>highest){chosen=move;highest=score}
  }
  return chosen;
 }
 return {start,apply,legal,check,key,outcome,coordinate,computer};
})();
