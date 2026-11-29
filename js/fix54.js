/* 54차 수정: 질투를 건 턴 끝에 바로 풀리지 않도록 함 (최소 한 턴 유지 후 은화 판정) */
(function(){
const _eot54=endOfTurn;
endOfTurn=function(ev){
 let L=[];try{L=(typeof fighters==='function'?fighters():[run.party[run.active],run.enemy]).filter(Boolean)}catch(e){}
 const hold=[];
 L.forEach(f=>{
  if(f.jel&&!f.jelOld){hold.push(f);f.jelOld=1;f.jel=0}
  else if(!f.jel)f.jelOld=0});
 const r=_eot54(ev);
 hold.forEach(f=>{if(f.hp>0)f.jel=1;else f.jelOld=0});
 return r};
})();
