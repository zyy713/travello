function outcomePage({heading,progress,options,selected,back,final,image}){
  const letter='abc'[selected];
  const alternatives=options.map(([name,body],i)=>i===selected?'':'<article><b>'+'ABC'[i]+'</b><div><strong>'+esc(name)+'</strong><p>'+esc(body)+'</p></div></article>').join('');
  return '<section class="outcome-page"><div class="outcome-nav"><a href="#map" aria-label="Voyage map · 返回地图">←</a><button id="preview-actions" aria-haspopup="dialog">Try another action ↗<small lang="zh">试试其他行动</small></button></div>'+
    '<div class="encounter"><div><small>'+esc(progress)+' · '+letter.toUpperCase()+'</small>'+title(esc(heading),esc(options[selected][1]))+
    '<div class="outcome-controls"><a href="#'+back+'">Choose again<small lang="zh">返回重选</small></a><button id="confirm-choice" class="primary">'+(final?'View results':'Continue')+'<small lang="zh">'+(final?'继续查看结果':'继续')+'</small></button></div></div>'+
    '<div class="island-art outcome-plate" style="background-image:url(assets/outcomes/'+image+'-'+letter+'.jpg)"></div></div>'+
    '<dialog id="action-preview" aria-labelledby="preview-title"><form method="dialog"><button aria-label="Close · 关闭">×</button></form><h2 id="preview-title">Other actions<small lang="zh">其他行动</small></h2>'+alternatives+'</dialog></section>';
}
function bindActionPreview(){
  const dialog=document.querySelector('#action-preview');
  document.querySelector('#preview-actions').onclick=()=>dialog.showModal();
  dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
}
