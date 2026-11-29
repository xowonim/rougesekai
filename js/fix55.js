/* 55차 수정: 독심 봉인 / 봉인 고정이 건 턴 끝에 바로 한 턴 줄어들지 않도록 함 */
(function(){
const _eot55=endOfTurn;
endOfTurn=function(ev){
 let L=[];try{L=(typeof fighters==='function'?fighters():[run.party[run.active],run.enemy]).filter(Boolean)}catch(e){}
 const hold=[];
 L.forEach(f=>{
  const h={};
  if(f.sealT>0&&!f.sealTOld){h.sealT=f.sealT;f.sealT=0}
  if(f.sealFix>0&&!f.sealFixOld){h.sealFix=f.sealFix;f.sealFix=0}
  if(h.sealT===undefined&&!(f.sealT>0))f.sealTOld=0;
  if(h.sealFix===undefined&&!(f.sealFix>0))f.sealFixOld=0;
  if(h.sealT!==undefined||h.sealFix!==undefined)hold.push([f,h])});
 const r=_eot55(ev);
 hold.forEach(([f,h])=>{
  if(h.sealT!==undefined){f.sealT=h.sealT;f.sealTOld=1}
  if(h.sealFix!==undefined&&f.seal!==null&&f.seal!==undefined){f.sealFix=h.sealFix;f.sealFixOld=1}});
 return r};
})();
