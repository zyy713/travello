'use strict';
const lands={festival:['Lilliput','The city festival','city'],harbor:['Brobdingnag','The harbor redesign','port'],academy:['Laputa','The floating academy','academy']};
const encounters={
 harbor:['At the giant harbor, crates pile up between the unloading ramp and the carts. The next ship is already alongside.',[
 [0,'Follow a crate from ship to cart.','At the transfer point','The crate spends longer waiting for a cart than crossing the ramp. The crew marks the transfer point for a closer look.'],
 [3,'Ask the crews how shifts hand over.','Between shifts','One crew counts crates. The next counts carts. Hearing both accounts reveals where the handover breaks down.'],
 [1,'Sketch another route across the quay.','A route to discuss','The crew moves two carts along your sketch. A turn that looked clear on paper is too narrow for both.']]],
 academy:['Two workshops on the floating island share a landing platform. Their trial flights are scheduled for the same hour.',[
 [4,'Run a short trial with one glider.','A change in the wind','A short test reveals a crosswind. The workshops shift their launch windows around it.'],
 [1,'Lay out two possible flight schedules.','Two timetables','Pilots compare the two schedules and find a shared landing window.'],
 [5,'Agree on a landing checklist.','Clear to land','Both workshops now wait for the same signal before moving a glider.']]]};
const voyageAxes={
 festival:[['Hands-on making','动手实现'],['Communication & collaboration','沟通协作'],['Observation & analysis','观察分析'],['Analytical reasoning','分析推理'],['Organisation & planning','组织规划'],['Creative expression','创意表达']],
 harbor:[['Job observation','岗位观察'],['Workflow planning','流程规划'],['Task execution','任务执行'],['Team handover','团队交接'],['Process improvement','流程改进'],['Quality checks','质量检查']],
 academy:[['Research framing','课题界定'],['Systems modelling','系统建模'],['Lab practice','实验操作'],['Scientific communication','学术表达'],['Hypothesis testing','假设检验'],['Lab protocols','实验规范']]
};
const stageTitles=['Self-discovery','Work practice','Academic inquiry'];
const stageTitlesZh=['自我探索','职业实践','专业探究'];
const methods=['Observation','Planning','Prototyping','Communication','Experimentation','Standards'];
const blank=()=>({term:1,current:'festival',records:{}});
const journal=blank();
const termName=t=>Number(t)===1?'Autumn':'Spring';
const recordKey=()=>journal.current+'-'+journal.term;
const current=()=>journal.records[recordKey()];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mark=k=>'<span aria-hidden="true" class="print" style="background-position-x:-'+48*k+'px"></span>';
const link=(s,k,primary=false)=>'<a class="'+(primary?'primary':'map-link')+'" href="#'+k+'">'+s+'</a>';
const title=(s,p='')=>'<h1>'+s+'</h1>'+(p?'<p class="deck">'+p+'</p>':'');
function recordAction(land,letter){journal.current=land;const index='abc'.indexOf(letter);if(index<0)return;
 const id=recordKey(),r=journal.records[id]??{};
 const evidence={festival:[[2,4],[1,2],[0,3]],harbor:[[0,2],[3,0],[1,4]],academy:[[4,2],[1,5],[5,3]]};
 const [primary,secondary]=evidence[land][index];
 const scores=[2,2,2,2,2,2];scores[primary]=5;scores[secondary]=4;
 journal.records[id]={...r,land,term:journal.term,letter,scores};}
function radar(record,spokes=false){const scores=record.scores;const pt=(i,r)=>[150+r*Math.sin(i*Math.PI/3),150-r*Math.cos(i*Math.PI/3)].join(',');
 const poly=v=>v.map((r,i)=>pt(i,r)).join(' ');
 return '<svg class="radar" role="img" aria-label="Six-axis token positions, clockwise from ' +voyageAxes[record.land][0][0]+'" viewBox="0 0 300 300">'+Array.from({length:6},(_,i)=>'<polygon points="'+poly(Array(6).fill((i+1)*20))+'" fill="none" stroke="#b6cbd2"/>').join('')+scores.map((n,i)=>'<path d="M150 150 L'+pt(i,120)+'" stroke="#94b3bf"/>').join('')+(spokes?scores.map((n,i)=>'<path d="M150 150 L'+pt(i,n*20)+'" stroke="#b83c30" stroke-width="3"/>').join(''):'<polygon points="'+poly(scores.map(n=>n*20))+'" fill="#85b9cb" fill-opacity=".3" stroke="#b83c30" stroke-width="2"/>')+scores.map((n,i)=>{const [cx,cy]=pt(i,n*20).split(',');return '<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#b83c30"/>'}).join('')+'</svg>';}
const scoresList=r=>'<ol class="scorelist">'+voyageAxes[r.land].map(([en,zh],i)=>'<li><span data-bilingual>'+en+' · '+zh+'</span><strong>'+r.scores[i]+'</strong></li>').join('')+'</ol>';
const el=id=>document.getElementById(id);
function fieldToolReminder(selected){
  const cards=methods.map((method,i)=>
    '<li'+(i===selected?' aria-current="true"':'')+'>'+mark(i)+'<span>'+method+'</span></li>'
  ).join('');
  const tip=el('toolkit').querySelectorAll('.method-list details p')[selected].textContent;
  return '<aside class="field-tool-reminder" aria-labelledby="field-tools-title">'+
    '<h2 id="field-tools-title">Field toolkit</h2><ul>'+cards+'</ul><p>'+esc(tip)+'</p></aside>';
}
function guideRoute(key){
 if(key==='festival'){journal.current='festival';}
 if(key==='graduation'||key==='graduation-example')return graduationPage(key==='graduation-example');
 const field=el('field'),parts=key.split('-'),land=parts[0];let html='';
 if(encounters[land]&&(parts.length===1||/^[abc]$/.test(parts[1]))){journal.current=land;const [story,actions]=encounters[land],context=lands[land];
 if(parts.length===1)html='<div class="encounter"><div>'+title(context[1],story)+'<div class="island-art '+context[2]+'"></div></div><div class="actions"><h2>What do you do first?</h2>'+actions.map(([m,action],i)=>'<a href="#'+land+'-'+'abc'[i]+'">'+mark(m)+'<b>'+'ABC'[i]+'</b>'+action+'</a>').join('')+'</div></div>';
 else{field.innerHTML=outcomePage({heading:context[1],progress:context[0],options:actions.map(a=>[a[1],a[3]]),selected:'abc'.indexOf(parts[1]),back:land,final:true,image:land});bindActionPreview();
 el('confirm-choice').onclick=()=>{recordAction(land,parts[1]);location.hash='results'};return true;}}

 else if(key==='archive'){const rows=Object.entries(journal.records);html=title('Travel archive','Your choices and field notes, from this visit.')+(rows.length?rows.map(([id,r])=>'<article class="ledger"><strong>'+lands[r.land][0]+' · '+termName(r.term)+'</strong><span>'+(r.submitted?'Field report filed':r.placed?'Board recorded':'Round recorded')+'</span>'+link('Open record','entry-'+id)+'</article>').join(''):'<p>Your first entry appears after a voyage choice.</p>')+link('Voyage map','map',true);}
 else if(key.startsWith('entry-')&&journal.records[key.slice(6)]){const r=journal.records[key.slice(6)];journal.current=r.land;journal.term=r.term;html=title(lands[r.land][0]+' · '+termName(r.term))+'<div class="encounter">'+radar(r)+'<div>'+scoresList(r)+(r.submitted?'<h2>Field report</h2><p>'+esc(r.submitted.finding)+'</p><p>'+esc(r.submitted.next)+'</p>':'')+link('Compare semesters','compare',true)+'</div></div>';}
 else if(['results','board','claim','task','notes','review','filed','compare','toolkit'].includes(key)){const r=current();if(!r || (['claim','toolkit','task','notes','review','filed'].includes(key)&&!(r.land==='harbor'&&r.placed))){html=title('Your voyage comes first','Complete a voyage and place the six tokens on your board.')+link('Voyage map','map',true);}
 else if(key==='results'){
 html=title('This round in six dimensions')+(r.preview?'<small class="sample-label">Sample answers · 示例作答</small>':'')+'<a href="#board" class="result-stage" aria-label="Open physical board guide · 查看实体沙盘指引"><img class="result-scenery" alt="" src="assets/'+r.land+'.png"><div class="result-board">'+radar(r,true)+'</div><div class="placing-stage"></div><span class="board-caption">Physical board guide ↗ <small>实体沙盘指引</small></span></a><table class="dimension-strip"><caption>Score by dimension · 六维得分（0–6）</caption><thead><tr>'+voyageAxes[r.land].map(([en,zh])=>'<th scope="col" data-bilingual>'+en+'<small>'+zh+'</small></th>').join('')+'</tr></thead><tbody><tr>'+r.scores.map(v=>'<td>'+v+'</td>').join('')+'</tr></tbody></table>';}
 else if(key==='board'){html=title('Set your physical board','Start at the top and work clockwise. Count outward from the center and place one token on each axis.')+'<div class="encounter">'+radar(r)+'<div>'+scoresList(r)+'<button class="primary" id="placed">I placed all six tokens</button></div></div>';}
 else if(key==='compare'){const one=journal.records[r.land+'-1'],two=journal.records[r.land+'-2'];html=title('Semester comparison',lands[r.land][0]+' · Autumn and spring')+(one&&two?'<table><thead><tr><th>Dimension</th><th>Autumn</th><th>Spring</th></tr></thead><tbody>'+voyageAxes[r.land].map(([en,zh],i)=>'<tr><td data-bilingual>'+en+' · '+zh+'</td><td>'+one.scores[i]+'</td><td>'+two.scores[i]+'</td></tr>').join('')+'</tbody></table>':'<p>Complete the other semester in this country to compare the two rounds.</p><a class="map-link" id="other-term" href="#'+r.land+'-index">Explore the other semester · 进入另一学期</a>')+'<label class="fieldlabel">What would you approach differently?<textarea id="reflection">'+esc(r.reflection)+'</textarea></label>'+link('Back to archive','archive',true);}
 else if(key==='claim'||key==='toolkit'){if(key==='toolkit')return false;html='<div class="claim-layout"><div>'+title('Your field toolkit','You unlocked six tools in the harbor. Take one to the school cafeteria and find out where the lunch queue slows down.')+
 '<ul class="claim-methods">'+methods.map((m,i)=>'<li>'+mark(i)+'<span>'+m+'</span></li>').join('')+'</ul>'+link('Explore the methods','toolkit',true)+
 '</div><div class="claim-stage" role="img" aria-label="Your traveler raises an observation lens by the lunch queue"><img src="assets/lunch.png" alt=""></div></div>';}
 else if(key==='task'){html=title('The lunchtime queue','Investigate one school lunch period. Find where the line slows, what happens there and one change worth testing.')+'<label class="fieldlabel">Field method<select id="selected-method">'+methods.map((m,i)=>'<option value="'+i+'" '+(i===(r.method??0)?'selected':'')+'>'+m+'</option>').join('')+'</select></label>'+link('Start field notes','notes',true);}
 else if(key==='notes'){
   const prompts=[['process','What did you observe?'],['finding','What did you discover?'],['next','What would you try next?']];
   const inputs=prompts.map(([name,label])=>'<label class="fieldlabel">'+label+'<textarea required maxlength="2000" name="'+name+'">'+esc(r.draft?.[name])+'</textarea></label>').join('');
   html='<div class="field-notes-layout"><div class="field-notes-heading">'+title('Field notes',methods[r.method??0]+' · The lunchtime queue')+'</div>'+
     '<div class="field-notes-scene" role="img" aria-label="A traveler writes beside the lunchtime queue, with three completed observation sheets on the ground.">'+
     '<img src="assets/lunch.png" width="1536" height="1024" alt="">'+
     '<svg class="scattered-notes" viewBox="0 0 160 44" aria-hidden="true" fill="none" stroke-linejoin="round">'+
     '<g transform="translate(5 12) rotate(-12)"><path d="M1 4 32 0 42 19 9 24Z" fill="#fffaf2" stroke="#40413e"/><path d="m8 8 11-2" stroke="#b83c30" stroke-width="2"/><path d="m10 12 18-3m-16 7 13-2" stroke="#40413e"/></g>'+
     '<g transform="translate(64 4) rotate(9)"><path d="m0 3 28-3 10 15-30 5Z" fill="#fffefa" stroke="#40413e"/><path d="m7 7 11-2" stroke="#78afc2" stroke-width="2"/><path d="m9 11 16-3m-14 6 9-1" stroke="#40413e"/></g>'+
     '<g transform="translate(104 24) rotate(-5)"><path d="m0 1 34 1 10 12-38 3Z" fill="#fffaf2" stroke="#40413e"/><path d="m7 5 9 .2" stroke="#b83c30" stroke-width="2"/><path d="m10 9 21-.4m-19 4 13-.6" stroke="#40413e"/></g></svg></div>'+
     '<form id="field-form">'+fieldToolReminder(r.method??0)+inputs+'<button class="primary">Review submission</button></form></div>';
 }
 else if(key==='review'&&r.draft?.finding){html=title('Review your field report',methods[r.method??0])+['process','finding','next'].map((k,i)=>'<article class="ledger"><strong>'+['Observation','Finding','Next step'][i]+'</strong><p>'+esc(r.draft[k])+'</p></article>').join('')+'<div class="action-pair"><button class="primary" id="submit-report">File in travel archive</button>'+link('Edit field notes','notes')+'</div>';}
 else if(key==='filed'&&r.submitted){html=title('Filed in your archive','Your field report is saved with the Brobdingnag round.')+link('Open travel archive','archive',true);}
 else html=title('Field report')+link('Continue field notes','notes',true);
 }else return false;
 field.innerHTML=link('Voyage map','map')+html;
 if(key==='archive'&&yearProfiles().every(Boolean))field.insertAdjacentHTML('beforeend',link('Graduation portfolio · 毕业探索报告','graduation',true));
 const r=current();if(el('placed'))el('placed').onclick=()=>{r.placed=true;location.hash=r.land==='harbor'?'claim':r.land==='academy'?'graduation':'archive'};
 if(el('selected-method'))el('selected-method').onchange=e=>{r.method=Number(e.target.value);};
 if(el('field-form')){const form=el('field-form');form.oninput=()=>{r.draft=Object.fromEntries(new FormData(form));};form.onsubmit=e=>{e.preventDefault();r.draft=Object.fromEntries(new FormData(form));location.hash='review'};}
 if(el('submit-report'))el('submit-report').onclick=()=>{r.submitted={...r.draft,method:r.method??0};location.hash='filed'};
 if(el('other-term'))el('other-term').onclick=()=>{journal.term=r.term===1?2:1};
 if(el('reflection'))el('reflection').oninput=e=>{r.reflection=e.target.value;};return true;}
