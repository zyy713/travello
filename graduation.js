'use strict';
const gradeSubjects=['语文','数学','外语','物理','化学','生物','历史','地理','政治'];
const studyPaths=[
 ['Biological Sciences','生物科学',[0,4],[5,4],'浙江大学'],
 ['Industrial Design','工业设计',[1,4],[1,3],'同济大学'],
 ['Mechanical Engineering','机械工程',[2,1],[3,1],'浙江大学'],
 ['Journalism','新闻学',[3,0],[0,6],'浙江大学'],
 ['Environmental Engineering','环境工程',[4,2],[4,7],'同济大学'],
 ['Applied Mathematics','数学与应用数学',[5,0],[1,3],'同济大学']
];
const programSources={'浙江大学':'https://ugrs.zju.edu.cn/81365/list.htm','同济大学':'https://sfl.tongji.edu.cn/_upload/article/files/6f/4f/7b7cf35a4913809e75bc18f3b53d/fd889f2d-9a12-4d78-8639-da6a7bfa1088.pdf'};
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
 const available=years.filter(Boolean),field=el('field');
 const heading='<h1>Graduation portfolio <small>毕业探索报告</small></h1>';
 if(available.length!==3){field.innerHTML=heading+'<p>Complete all three voyages to see your study options. 完成三个国度后查看综合建议。</p>'+link('Voyage map','map',true);return true}
 const profile=axes.map((_,i)=>mean(years.map(y=>y[i])));
 const matches=studyPaths.map(([en,zh,dims,subjects,school])=>{
  const interest=mean(dims.map(i=>profile[i]))/6;
  const annual=grades.map(year=>subjects.map(i=>year[i]).filter(Number.isFinite)).filter(v=>v.length).map(mean);
  const academic=annual.length?mean(annual):null;
  return {en,zh,dims,subjects,school,academic,rank:academic===null?interest:interest*.6+academic/100*.4};
 });
 const withGrades=matches.filter(m=>m.academic!==null);
 const top=(withGrades.length?withGrades:matches).sort((a,b)=>b.rank-a.rank).slice(0,2);
 const rows=years.map((y,i)=>'<tr><th>Y'+(i+1)+'</th>'+y.map(v=>'<td>'+Number(v.toFixed(1))+'</td>').join('')+'</tr>').join('');
 field.innerHTML='<section class="grad">'+(preview?link('Start exploring','home'):link('Travel archive','archive'))+heading+
 (preview?'<p class="sample-label">Sample portfolio · 示例数据</p>':'')+
 '<div class="grad-spread"><div><div class="graduation-art"><img src="assets/academy.png" alt=""></div><table><caption>Three voyages · 三年六维记录（0–6）</caption><thead><tr><th>Year</th>'+axisNames.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
 '<div><h2>Majors to explore <small>专业与院校</small></h2>'+top.map(m=>'<article>'+mark(m.dims[0])+'<div><h3>'+m.en+'</h3><small>'+m.zh+'</small><p>'+m.dims.map(i=>axisNames[i]+' '+profile[i].toFixed(1)).join(' · ')+' / 6<br>'+m.subjects.map(i=>gradeSubjects[i]).join('、')+' · '+(m.academic===null?'待录入成绩':m.academic.toFixed(1)+'% 平均得分率')+'</p><a target="_blank" rel="noopener" href="'+programSources[m.school]+'">'+m.school+' · 查看专业 ↗</a></div></article>').join('')+
 '<button id="edit-grades" class="primary">Exam record · 考试成绩</button><p class="grad-note">'+grades.filter(y=>y.some(Number.isFinite)).length+' / 3 学年有成绩。'+(withGrades.length?'按探索表现 60%、相关学科成绩 40% 排序；仅比较有相关成绩的方向。':'录入成绩前，先按探索表现排序。')+' 各学年等权。院校按开设专业列举，录取要求请查当年招生简章。</p></div></div></section>';
 el('edit-grades').onclick=()=>{
  const dialog=document.createElement('dialog');dialog.className='voyage-panel grade-dialog';
  dialog.setAttribute('aria-labelledby','grades-title');
  dialog.innerHTML='<button class="panel-close" aria-label="Close · 关闭"></button><h2 id="grades-title">Exam record <small>三年考试成绩</small></h2><p>每学年填一次代表性考试的得分率（得分 ÷ 满分 × 100）。未选或未考的科目留空。</p><form><table><thead><tr><th>学科</th><th>高一</th><th>高二</th><th>高三</th></tr></thead><tbody>'+gradeSubjects.map((n,i)=>'<tr><th>'+n+'</th>'+grades.map((y,k)=>'<td><input aria-label="高'+['一','二','三'][k]+n+'得分率" name="g'+k+'-'+i+'" type="number" min="0" max="100" step="any" value="'+(y[i]??'')+'"></td>').join('')+'</tr>').join('')+'</tbody></table><button class="primary">Update report · 更新报告</button></form>';
  document.body.append(dialog);dialog.querySelector('.panel-close').onclick=()=>dialog.close();
  dialog.onclose=()=>{dialog.remove();el('edit-grades')?.focus()};
  dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);const next=grades.map((y,k)=>y.map((_,i)=>{const v=data.get('g'+k+'-'+i);return v===''?null:Number(v)}));if(preview)previewGrades=next;else visitGrades=next;dialog.close();route();updateCaptions()};dialog.showModal()
 };
 return true;
}
