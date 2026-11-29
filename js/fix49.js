/* 49차 수정: 아카이브에서 스킬 이름을 누르면 스킬 설명이 펼쳐진다 */
(function(){
const st=document.createElement('style');
st.textContent='.sk .sf .c{cursor:pointer}.sk .sdsc{grid-column:1/-1;font-size:.8em;line-height:1.6;color:var(--dim);padding:.4em .1em .5em;word-break:keep-all;white-space:normal}';
document.head.appendChild(st);
const open={};
const _d=detHtml;
detHtml=function(id,train){
 const h=_d(id,train);
 if(!train||(typeof arcTab!=='undefined'&&arcTab!=='info'))return h;
 const c=CHM[id];if(!c)return h;
 const t=document.createElement('div');t.innerHTML=h;
 t.querySelectorAll('.sk').forEach((row,i)=>{
  const sf=row.querySelector('.sf'),k=c.sk[i];if(!sf||!k)return;
  sf.setAttribute('onclick',`skD('${id}',${i})`);
  if(open[id+':'+i]&&k.d){const d=document.createElement('div');d.className='sdsc';d.textContent=k.d;row.appendChild(d)}});
 return t.innerHTML};
window.skD=function(id,i){
 const k=id+':'+i;open[k]=!open[k];
 const el=document.getElementById('pdet'),y=el?el.scrollTop:0;
 drawArc();
 const e2=document.getElementById('pdet');if(e2)e2.scrollTop=y};
})();
