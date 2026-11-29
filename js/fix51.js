/* 51차 수정: 무적 · 흑백 필드 중 지속피해 차단 / 공간 조작 즉시 맵 변경 / 회피 대사 / 타로 연출 / 석화 흑백 / HP바 길이 / 연속공격 속도 / 클리어 회복 제거 */
(function(){
CFG.REGEN=0;
const fl=()=>[...new Set([...(run&&run.party||[]),run&&run.enemy,run&&run.enemy2,run&&run.eA].filter(Boolean))];
const st=document.createElement('style');
st.textContent=`.pf.petri img,.pf.petri b{filter:grayscale(1) contrast(.95)}
.brow .bn{width:var(--bnw,4.4em);min-width:0;flex:none}`;
document.head.appendChild(st);

/* ---------- 무적 · 흑백 필드: 지속피해 차단 ---------- */
function lock(f){let v=f.hp;Object.defineProperty(f,'hp',{configurable:true,enumerable:true,get(){return v},set(n){if(n>=v)v=n}})}
function unlock(f){const v=f.hp;delete f.hp;f.hp=v}
const DOT=/ (지속 피해|중독|석화 피해|빙결 피해|저주 피해|눈보라) \d+$/;
const _eot51=endOfTurn;
endOfTurn=function(ev){
 const L=run?fl().filter(f=>f.hp>0&&(run.bw||f.inv>0)):[];
 L.forEach(lock);
 const n0=ev.length;
 try{return _eot51(ev)}
 finally{
  L.forEach(unlock);
  const nm=L.map(f=>f.ch.name);
  for(let i=ev.length-1;i>=n0;i--){const e=ev[i];
   if(typeof e.t==='string'&&DOT.test(e.t)&&nm.some(n=>e.t.startsWith(n+' ')))ev.splice(i,1)}}};

/* ---------- 상태 표시용 스냅샷: 석화 ---------- */
const _snap51=snap;
snap=function(){
 const s=_snap51();
 try{
  const add=(o,f)=>{if(!o||!f)return;o.st=o.st||{};o.st.petri=!!f.petri};
  if(run.dbl){add(s.p,dA());add(s.e,run.eA||run.enemy);add(s.q,dB());add(s.f,run.enemy2)}
  else{add(s.p,run.party[run.active]);add(s.e,run.enemy)}
 }catch(x){}
 return s};
const _pi51=paintInfo;
paintInfo=function(s,fl2,popv){
 _pi51(s,fl2,popv);
 try{
  ['p','e','q','f'].forEach(pos=>{
   const el=document.getElementById(pos+'PF'),o=s&&s[pos];
   if(el)el.classList.toggle('petri',!!(o&&o.st&&o.st.petri))});
  /* HP바와 MP바 길이를 같게 */
  document.querySelectorAll('.hn').forEach(h=>{
   const c=h.parentElement,a=c&&c.querySelector('.bn.hn2'),b=c&&c.querySelector('.bn.mn');
   if(!a||!b)return;
   const n=Math.max(a.textContent.length,b.textContent.length);
   c.style.setProperty('--bnw',Math.max(3.9,n*.6).toFixed(2)+'em')})
 }catch(x){}};

/* ---------- 공간 조작: 사용 즉시 맵 변경 ---------- */
const _pf51=playFx;
playFx=function(fx){
 try{if(fx&&fx.rg){
  const R=REG[fx.rg];
  if(R){
   const b=document.getElementById('bgm');if(b)b.style.backgroundImage=`url(maps/${R.id}.png)`;
   const w=document.querySelector('.where');if(w)w.textContent=`${R.name} · ${run.wave}`+(run.dbl?' · DOUBLE':'');
   if(run)run.trnR=R.id}}}catch(x){}
 return _pf51.apply(this,arguments)};

/* ---------- 재생 직전 이벤트 가공 ---------- */
const _pev51=playEvents;
playEvents=function(ev,done){
 try{
  /* 공간 조작 */
  ev.forEach(e=>{
   if(typeof e.t!=='string'||!e.t.includes('공간을 넘어'))return;
   const id=Object.keys(REG).find(k=>REG[k]&&REG[k].name&&e.t.includes(REG[k].name+'(으)로 이동했다'));
   if(!id)return;
   const im=new Image();im.src=`maps/${id}.png`;
   e.fx={...(e.fx||{k:'up',c:'#9ad0f0'}),rg:id}});
  /* 회피: 대사로 */
  ev.forEach(e=>{
   if(typeof e.t!=='string'||e.disp!==undefined)return;
   const m=/^(.+?)[은는] 공격을 피했다\.?$/.exec(e.t);
   if(m){e.disp=`${m[1]}에게는 맞지 않았다!`;e.pop=null}});
  /* 연속공격: 타격 간격 단축 */
  let a=0;
  const seg=(from,to)=>{
   const idx=[];
   for(let i=from;i<to;i++)if(typeof ev[i].t==='string'&&/에게 \d+ 피해/.test(ev[i].t))idx.push(i);
   if(idx.length>=2)idx.forEach(i=>{ev[i].d=idx.length>=10?300:300})};
  for(let i=1;i<ev.length;i++)if(ev[i].act){seg(a,i);a=i}
  seg(a,ev.length)
 }catch(x){}
 return _pev51(ev,done)};

/* ---------- 타로: 세피로트에서 타로 대사 → 아낙의 차원 → 아낙 등장 ---------- */
const _db51=drawBattle;
drawBattle=function(){
 const an=run&&run.enemy;
 if(run&&run.tarotPending&&an&&an.ch.id==='anax'&&run.phase==='menu'&&!run.dbl){
  run.tarotPending=false;
  const w=run.wave,tr=Object.assign({},an);tr.ch=CHM.tarot;
  run.enemy=tr;run.region='sephirot';MAPS.length=1;MAPS[0]=REG.sephirot;
  run.note=`${josa(CHM.tarot.name,'이/가')} 앞을 가로막는다.`;
  _db51();
  const T='타로 어 드바이치',g=DC.g;
  dlgShow([
   {who:T,col:g,html:'제 이름은 타로 어 드바이치, ‘세상’과 뜻을 함께 하고 있는 사제입니다.'},
   {who:T,col:g,html:'당신의 이름은 무엇인가요?'}],()=>{
   if(!run||run.enemy!==tr||run.wave!==w)return;
   run.enemy=an;run.region='anak';run.trnR='anak';MAPS.length=1;MAPS[0]=REG.anak;
   run.note=`${REG.anak.name}.  ${REG.anak.tip}  아낙이 앞을 가로막는다.`;
   run.dlgSeen=w+':anax';
   _db51();
   dlgShow([{html:`아뛿싸! ${dlgName('타로','g')}에 의해 음양오행의 신, ${dlgName('아낙','g')}이 있는 차원에 오게 되었다!`}])});
  return}
 return _db51.apply(this,arguments)};
})();
