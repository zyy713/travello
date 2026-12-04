'use strict';
const gradeSubjects=['语文','数学','外语','物理','化学','生物','历史','地理','政治'];
const studyPaths=[
 ['Engineering & technology','工程与技术类',[2,1],[1,3]],
 ['Design & the built environment','设计与建成环境类',[1,4],[1,7]],
 ['Life & environmental sciences','生命与环境科学类',[0,4],[4,5]],
 ['Society & communication','社会科学与传播类',[3,0],[0,6]],
 ['Business & management','经管类',[3,5],[1,2]],
 ['Mathematical sciences','数学与基础科学类',[5,0],[1,3]]
];
// Fictional institutions and intervals for the portfolio demonstration.
const schoolBands=[
 {min:450,max:499,schools:['青屿应用技术学院','泽川城市学院']},
 {min:500,max:549,schools:['白浦工程学院','南澜学院']},
 {min:550,max:579,schools:['澄海城市学院','临浦科技学院']},
 {min:580,max:609,schools:['松湾理工大学','南川城市大学']},
 {min:610,max:639,schools:['江岚工业大学','东浦综合大学']},
 {min:640,max:669,schools:['明洲科技大学','云浦大学']},
 {min:670,max:750,schools:['华洲大学','北辰研究型大学']}
];
let previewExamTotal=618;
let visitExamTotal=null;
const axisNames=['研究','设计','实施','沟通','开放性','规范'];
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length;
const demoYears=[[5,5,3,4,6,3],[2,5,2,4,2,2],[2,5,2,4,2,2]];
const demoGrades=[[82,90,84,91,84,79,76,89,80],[84,92,86,92,86,null,null,90,null],[85,94,88,93,88,null,null,91,null]];
let visitGrades=Array.from({length:3},()=>Array(9).fill(null));
let previewGrades=demoGrades.map(row=>[...row]);
function yearProfiles(){
 return Object.keys(lands).map(land=>{
  const rounds=Object.values(journal.records).filter(r=>r.land===land&&r.scores?.length===6);
  return rounds.length?axes.map((_,i)=>mean(rounds.map(r=>r.scores[i]))):null;
 });
}
function graduationPage(preview=false){
 const years=preview?demoYears:yearProfiles(),grades=preview?previewGrades:visitGrades;
 const examTotal=preview?previewExamTotal:visitExamTotal;
 const band=schoolBands.find(b=>examTotal!==null&&examTotal>=b.min&&examTotal<=b.max);
 const available=years.filter(Boolean),field=el('field');
 const heading='<h1>Graduation portfolio <small>毕业探索报告</small></h1>';
 if(available.length!==3){field.innerHTML=heading+'<p>Complete all three voyages to see your study options. 完成三个国度后查看综合建议。</p>'+link('Voyage map','map',true);return true}
 const profile=axes.map((_,i)=>mean(years.map(y=>y[i])));
 const matches=studyPaths.map(([en,zh,dims,subjects])=>{
  const interest=mean(dims.map(i=>profile[i]))/6;
  const annual=grades.map(year=>subjects.map(i=>year[i]).filter(Number.isFinite)).filter(v=>v.length).map(mean);
  const academic=annual.length?mean(annual):null;
  return {en,zh,dims,subjects,academic,rank:academic===null?interest:interest*.6+academic/100*.4};
 });
 const withGrades=matches.filter(m=>m.academic!==null);
 const top=(withGrades.length?withGrades:matches).sort((a,b)=>b.rank-a.rank).slice(0,2);
 const rows=years.map((y,i)=>'<tr><th>Y'+(i+1)+'</th>'+y.map(v=>'<td>'+Number(v.toFixed(1))+'</td>').join('')+'</tr>').join('');
 field.innerHTML='<section class="grad">'+(preview?link('Start exploring','home'):link('Travel archive','archive'))+heading+
 (preview?'<p class="sample-label">Sample portfolio · 示例数据</p>':'')+
 '<div class="grad-spread"><div><div class="graduation-art"><img src="assets/academy.png" alt=""></div><table><caption>Three voyages · 三年六维记录（0–6）</caption><thead><tr><th>Year</th>'+axisNames.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
 '<div class="grad-guidance"><h2>Fields to explore <small>专业大类</small></h2>'+
 top.map(m=>'<article>'+mark(m.dims[0])+'<div><h3>'+m.en+'</h3><small>'+m.zh+'</small><p>'+m.dims.map(i=>axisNames[i]+' '+profile[i].toFixed(1)).join(' · ')+' / 6'+(m.academic===null?'':'　｜　'+m.subjects.filter(i=>grades.some(y=>Number.isFinite(y[i]))).map(i=>gradeSubjects[i]).join('、')+'平均 '+m.academic.toFixed(1)+'%')+'</p></div></article>').join('')+
 '<section class="grad-schools"><h2>Schools by score <small>分段院校</small></h2>'+
 (band?'<p class="school-band"><strong>'+band.min+'–'+band.max+'</strong> / 750 <small>最近模考 '+examTotal+' 分</small></p><p class="school-names">'+band.schools.join('　·　')+'</p>':'<p>'+(examTotal===null?'录入最近一次模考总分后，可查看对应分段。':'最近模考 '+examTotal+' 分。示例院校库覆盖 450–750 分。')+'</p>')+
 '<p class="grad-note">院校名称及分段均为虚构示例。</p></section>'+
 '<button id="edit-grades" class="primary">Edit exam record · 编辑成绩</button></div></div></section>';
 el('edit-grades').onclick=()=>{
  const dialog=document.createElement('dialog');dialog.className='voyage-panel grade-dialog';
  dialog.setAttribute('aria-labelledby','grades-title');
  dialog.innerHTML='<button class="panel-close" aria-label="Close · 关闭"></button><h2 id="grades-title">Exam record <small>三年考试成绩</small></h2><p>每学年填一次代表性考试的得分率（得分 ÷ 满分 × 100）。未选或未考的科目留空。</p><form><label class="mock-total">Latest mock exam <small>最近一次模考总分（满分 750）</small><input name="exam-total" type="number" min="0" max="750" step="1" value="'+(examTotal??'')+'"></label><table><thead><tr><th>学科</th><th>高一</th><th>高二</th><th>高三</th></tr></thead><tbody>'+gradeSubjects.map((n,i)=>'<tr><th>'+n+'</th>'+grades.map((y,k)=>'<td><input aria-label="高'+['一','二','三'][k]+n+'得分率" name="g'+k+'-'+i+'" type="number" min="0" max="100" step="any" value="'+(y[i]??'')+'"></td>').join('')+'</tr>').join('')+'</tbody></table><button class="primary">Update report · 更新报告</button></form>';
  document.body.append(dialog);dialog.querySelector('.panel-close').onclick=()=>dialog.close();
  dialog.onclose=()=>{dialog.remove();el('edit-grades')?.focus()};
  dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);const next=grades.map((y,k)=>y.map((_,i)=>{const v=data.get('g'+k+'-'+i);return v===''?null:Number(v)}));const raw=data.get('exam-total');const total=raw===''?null:Number(raw);if(preview){previewGrades=next;previewExamTotal=total}else{visitGrades=next;visitExamTotal=total}dialog.close();route();updateCaptions()};dialog.showModal()
 };
 return true;
}
