'use strict';
const $=id=>document.getElementById(id);
const names={A:'行動',P:'計画',M:'管理',C:'発想'};
const axes={R:'プライベートで自然に取る行動',W:'実際の仕事での行動',S:'好む解決方法',U:'共感・納得しやすい考え方',IO:'考えを深める方法'};
const scaleLabels={5:'とても当てはまる',4:'やや当てはまる',3:'どちらともいえない',2:'あまり当てはまらない',1:'まったく当てはまらない'};
const historyKey='apmc-likert-v09-last-completed';
let form=[],answers={},index=0,result=null,previous=null,selectedResultCode=null,tieAnswers={};
function readHistory(){try{const h=JSON.parse(localStorage.getItem(historyKey)||'null');return h&&Array.isArray(h.ids)&&h.ids.length===40&&new Set(h.ids).size===40&&h.ids.every(id=>Number.isInteger(id)&&id>=1&&id<=80)&&Array.isArray(h.candidates)?h:null}catch{return null}}
function saveHistory(){try{localStorage.setItem(historyKey,JSON.stringify({ids:form.map(q=>q.id),candidates:result.candidates,insufficient:result.insufficient,at:new Date().toISOString()}));return true}catch{return false}}
let scrollGeneration=0;
function navigateScroll(target){
 const generation=++scrollGeneration;
 const apply=()=>{if(generation!==scrollGeneration)return;if(target==='top'){const root=document.scrollingElement||document.documentElement;root.scrollTop=0;document.documentElement.scrollTop=0;document.body.scrollTop=0;window.scrollTo(0,0)}else{$('next').scrollIntoView({block:'center',inline:'nearest',behavior:'auto'})}};
 apply();requestAnimationFrame(()=>{if(generation!==scrollGeneration)return;apply();requestAnimationFrame(apply)});
}
function show(id){['home','quiz','tiebreak','result','relationships'].forEach(x=>$(x).hidden=x!==id);navigateScroll('top');}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function panel(){return el('div',undefined,'panel')}
function typeKey(code){return code.slice(0,3)+'-'+code.slice(3)}
function start(){selectedResultCode=null;tieAnswers={};previous=readHistory();form=APMCDailyBank.draw(previous?.ids||[]);answers={};index=0;result=null;show('quiz');render()}
function render(focus=true){
 const q=form[index];
 $('count').textContent='QUESTION '+(index+1)+' / 40';
 $('progress').value=Object.keys(answers).length;
 $('question').textContent=q.text;
 const choices=$('choices');choices.replaceChildren();
 for(const value of [5,4,3,2,1]){
  const b=el('button',undefined,'choice scale-choice scale-'+value);b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(answers[q.id]===value));b.append(el('span',undefined,'dot'),el('span',scaleLabels[value]));b.onclick=()=>{answers[q.id]=value;render(false);$('next').focus({preventScroll:true});navigateScroll('next')};choices.append(b)
 }
 $('back').disabled=index===0;$('next').disabled=answers[q.id]===undefined;
 $('next').textContent=index===39?'診断結果を見る →':'次へ →';
 if(focus){$('question').focus({preventScroll:true});navigateScroll('top')}
}
$('start').onclick=start;$('restart').onclick=start;
$('quit').onclick=()=>{if(confirm('途中の回答を破棄して最初に戻りますか？'))show('home')};
$('back').onclick=()=>{if(index>0){index--;render()}};
$('next').onclick=()=>{if(answers[form[index].id]===undefined)return;if(index<39){index++;render();return}tieAnswers={};finishDiagnosis()};
const tieQuestions={
 R:{title:'普段の自分に、より近い行動はどれですか？',labels:{A:'まず行動して、できることから進める',P:'先に計画や優先順位を整理する',M:'周りの状況に気を配り、整える',C:'新しいアイデアや可能性を考える'}},
 S:{title:'どの進め方を選ぶことが一番好きですか？',labels:{A:'実際に試して、少しずつ成果を出す',P:'情報を比較し、最適な手順を考える',M:'誰もが無理なく続けられる仕組みを整える',C:'今までにない方法や工夫を考える'}},
 U:{title:'周囲の人のどの考え方に、最も共感しますか？',labels:{A:'迷うより先に一歩踏み出す',P:'理由や根拠を確認して判断する',M:'周囲への影響や安定を大切にする',C:'新しい発想や可能性を大切にする'}},
 IO:{title:'考えを深めるとき、どちらがより自然ですか？',labels:{I:'まず情報を集め、聞いたり読んだりしながら頭の中で整理する',O:'まず話す・書く・試すなどして、形にしながら整理する'}}
};
function finishDiagnosis(){
 result=APMCDailyBank.score(answers,form,tieAnswers);
 if(result.tieBreak){
  const {axis,options}=result.tieBreak,q=tieQuestions[axis],host=$('tieChoices');
  $('tieQuestion').textContent=q.title;host.replaceChildren();
  for(const key of options){
   const b=el('button',q.labels[key],'choice scale-choice');b.type='button';
   b.onclick=()=>{b.disabled=true;tieAnswers[axis]=key;finishDiagnosis()};host.append(b);
  }
  show('tiebreak');$('tieQuestion').focus({preventScroll:true});return;
 }
 show('result');renderResult();navigateScroll('top');
 if(!saveHistory())$('status').textContent='ブラウザに出題履歴を保存できませんでした。次回は重複する場合があります。';
}
$('reviewAnswers').onclick=()=>{tieAnswers={};result=null;show('quiz');render()};
function detail(code,parent){
 parent.replaceChildren();
 const base=code.slice(0,3),io=code.slice(-1),t=TYPES[base],key=typeKey(code);
 const card=el('div',undefined,'charcard');
 const figure=el('figure',undefined,'charfigure');
 if(typeof CHARACTER_IMAGES!=='undefined'&&CHARACTER_IMAGES[key]){
  const img=el('img');
  img.src=CHARACTER_IMAGES[key];
  img.alt=`${t.name}（${io==='I'?'インプット型':'アウトプット型'}）のキャラクター`;
  img.loading='lazy';
  figure.append(img);
  figure.append(el('figcaption','診断結果に対応するキャラクター','charcaption'));
  card.append(figure);
 }
 const intro=el('div',undefined,'charintro');
 intro.append(
  el('p',t.tagline,'lead'),
  el('h3','タイプの特徴（仮説）'),
  el('p',t.core),
  el('h3','I/O別の特徴（仮説）'),
  el('p',t[io])
 );
 card.append(intro);
 parent.append(el('div',key,'typecode '+base[0].toLowerCase()),el('h2',t.name+'・'+(io==='I'?'インプット型':'アウトプット型'),'result-type-heading'),card,el('h3','相関図で見るあなたの立ち位置'),APMCCircle.map(code));
 t.sections.forEach((s,i)=>{
  if(s.title==='タイプ相性')return;
  const d=el('details');
  d.open=i===0;
  d.append(el('summary',s.title));
  s.lines.forEach(line=>d.append(el('p',line)));
  parent.append(d);
 });
}

function renderResult(){
 const host=$('resultContent');host.replaceChildren();$('status').textContent='';const r=result,p=panel();host.append(p);
 p.append(el('div','YOUR APMC STYLE / 社会人立ち位置診断','eyebrow'));
 const has=r.candidates.length>0;
 $('copy').disabled=!has;$('openRelationships').hidden=!has;
 if(!has){p.append(el('h1','判定に必要な回答が不足しています','resulttitle'),el('p','もう一度診断して、40問すべてに回答してください。'))}
 else{
  p.append(el('h1','あなたのタイプはこれです','resulttitle'));
  const content=el('div');p.append(content);
  selectedResultCode=r.candidates[0];detail(selectedResultCode,content);
 }
 const stats=panel();host.append(stats);stats.append(el('h2','プライベートと仕事の違い'),el('p','各項目への当てはまり方を0〜100に換算しています。4領域は独立した指標なので、合計100%にはなりません。','note'));
 const expected={R:8,W:8,S:12,U:8,IO:4};
 function bars(axis,parent){parent.append(el('h3',axes[axis]+'（有効 '+r.n[axis]+'/'+expected[axis]+'問）'));for(const [k,v] of Object.entries(r.means[axis])){const row=el('div',undefined,'barrow '+k.toLowerCase()),track=el('div',undefined,'track'),fill=el('div',undefined,'fill');fill.style.width=(v===null?0:v*100)+'%';track.append(fill);row.append(el('span',names[k]||k),track,el('b',v===null?'—':Math.round(v*100)));parent.append(row)}if(!r.ready[axis])parent.append(el('p','回答が不足しているため、この傾向は参考値です。','note'));}
 bars('R',stats);bars('W',stats);
 if(r.ready.R&&r.ready.W){const rank=axis=>Object.entries(r.means[axis]).sort((a,b)=>b[1]-a[1]);const a=rank('R'),b=rank('W');const tops=xs=>xs.filter(x=>xs[0][1]-x[1]<=.125).map(x=>names[x[0]]+'型').join('・');stats.append(el('p','プライベートで高い傾向：'+tops(a)),el('p','仕事で高い傾向：'+tops(b)),el('p','場面によって行動が異なることは自然です。この差から教育の効果や能力、ストレスを断定することはできません。','note'))}
 else stats.append(el('p','回答が不足しているため、仕事とプライベートの比較は確定しません。','note'));
 const extra=panel();host.append(extra);extra.append(el('h2','タイプ判定の内訳'));for(const axis of ['S','U','IO'])bars(axis,extra);
 if(previous){const overlap=form.filter(q=>previous.ids.includes(q.id)).length;const compare=panel();host.append(compare);compare.append(el('h2','前回の診断との比較'),el('p','前回と共通する質問：'+overlap+' / 40問'),el('p','前回のタイプ：'+(previous.candidates.length===1?typeKey(previous.candidates[0]):'旧版のため比較対象外')))}
 host.append(el('p','自己申告に基づく試作版です。自然な行動・好む方法・他者理解から16基本タイプから1タイプを判定し、I/Oを付けます。仕事での実際の行動は別に表示します。実際の能力や適性、診断確率を表すものではありません。','note'));
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('APMC社会人立ち位置診断（試作版）\n診断結果：'+result.candidates.map(c=>typeKey(c)+' '+TYPES[c.slice(0,3)].name).join(' / '));$('status').textContent='コピーしました。'}catch{$('status').textContent='コピーできませんでした。'}};
$('download').onclick=()=>{const at=new Date().toISOString();const rows=[['version','completed_at','position','question_id','slot','context','axis','key','statement','rating_1_to_5','response_label','candidates','insufficient','undifferentiated','tie_break_R','tie_break_S','tie_break_U','tie_break_IO'],...form.map((q,i)=>['0.9.2',at,i+1,q.id,q.slot,q.context,q.axis,q.key,q.text,answers[q.id],scaleLabels[answers[q.id]],result.candidates.join(';'),result.insufficient,result.undifferentiated,tieAnswers.R,tieAnswers.S,tieAnswers.U,tieAnswers.IO])];const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='apmc-likert-v092-response.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='CSV保存を開始しました。'};

$('openRelationships').onclick=()=>{if(!selectedResultCode||result?.insufficient)return;renderRelationships(selectedResultCode,$('relationshipContent'));show('relationships')};
$('returnResult').onclick=()=>show('result');
