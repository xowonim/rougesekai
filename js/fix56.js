/* 56차 수정: 기절은 걸린 뒤 첫 행동을 반드시 막음 / 공방 하락 · 속도 하락은 건 턴에 줄어들지 않음 */
(function(){
const _pf56=perform;
perform=function(a,d,idx,ev){
 if(!(a&&a.stun>0)){if(a)a.stunHit=0;return _pf56(a,d,idx,ev)}
 if(a.stunHit)return _pf56(a,d,idx,ev);
 const w=CFG.STUN_WAKE;CFG.STUN_WAKE=0;
 try{return _pf56(a,d,idx,ev)}finally{CFG.STUN_WAKE=w;a.stunHit=a.stun>0?1:0}};

const KEYS=['dT','slowT'];
const _eot56=endOfTurn;
endOfTurn=function(ev){
 let L=[];try{L=(typeof fighters==='function'?fighters():[run.party[run.active],run.enemy]).filter(Boolean)}catch(e){}
 const hold=[];
 L.forEach(f=>KEYS.forEach(k=>{if(f[k]>0&&f[k]!==f['_s'+k]){hold.push([f,k,f[k]]);f[k]=0}}));
 const r=_eot56(ev);
 hold.forEach(([f,k,v])=>{f[k]=v;f['_s'+k]=v});
 L.forEach(f=>KEYS.forEach(k=>{if(!hold.some(h=>h[0]===f&&h[1]===k))f['_s'+k]=f[k]}));
 return r};
})();
