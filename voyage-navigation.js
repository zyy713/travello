function progressMap(items,done,destination){
    const pos=i=>{const row=Math.floor(i/6),col=i%6;return [62+(row%2?5-col:col)*102,65+row*90]};
    const points=Array.from({length:items.length+1},(_,i)=>i===18?[623,245]:pos(i));
    const [en,zh]=items[done]||['View results','查看结果'];
    const label='<span class="stop-name" data-bilingual>'+esc(en)+'<small lang="zh">'+esc(zh)+'</small></span>';
    const stop=destination?'<a class="current-stop" href="#'+destination+'">'+label+'<span aria-hidden="true">→</span></a>':label;
    const [x,y]=points[done];return ('<p>'+done+' / '+items.length+' completed</p><div class="progress-atlas"><svg viewBox="0 0 650 300" aria-label="Journey progress"><polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#78afc2" stroke-width="4"/><polyline points="'+points.slice(0,done+1).map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#b83c30" stroke-width="5"/>'+points.map(([cx,cy],i)=>'<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="'+(i<=done?'#b83c30':'#78afc2')+'" stroke="none"/><text x="'+cx+'" y="'+(cy+24)+'" text-anchor="middle">'+(i===items.length?'✓':String(i+1).padStart(2,'0'))+'</text>').join('')+'</svg><canvas width="270" height="270" style="left:'+x/6.5+'%;top:'+y/3+'%"></canvas></div>'+stop);
}
function chapterLand(key){
  if(key==='lilliput-feedback')return 'festival';
  const land=key.split('-')[0];
  return Object.hasOwn(lands,land)?land:null;
}
function chapterStatus(land){
  const items=land==='festival'?lilliputBank.map(q=>q.title):[[lands[land][1],land==='harbor'?'港口改造':'空中学院']];
  const record=journal.records[land+'-'+journal.term];
  const done=Math.min(items.length,land==='festival'?Math.max(journal.lilliput?.[journal.term]?.answers.length||0,record?.answers?.length||0):Number(!!record?.letter));
  return {items,done};
}
function renderChapter(key){
  const land=chapterLand(key);
  if(!land||key!==land+'-index')return false;
  journal.current=land;const {items,done}=chapterStatus(land);
  el('field').innerHTML='<a class="map-link" href="#map">← Voyage map</a><h1>'+lands[land][0]+'</h1><section class="chapter-route">'+progressMap(items,done,done===items.length?'results':land)+'</section><details class="chapter-directory"><summary>All encounters · 全部情境</summary><ol class="chapter-list">'+items.map(([en,zh],i)=>{
    const active=i===done, tag=active?'a':'div';
    return '<li><'+tag+(active?' href="#'+land+'" aria-current="step"':'')+'><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(en)+'<small>'+esc(zh)+'</small></span><i>'+ (active?'Continue →':i<done?'✓':'—')+'</i></'+tag+'></li>';
  }).join('')+'</ol></details>';const canvas=el('field').querySelector('canvas');function paintRoute(){if(!canvas.isConnected)return;if(ready)drawTraveler(canvas,savedLook||choice,0,true);else if(!motion.disabled)setTimeout(paintRoute,100)}requestAnimationFrame(paintRoute);return true;
}
function openVoyagePanel(kind){
  const land=chapterLand(location.hash.slice(1))||journal.current,{items,done}=chapterStatus(land);
  const dialog=document.createElement('dialog');dialog.className='voyage-panel';dialog.setAttribute('aria-labelledby','panel-name');
  dialog.innerHTML='<button class="panel-close" aria-label="Close · 关闭"></button><h2 id="panel-name">'+(kind==='map'?lands[land][0]+' · Progress <small>查看进度</small>':'Wardrobe <small>更衣室</small>')+'</h2>';
  document.body.append(dialog);const look={...(savedLook||choice)};
  if(kind==='map'){
    dialog.insertAdjacentHTML('beforeend',progressMap(items,done));
  }else{
    dialog.insertAdjacentHTML('beforeend','<div class="panel-changing"><div>'+Object.entries(options).map(([k,v])=>'<fieldset><legend>'+labels[k]+'</legend>'+v.map((s,i)=>'<button data-part="'+k+'" data-value="'+i+'" aria-pressed="'+(look[k]===i)+'">'+esc(s)+'</button>').join('')+'</fieldset>').join('')+'</div><div class="fitting-booth"><canvas width="540" height="540" role="img" aria-label="Traveler outfit preview"></canvas></div></div><button class="primary panel-save">Save outfit <small>保存装扮</small></button>');
    dialog.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{look[b.dataset.part]=Number(b.dataset.value);dialog.querySelectorAll('[data-part]').forEach(t=>t.setAttribute('aria-pressed',look[t.dataset.part]===Number(t.dataset.value)));paint()});
    dialog.querySelector('.panel-save').onclick=()=>{savedLook={...look};choice={...look};hasChoice=true;thinkingLook={...look};animateThinking();updateOptions();syncWardrobeActions();dialog.close()};
  }
  function paint(){if(ready)drawTraveler(dialog.querySelector('canvas'),look,0,true)}
  dialog.querySelector('.panel-close').onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.showModal();paint();if(!ready){const wait=setInterval(()=>{if(!dialog.open||ready){clearInterval(wait);if(dialog.open)paint()}},100)}
}
document.addEventListener('click',e=>{
  const nav=e.target.closest('nav a');if(!nav)return;
  if(nav.hash==='#progress'){e.preventDefault();openVoyagePanel('map');return}
  if(nav.hash!=='#wardrobe'||['','#home','#wardrobe'].includes(location.hash))return;
  e.preventDefault();openVoyagePanel('wardrobe');
});
