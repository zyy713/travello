'use strict';
function canEnter(land){
  const rows=Object.values(journal.records);
  const complete=rows.some(r=>r.land==='festival'&&r.answers?.length===18);
  if(land==='harbor')return complete;
  if(land==='academy')return complete&&rows.some(r=>r.land==='harbor'&&r.submitted);
  return true;
}
function allowedRoute(key){
  if(/^festival-[abc]$/.test(key))return false;
  const land=key.split('-')[0];
  if(!canEnter(land))return false;
  if(['claim','task','notes','review','filed','toolkit'].includes(key))return canEnter('harbor');
  if(['results','board'].includes(key))return canEnter(journal.current)&&(journal.current!=='festival'||current()?.answers?.length===18);
  return true;
}
const seal='<span class="country-seal" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M12 18v-5a8 8 0 0 1 16 0v5" fill="none" stroke="currentColor" stroke-width="3"/><path fill="currentColor" d="M6 17h28v18H6z"/><circle cx="20" cy="24" r="3" fill="white"/><path d="M20 26v4" stroke="white" stroke-width="2"/></svg></span>';
function refreshLocks(){
  ['festival','harbor','academy'].forEach((land,i)=>{
    const locked=!canEnter(land),card=el('map').querySelectorAll('.islands li')[i],home=el('home').querySelectorAll('.atlas-stops li')[i];
    const a=card.querySelector('.primary');
    for(const n of [card,home])n.classList.toggle('country-locked',locked);
    const scene=card.querySelector('.island-art');
    let fastening=scene.querySelector('.parcel-chain');
    if(locked&&!fastening){
      scene.insertAdjacentHTML('beforeend','<svg class="parcel-chain" viewBox="-36 -36 1194 1474" aria-hidden="true"><image href="assets/country-chains.png" width="1122" height="1402"/>'+
        [[70,8],[1054,8],[55,1394],[1060,1394]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><circle r="35" fill="#727573" stroke="#d8dbd8" stroke-width="6"/><path d="M-13 0h26" stroke="#363a38" stroke-width="6" transform="rotate(-35)"/></g>').join('')+'</svg>');
    }else if(!locked&&fastening)fastening.remove();
    const old=home.querySelector('.country-seal');
    if(locked&&!old)home.insertAdjacentHTML('beforeend',seal);
    if(!locked&&old)old.remove();
    if(locked){a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.textContent=i===1?'Finish Lilliput first':'File your harbor report first';}
    else{a.setAttribute('href','#'+land+'-index');a.removeAttribute('aria-disabled');a.textContent='Enter '+lands[land][0];}
  });
}
function scoreLilliput(answers){
  const scores=Array(6).fill(0);
  lilliputBank.forEach((q,i)=>{scores[q.axis]+=q.options[answers[i]].points});
  return scores;
}
function renderLilliput(key){
  if(!['festival','lilliput-feedback'].includes(key))return false;
  journal.current='festival';
  const voyages=journal.lilliput??={};
  const run=voyages[journal.term]??={answers:[],index:0,pending:null};
  const i=Math.min(17,Math.max(0,run.index)),q=lilliputBank[i];
  const field=el('field'),pending=Number.isInteger(run.pending);
  const feedback=key==='lilliput-feedback'&&pending;
  if(key==='lilliput-feedback'&&!pending)history.replaceState(null,'','#festival');
  const img=i?'assets/lilliput/'+q.img:'assets/festival.png';
  const art='<div class="island-art city" style="background-image:url('+img+')"></div>';
  const head='<small class="lilliput-progress">Lilliput · 小人国　'+(i+1)+' / 18</small>';
  field.innerHTML=feedback ? outcomePage({
    heading:q.title[0], progress:'Lilliput · '+(i+1)+' / 18', options:q.options.map(o=>[o.label[0],o.feedback[0]]),
    selected:run.pending, back:'festival', final:i===17, image:'q'+String(i+1).padStart(2,'0')
  }) : link('Voyage map','map')+head+
    '<div class="encounter"><div>'+title(q.title[0],q.story[0])+art+'</div><div class="actions"><h2>What do you do first?</h2>'+q.options.map((o,j)=>'<a href="#lilliput-feedback" data-answer="'+j+'">'+mark((q.axis+j)%6)+'<b>'+'ABC'[j]+'</b>'+esc(o.label[0])+'</a>').join('')+'</div></div>';
  if(feedback)bindActionPreview();
  if(feedback)el('confirm-choice').onclick=()=>{
    run.answers[i]=run.pending;run.pending=null;
    if(i===17){const scores=scoreLilliput(run.answers);
      journal.records[recordKey()]={...current(),land:'festival',term:journal.term,scores,answers:[...run.answers]};location.hash='results';}
    else{run.index=i+1;location.hash='festival';}
  };
  else for(const a of field.querySelectorAll('[data-answer]'))a.onclick=()=>{run.pending=Number(a.dataset.answer);};
  return true;
}
