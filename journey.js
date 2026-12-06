'use strict';
const faces = ['(^_^)','(・_・)','(・o・)','(>_<)','(T_T)','(¬_¬)','(￣▽￣)','(≧▽≦)','(－_－)','(＠_＠)','(＾▽＾)','(˘ω˘)'];
const faceNames = ['Smiling','Neutral','Surprised','Wincing','Tearful','Skeptical','Grinning','Delighted','Unimpressed','Dizzy','Cheerful','Content'];
const options = {shape:['Circle','Square','Triangle'], pattern:['Stripes','Dots','Checks','Plain white'], face:faces};
const labels = {shape:'Shape',pattern:'Pattern',face:'Expression'};
let choice = {shape:0,pattern:0,face:0}, hasChoice=false;
const $ = selector=>document.querySelector(selector);
const traveler=$('#traveler'), model=$('#model'), stage=$('#landscape'), motion=$('#motion');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduceMotion.matches, editing=false, elapsed=0, travel=0, lastTime=null, pending=0, ready=false;
let walkerWidth=250, tileWidth=1320;
const cycleMs=1020, stepLength=57;
const stepMs=cycleMs/2;
const assets={};
function walkingPose(ms,previousMs){
  const step=Math.floor(ms/stepMs);
  const look={shape:step%3,pattern:(step+Math.floor(step/3))%3,face:step%faces.length};
  // Draw heel strike on the first visible frame of a step even if a refresh skips its exact time.
  const landed=step!==Math.floor(previousMs/stepMs);
  const phase=landed?(step%2)/2:(ms%cycleMs)/cycleMs;
  return {look,phase};
}
let pose=walkingPose(0,0);
// Individually measured windows retain the ink edge and transparent bleed of each print.
const bodyWindows = [
  [[42,54,360,370], [442,61,360,357], [826,49,397,367]],
  [[40,448,362,368], [440,458,360,350], [819,442,405,366]],
  [[40,840,367,375], [438,852,363,359], [818,834,410,376]]
];
function bodySize(shape){return [[118,118],[110,102],[149,123]][shape]}
function joint(a,b,length,forward){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
  const h=Math.sqrt(Math.max(0,length*length-d*d/4));
  return {x:(a.x+b.x)/2+forward*h*dy/d,y:(a.y+b.y)/2-forward*h*dx/d};
}
function ink(ctx,a,b,width=3){
  const dx=b.x-a.x,dy=b.y-a.y;
  ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(dy,dx)-Math.PI/2);
  ctx.drawImage(assets.stroke,620,260,15,740,-width/2,-.65,width,Math.hypot(dx,dy)+1.3);ctx.restore();
}
function leg(ctx,phase,hip,rest,far){
  const t=(phase+1)%1, stance=t<.54, u=stance?t/.54:(t-.54)/.46;
  const ease=u*u*(3-2*u), stride=stepLength/2;
  const offset=rest?(far?-13:12):stance?stride-stepLength*u:-stride+stepLength*ease;
  const lift=rest||stance?0:23*Math.sin(Math.PI*u);
  // A rolled foot keeps its lower end on the paper from heel strike through toe-off.
  const tilt=rest?0:stance?(-.28*Math.max(0,1-5*u)+.53*Math.max(0,4*u-3)):.45-.78*ease;
  const toeDX=13*Math.cos(tilt),toeDY=13*Math.sin(tilt);
  const heel={x:hip.x+offset,y:260-lift-Math.max(0,toeDY)},toe={x:heel.x+toeDX,y:heel.y+toeDY};
  const knee=joint(hip,heel,48,1);
  ctx.globalAlpha=far?.77:1;ink(ctx,hip,knee,4.3);ink(ctx,knee,heel,4.3);ink(ctx,heel,toe,4.7);ctx.globalAlpha=1;
}
function arm(ctx,phase,bodyBottom,rest,far,lift){
  const swing=rest?(far?.18:-.12):Math.cos(2*Math.PI*phase);
  const shoulder={x:far?151:115,y:bodyBottom-48};
  const elbow={x:shoulder.x+(far?7:-7)-22*swing,y:shoulder.y+32-4*swing};
  const hand={x:elbow.x+10-20*swing,y:elbow.y+29-7*Math.max(0,-swing)};
  ctx.save();ctx.translate(shoulder.x,shoulder.y);ctx.rotate(lift*(far?-0.85:1.5));ctx.translate(-shoulder.x,-shoulder.y);
  ctx.globalAlpha=far?.77:1;ink(ctx,shoulder,elbow,4);ink(ctx,elbow,hand,4);ctx.restore();
}
function drawTraveler(canvas,look,phase,rest,lift=0,thinking=null){
  const ctx=canvas.getContext('2d');ctx.setTransform(canvas.width/270,0,0,canvas.height/270,0,0);ctx.clearRect(0,0,270,270);
  if(thinking){
    ctx.save();ctx.fillStyle='rgba(63,65,62,0.16)';ctx.beginPath();ctx.ellipse(134,261,29,4.2,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  const down=rest?0:2.4*Math.cos(4*Math.PI*(phase-.10));
  const bottom=181+down, hip={x:132,y:bottom-8};
  leg(ctx,(phase+.5)%1,hip,rest,true);
  if((!thinking?.writing||thinking?.placing))arm(ctx,(phase+.5)%1,bottom,rest,true,lift);
  leg(ctx,phase,hip,rest,false);
  const [w,h]=bodySize(look.shape);
  if(look.pattern===3){
    const crop=bodyWindows[0][look.shape];
    ctx.save();ctx.filter='brightness(0.2)';ctx.drawImage(assets.bodies,...crop,135-w/2,bottom-h,w,h);
    ctx.filter='brightness(0) invert(1)';ctx.drawImage(assets.bodies,...crop,138-w/2,bottom-h+3,w-6,h-6);ctx.restore();
  }else ctx.drawImage(assets.bodies,...bodyWindows[look.pattern][look.shape],135-w/2,bottom-h,w,h);
  const face=thinking?.graduate?'(＾▽＾)':thinking?.equipped?'( •̀ᴗ•́ )':thinking ? (thinking.writing?'(•̀_•́)':'(・_・?)') : faces[look.face],x=143,y=bottom-h*(look.shape===2?.33:.52);
  if(thinking?.graduate){
    const top=bottom-h+4;
    ctx.fillStyle='#354247';ctx.fillRect(115,top-9,40,13);
    ctx.beginPath();ctx.moveTo(94,top-12);ctx.lineTo(132,top-25);ctx.lineTo(176,top-14);ctx.lineTo(137,top-1);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#b83c30';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(170,top-13);ctx.lineTo(170,top+4);ctx.stroke();
    ctx.save();ctx.translate(169,180);ctx.rotate(-.12);ctx.fillStyle='#fffaf0';ctx.strokeStyle='#b83c30';ctx.lineWidth=2;ctx.fillRect(-35,-23,76,49);ctx.strokeRect(-35,-23,76,49);
    ctx.fillStyle='#b83c30';ctx.textAlign='center';ctx.font='bold 10px Arial';ctx.fillText('TRAVELLO',3,-6);ctx.font='10px "Travello Han", sans-serif';ctx.fillText('录取通知书',3,9);ctx.restore();
    ink(ctx,{x:110,y:154},{x:119,y:185},4);ink(ctx,{x:119,y:185},{x:143,y:181},4);
  }else if(thinking?.equipped){
    const elbow={x:179,y:175},hand={x:201,y:149};
    ink(ctx,{x:160,y:155},elbow,4);ink(ctx,elbow,hand,4);
    ctx.save();ctx.lineWidth=6;ctx.strokeStyle='#38403e';ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(hand.x,hand.y);ctx.lineTo(211,135);ctx.stroke();
    ctx.fillStyle='#bfe2ea';ctx.beginPath();ctx.arc(220,119,19,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#b83c30';ctx.beginPath();ctx.arc(227,113,4,0,Math.PI*2);ctx.fill();ctx.restore();
  }else if(thinking?.placing){
    const lift=thinking.rub*2, hand={x:216,y:109+lift};
    ink(ctx,{x:161,y:156},{x:192,y:153},4);ink(ctx,{x:192,y:153},hand,4);
    ctx.fillStyle='#b83c30';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(hand.x+4,hand.y-3,7,0,Math.PI*2);ctx.fill();ctx.stroke();
  }else if(thinking?.writing){
    const dark='#343d3c';
    ctx.save();ctx.translate(167,182);ctx.rotate(-.09);
    ctx.fillStyle='#fffefa';ctx.strokeStyle=dark;ctx.lineWidth=2;
    ctx.fillRect(-23,-25,46,56);ctx.strokeRect(-23,-25,46,56);
    ctx.fillStyle='#73afc2';ctx.fillRect(-10,-28,20,6);
    ctx.fillStyle='#b83c30';ctx.fillRect(-16,-15,14,3);
    for(let j=0;j<3;j++){ctx.fillStyle=dark;ctx.fillRect(-16,-5+j*7,26-j*2,1.3)}
    ctx.restore();
    const hand={x:155+thinking.rub*2,y:179+thinking.rub};
    ink(ctx,{x:108,y:155},{x:117,y:187},4);ink(ctx,{x:117,y:187},hand,4);
    ink(ctx,{x:172,y:154},{x:197,y:179},4);ink(ctx,{x:197,y:179},{x:190,y:193},4);
    ctx.strokeStyle='#b83c30';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(hand.x-3,hand.y+4);ctx.lineTo(hand.x+12,hand.y-11);ctx.stroke();
  }else if(thinking){
    const shoulder={x:135-w*.30,y:bottom-h*.35};
    const elbow={x:shoulder.x-12,y:shoulder.y+21};
    const hand={x:x-25+thinking.rub*3,y:y+10};
    ink(ctx,shoulder,elbow,4);ink(ctx,elbow,hand,4);
    ctx.beginPath();ctx.arc(hand.x,hand.y,2.6,0,2*Math.PI);ctx.fillStyle='#25343a';ctx.fill();
  }else arm(ctx,phase,bottom,rest,false,lift);
  ctx.font='bold 17px "Travello Han", Arial, "PingFang SC", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.lineWidth=3.8;ctx.strokeStyle='#fff';ctx.strokeText(face,x,y);
  ctx.fillStyle='#162c38';ctx.fillText(face,x,y);
}
let thinker=null,thinkerFrame=0,thinkingStart=0,thinkingLook=null;
function setScenarioTraveler(page,key){
  thinker=null;
  const notes=key==='notes'&&document.querySelector('#field .field-notes-scene');
  const writing=Boolean(notes||document.querySelector('#'+page+' .outcome-page'));
  const placing=key==='results'&&document.querySelector('#'+page+' .placing-stage');
  const equipped=key==='claim'&&document.querySelector('#field .claim-stage');
  const graduate=key.startsWith('graduation')&&document.querySelector('#field .graduation-art');
  if(!graduate&&!equipped&&!placing&&!writing&&(!Object.hasOwn(lands,key)||!canEnter(key)||!document.querySelector('#'+page+' .actions')))return;
  const art=notes||graduate||equipped||placing||document.querySelector('#'+page+' .island-art');
  thinker=art.querySelector('canvas')??document.createElement('canvas');
  thinker.dataset.pose=graduate?'graduate':equipped?'equipped':placing?'placing':writing?'writing':'thinking';
  thinker.className='thinking-traveler';thinker.setAttribute('aria-hidden','true');
  if(!thinker.parentNode)art.append(thinker);
  thinkingLook={...(savedLook ?? choice)};
  thinkingStart=performance.now();
}
function animateThinking(){
  cancelAnimationFrame(thinkerFrame);
  if(!thinker||!ready||document.hidden)return;
  const elapsed=performance.now()-thinkingStart;
  const writing=thinker.dataset.pose==='writing';
  const rub=reduceMotion.matches?0:Math.sin(elapsed/(writing?400:420));
  drawTraveler(thinker,thinkingLook,0,true,0,{graduate:thinker.dataset.pose==='graduate',equipped:thinker.dataset.pose==='equipped',writing:writing||thinker.dataset.pose==='placing',placing:thinker.dataset.pose==='placing',rub});
  if(!reduceMotion.matches&&!['graduate','equipped'].includes(thinker.dataset.pose))thinkerFrame=requestAnimationFrame(animateThinking);
}
function measure(){
  for(const canvas of [traveler,model,thinker].filter(Boolean)){
    const width=canvas.getBoundingClientRect().width;
    if(width===0)continue;
    const pixels=Math.ceil(width*window.devicePixelRatio);
    if(canvas.width!==pixels){canvas.width=pixels;canvas.height=pixels;}
  }
  walkerWidth=traveler.getBoundingClientRect().width||walkerWidth;
  tileWidth=Math.max(1000,Math.min(1460,stage.clientWidth*1.12||1320));
  stage.style.setProperty('--tile',tileWidth+'px');stage.style.setProperty('--tile-h',tileWidth/3+'px');
  stage.style.setProperty('--drop',((1-672/724)*tileWidth/3-22)+'px');
  traveler.style.setProperty('--foot-inset',(walkerWidth*10/270)+'px');
  const room=document.querySelector('.room-art').getBoundingClientRect();
  const pad=(document.querySelector('.dressing-stage').clientHeight-room.height)/2;
  model.style.setProperty('--room-floor',(pad+room.height*0.095)+'px');
  model.style.setProperty('--foot-inset',(model.getBoundingClientRect().width*10/270)+'px');
}
let idleTimer=0,armFrame=0,armLift=0;
function stopGesture(){
  clearTimeout(idleTimer);cancelAnimationFrame(armFrame);armLift=0;
}
function scheduleGesture(){
  if(editing && ready && !document.hidden && !reduceMotion.matches)idleTimer=setTimeout(gesture,2600+Math.random()*4400);
}
function gesture(){
  const initial=armLift;
  stopGesture();
  if(!editing || !ready || document.hidden || reduceMotion.matches)return;
  const start=performance.now();
  function tick(now){
    const t=Math.min(1,(now-start)/620);
    armLift=initial*(1-t)+Math.sin(Math.PI*t)**2*(1-initial/2);
    drawTraveler(model,choice,0,true,armLift);
    if(t<1)armFrame=requestAnimationFrame(tick);else{armLift=0;scheduleGesture();}
  }
  armFrame=requestAnimationFrame(tick);
}
function render(){
  if(!ready)return;
  if(editing){$('.look-name').textContent=options.shape[choice.shape]+' · '+options.pattern[choice.pattern];drawTraveler(model,choice,0,true,armLift);model.setAttribute('aria-label',options.shape[choice.shape]+', '+options.pattern[choice.pattern]+', '+faceNames[choice.face]+' expression');return;}
  if($('#home').hidden)return;
  drawTraveler(traveler,pose.look,pose.phase,false);
  stage.style.setProperty('--pan',-(travel%tileWidth)+'px');
}
function frame(now){
  pending=0;
  if(!ready||paused||$('#home').hidden||document.hidden){lastTime=null;return}
  const dt=lastTime===null?0:Math.min(100,Math.max(0,now-lastTime));lastTime=now;
  if(dt>0){
    pose=walkingPose(elapsed+dt,elapsed);
    elapsed+=dt;travel+=dt*stepLength/(cycleMs*.54)*walkerWidth/270;
  }
  render();pending=requestAnimationFrame(frame);
}
function sync(){
  stopGesture();scheduleGesture();animateThinking();
  if(pending)cancelAnimationFrame(pending);pending=0;lastTime=null;
  motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Play walking animation':'Pause walking animation');motion.querySelector('span').textContent=paused?'Play':'Pause';
  render();if(ready&&!$('#home').hidden&&!paused&&!document.hidden)pending=requestAnimationFrame(frame);
}
function updateOptions(){
  for(const b of document.querySelectorAll('#parts button'))b.setAttribute('aria-pressed',String(choice[b.dataset.key]===Number(b.dataset.value)));
}
for(const [key,values] of Object.entries(options)){
  const set=document.createElement('fieldset'),legend=document.createElement('legend'),group=document.createElement('div');
  legend.textContent=labels[key];group.className=key==='face'?'options expressions':'options';
  values.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.key=key;b.dataset.value=i;
    if(key==='face'){b.setAttribute('aria-label',faceNames[i]+' expression');b.title=faceNames[i];}
    b.onclick=()=>{choice={...choice,[key]:i};hasChoice=true;updateOptions();render();gesture();$('#status').textContent='';syncWardrobeActions();};group.append(b);});
  set.append(legend,group);$('#parts').append(set);
}
function route(){
  editing=location.hash==='#wardrobe';
  let key=location.hash.slice(1);
  if(!allowedRoute(key)){history.replaceState(null,'','#map');key='map';}
  if(['','home','map'].includes(key))refreshLocks();
  const fieldPage=renderChapter(key)||renderLilliput(key)||guideRoute(key);
  const parentLand=chapterLand(key);
  if(fieldPage && parentLand && !key.endsWith("-index")){const back=el("field").querySelector(":scope > .map-link,.outcome-nav > a");if(back){back.href="#"+parentLand+"-index";back.textContent="←";back.setAttribute("aria-label","Back to encounters · 返回题目目录");}}
  const page=fieldPage?'field':['wardrobe','festival','map','toolkit'].includes(key)?key:'home';
  for(const id of ['home','wardrobe','map','festival','aftermath','toolkit','field'])$('#'+id).hidden=id!==page;
  document.title=(editing?'Wardrobe':page==='toolkit'?'Field toolkit':page==='map'?'Voyage map':page==='home'?'Journey':'The city festival')+' · Travello';
  if(fieldPage)document.title=$('#field h1').textContent+' · Travello';
  if(editing&&!hasChoice){choice={...pose.look};hasChoice=true;}

  document.querySelectorAll('nav a').forEach(a=>{if(a.hash===(['archive','compare','filed','graduation','graduation-example'].includes(key)||key.startsWith('entry-')?'#archive':editing?'#wardrobe':'#home'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  syncWardrobeActions();setScenarioTraveler(page,key);updateOptions();measure();sync();
}
window.addEventListener('hashchange',()=>{route();const title=document.querySelector('main > section:not([hidden]) h1');title.tabIndex=-1;title.focus({preventScroll:true});window.scrollTo(0,0)});
motion.onclick=()=>{paused=!paused;sync()};document.addEventListener('visibilitychange',sync);
reduceMotion.addEventListener('change',e=>{paused=e.matches;sync()});
window.addEventListener('resize',()=>{measure();render();animateThinking()});
let savedLook=null;
function syncWardrobeActions(){
  const saved=savedLook&&Object.keys(options).every(k=>choice[k]===savedLook[k]);
  $('#save').disabled=Boolean(saved);$('#save').textContent=saved?'Saved':'Save traveler';
  $('#explore').disabled=!saved;
}
$('#explore').onclick=()=>{if(!$('#explore').disabled)location.hash='map';};
$('#save').onclick=()=>{savedLook={...choice};$('#status').textContent='Saved for this visit.';syncWardrobeActions();};
// Each new document starts a fresh demo, including a restored browser-history entry.
function initialVisit(){
  const url=new URL(location.href);
  const previewId='lilliput-results-dec05';
  const preview=url.searchParams.get('preview');
  const fieldPreview=preview==='field-notes'?'notes':preview==='field-toolkit'?'claim':null;
  let showResults=false;
  if(url.searchParams.get('preview')===previewId){
    try{
      const key='travello.preview.'+previewId;
      showResults=!localStorage.getItem(key);
      localStorage.setItem(key,'seen');
    }catch{
      // Removing the preview parameter still makes refresh start a fresh voyage.
      showResults=true;
    }
    url.searchParams.delete('preview');
  }
  if(showResults||fieldPreview){
    const answers=[0,1,2,2,0,1,0,1,2,0,2,2,1,2,2,0,1,0];
    journal.lilliput={[journal.term]:{answers:[...answers],index:17,pending:null}};
    journal.records[recordKey()]={land:'festival',term:journal.term,answers,scores:scoreLilliput(answers),preview:true};
  }
  if(fieldPreview){
    recordAction('harbor','a');
    Object.assign(current(),{placed:true,method:0,preview:true});
  }
  if(url.hash!=='#graduation-example')url.hash=fieldPreview||(showResults?'results':'home');
  history.replaceState(null,'',url);
}
initialVisit();
window.addEventListener('pageshow',event=>{if(event.persisted) location.reload()});
route();
Promise.all(Object.entries({bodies:'assets/traveler-paper-bodies.png',stroke:'assets/limb-stroke-v4.png'}).map(async([key,url])=>{
  const img=new Image();img.src=url;await img.decode();assets[key]=img;
})).then(()=>{ready=true;measure();sync()}).catch(()=>{motion.disabled=true;motion.querySelector('span').textContent='Preview unavailable. Reload to retry.'});

document.fonts.load('16px "Travello Han"', '录取通知书▽').then(()=>{animateThinking();render()});
