/* 46차 수정: 이미지 · 키 로딩 - 시작 전에 이미지를 모두 불러오고, 키(크기)가 맞춰지기 전에는 이미지를 보이지 않게 한다 */
(function(){
const st=document.createElement('style');
st.textContent='.pf>img:not([data-k]){visibility:hidden}#ldc{transition:opacity .35s}#ldc.out{opacity:0;pointer-events:none}';
document.head.appendChild(st);

/* 키 적용: 이미지가 화면에 그려지기 전에 크기와 위치를 맞춘다 */
const pfId=sd=>{
 const el=document.getElementById(sd+'PF');if(!el||!run)return null;
 if(sd==='e')return run.enemy&&run.enemy.ch.id;
 if(sd==='f')return run.enemy2&&run.enemy2.ch.id;
 return el.dataset.id||sideId(sd)};
function sizeAll(){
 if(typeof run==='undefined'||!run)return;
 ['p','e','q','f'].forEach(sd=>{
  const el=document.getElementById(sd+'PF');if(!el)return;
  const id=pfId(sd),h=parseFloat((PROF[id]&&PROF[id].ht)||'')||HT_DEF,k=Math.min(1,h/HT_REF);
  el.querySelectorAll(':scope>img').forEach(im=>{
   const S=im.style;
   S.inset='auto';S.bottom='0';S.left=(50-k*50)+'%';S.width=S.height=(k*100)+'%';S.transformOrigin='50% 50%';
   S.transform=(sd==='e'||sd==='f')?'scaleX(-1)':'none';
   im.dataset.k='1'})})}
new MutationObserver(ms=>{
 for(const m of ms){
  if(m.type==='childList'){
   for(const n of m.addedNodes){
    if(n.nodeType!==1)continue;
    if(n.tagName==='IMG'||(n.querySelector&&n.querySelector('.pf>img'))||(n.classList&&n.classList.contains('pf'))){sizeAll();return}}}}
}).observe(document.body,{childList:true,subtree:true});
const _pr=poseRefresh;
poseRefresh=function(){_pr();sizeAll()};
const _pa=poseApply;
poseApply=function(sd){_pa(sd);sizeAll()};

/* 시작 전 미리 불러오기 */
function load(u){return new Promise(res=>{const im=new Image();im.onload=()=>{(im.decode?im.decode():Promise.resolve()).then(()=>res(true),()=>res(true))};im.onerror=()=>res(false);im.src=u})}
async function preload(){
 const ids=Object.keys(CHM).filter((id,i,a)=>CHM[id]&&CHM[id].id===id&&a.indexOf(id)===i);
 const have=[];
 const V='?v='+IMGV;
 await Promise.all(ids.map(async id=>{
  const r=await Promise.all([
   load(`chars/battle/${id}.gif${V}`),load(`chars/battle/${id}.png${V}`),
   load(`chars/icon/${id}.png${V}`),load(`chars/full/${id}.png${V}`)]);
  if(r[0]||r[1])have.push(id)}));
 /* 전투 이미지가 있는 캐릭터는 피격 · 전투불능 · 공격 이미지까지 */
 await Promise.all(have.map(id=>new Promise(res=>{
  poseLoad(id);
  const t0=Date.now(),iv=setInterval(()=>{
   const m=PMAP[id];
   if((m&&Object.keys(PSUF).every(p=>p in m))||Date.now()-t0>5000){clearInterval(iv);res()}},40)})));
 /* 지역 배경 */
 try{await Promise.all((typeof MAPS!=='undefined'?MAPS:[]).map(m=>load(`maps/${m.id}.png`)))}catch(e){}}
const done=()=>{const c=document.getElementById('ldc');if(c){c.classList.add('out');setTimeout(()=>c.remove(),450)}};
Promise.race([preload(),new Promise(r=>setTimeout(r,9000))]).catch(()=>{}).then(()=>{try{sizeAll()}catch(e){}done()});
})();
