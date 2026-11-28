/* 48차 수정: 지속 피해 · 상태이상 피해 · 필드 효과 피해마다 숫자 색, 효과음, 이펙트를 다르게 */
(function(){
const st=document.createElement('style');
st.textContent='.pop.dm-dot{color:#d9a24a}.pop.dm-psn{color:#b27ae0}.pop.dm-stone{color:#b0aaa0}.pop.dm-ice{color:#8fd9f5}.pop.dm-curse{color:#cf55dc}.pop.dm-snow{color:#e6f3ff;text-shadow:0 0 .5em #8fc8f0}.pop.dm-recoil{color:#ee6a52}.pop.dm-cost{color:#e88aa8}.pop.dm-self{color:#f0b860}';
document.head.appendChild(st);
Object.assign(SFX,{
 sd_dot:()=>{noise(.2,.2,1800,500,0,'bandpass',1.4);tone(300,.22,'triangle',.12,160)},
 sd_psn:()=>{for(let i=0;i<3;i++)tone(rr(220,380),.12,'sine',.1,rr(500,700),i*.07);noise(.3,.08,700,300,0,'lowpass')},
 sd_stone:()=>{tone(90,.2,'square',.16,60,0,{lp:500});noise(.08,.3,900,200,0,'lowpass');noise(.05,.2,3000,1000,.06,'highpass')},
 sd_ice:()=>{[2093,2637,3136].forEach((f,i)=>tone(f,.25,'sine',.05,f*.8,i*.04));noise(.15,.15,6000,2500,0,'highpass')},
 sd_curse:()=>{tone(180,.7,'sawtooth',.08,90,0,{lp:700,vib:[6,15]});tone(270,.6,'sine',.06,135,.05)},
 sd_snow:()=>{noise(.6,.12,400,2400,0,'bandpass',.7);noise(.5,.08,2000,600,.15,'bandpass',.7)},
 sd_recoil:()=>{tone(160,.18,'square',.14,70,0,{lp:900});noise(.1,.25,1800,400,0,'lowpass')},
 sd_cost:()=>{tone(500,.25,'sine',.1,200);noise(.12,.1,1200,300,0,'lowpass')},
 sd_self:()=>{tone(600,.22,'triangle',.1,300,0,{vib:[14,40]});noise(.1,.3,2400,420,0,'lowpass')}});
/* [글자 패턴, 종류, 색, 이펙트 사용 여부] */
const T=[
 [/ 지속 피해 \d+$/,'dot','#d9a24a',0],
 [/ 중독 \d+$/,'psn','#b27ae0',1],
 [/ 석화 피해 \d+$/,'stone','#b0aaa0',1],
 [/ 빙결 피해 \d+$/,'ice','#8fd9f5',1],
 [/ 저주 피해 \d+$/,'curse','#cf55dc',1],
 [/ 눈보라 \d+$/,'snow','#cfe8fb',1],
 [/ 반동 \d+$/,'recoil','#ee6a52',0],
 [/ HP \d+ 소모$/,'cost','#e88aa8',0],
 [/혼란에 빠져 자신을 공격했다/,'self','#f0b860',0]];
const _pe=playEvents;
playEvents=function(ev,done){
 try{ev.forEach(e=>{
  if(typeof e.t!=='string'||!e.pop||e.dmgDone)return;
  const m=T.find(x=>x[0].test(e.t));if(!m)return;
  e.dmgDone=true;
  e.pop={...e.pop,cls:('dot dm-'+m[1])};
  e.sfx='sd_'+m[1];
  if(m[3]&&!e.fx)e.fx={side:e.pop.side,k:'down',c:m[2]}})}catch(x){}
 return _pe(ev,done)};
})();
