'use strict';
const $=id=>document.getElementById(id);
const names={A:'行動',P:'計画',M:'管理',C:'発想'};
const axes={B:'行動の傾向',S:'好む解決方法',U:'共感・納得しやすい考え方',IO:'考えを深める方法'};
const contexts={work:'仕事面',private:'プライベート面'};
const scaleLabels={5:'とても当てはまる',4:'やや当てはまる',3:'どちらともいえない',2:'あまり当てはまらない',1:'まったく当てはまらない'};
const historyKey='apmc-likert-v09-last-completed';
let form=[],answers={},index=0,result=null,previous=null,tieAnswers={};
function readHistory(){try{const h=JSON.parse(localStorage.getItem(historyKey)||'null');return h&&Array.isArray(h.ids)&&h.ids.length===40&&new Set(h.ids).size===40&&h.ids.every(id=>Number.isInteger(id)&&id>=1&&id<=80)&&(Array.isArray(h.candidates)||(typeof h.work==='string'&&typeof h.private==='string'))?h:null}catch{return null}}
function saveHistory(){try{localStorage.setItem(historyKey,JSON.stringify({ids:form.map(q=>q.id),version:'0.9.3',work:result.profiles.work.code,private:result.profiles.private.code,insufficient:result.insufficient,at:new Date().toISOString()}));return true}catch{return false}}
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
function start(){tieAnswers={};previous=readHistory();form=APMCDailyBank.draw(previous?.ids||[]);answers={};index=0;result=null;show('quiz');render()}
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
 B:{title:'自分に、より近い行動はどれですか？',labels:{A:'まず行動して、できることから進める',P:'先に計画や優先順位を整理する',M:'周りの状況に気を配り、整える',C:'新しいアイデアや可能性を考える'}},
 S:{title:'どの進め方を選ぶことが一番好きですか？',labels:{A:'実際に試して、少しずつ成果を出す',P:'情報を比較し、最適な手順を考える',M:'誰もが無理なく続けられる仕組みを整える',C:'今までにない方法や工夫を考える'}},
 U:{title:'周囲の人のどの考え方に、最も共感しますか？',labels:{A:'迷うより先に一歩踏み出す',P:'理由や根拠を確認して判断する',M:'周囲への影響や安定を大切にする',C:'新しい発想や可能性を大切にする'}},
 IO:{title:'考えを深めるとき、どちらがより自然ですか？',labels:{I:'まず情報を集め、聞いたり読んだりしながら頭の中で整理する',O:'まず話す・書く・試すなどして、形にしながら整理する'}}
};
function finishDiagnosis(){
 result=APMCDailyBank.score(answers,form,tieAnswers);
 if(result.tieBreak){
  const {context,axis,key:tieKey,options}=result.tieBreak,q=tieQuestions[axis],host=$('tieChoices');
  $('tieContext').textContent=contexts[context]+'の最終確認';
  $('tieQuestion').textContent=(context==='work'?'仕事では、':'プライベートでは、')+q.title;host.replaceChildren();
  for(const key of options){
   const b=el('button',q.labels[key],'choice scale-choice');b.type='button';
   b.onclick=()=>{b.disabled=true;tieAnswers[tieKey]=key;finishDiagnosis()};host.append(b);
  }
  show('tiebreak');$('tieQuestion').focus({preventScroll:true});return;
 }
 show('result');renderResult();navigateScroll('top');
 if(!result.insufficient&&!saveHistory())$('status').textContent='ブラウザに出題履歴を保存できませんでした。次回は重複する場合があります。';
}
$('reviewAnswers').onclick=()=>{tieAnswers={};result=null;show('quiz');render()};
const privateDescriptions={
 ACM:['興味を持ったことに自分から挑戦し、新しい趣味や体験を開拓するタイプ。','新しい場所や活動に誘うとき、周囲の人のペースや準備も尊重すると楽しみを共有しやすくなります。'],
 AAC:['思い立ったらすぐに動き、楽しい機会を逃さず行動するタイプ。','予定や買い物など大きな決断では、一度条件を確認する時間を取ると安心です。'],
 AAP:['好きなことや決めた目標に着実に取り組み、最後まで続けるタイプ。','予定どおりに進まないときも、休息や目標の見直しを取り入れると無理なく続けられます。'],
 APM:['時間や予算を意識して、やりたいことを効率よく実現するタイプ。','効率だけを優先せず、周りの人が楽しめる余裕も残すと充実しやすくなります。'],
 PAC:['面白そうなアイデアを現実の予定や楽しみに変えていくタイプ。','計画がまとまったら小さく実行し、実際の感想をもとに調整すると楽しみが広がります。'],
 PPA:['目標や旅行、趣味の予定を整理し、納得できる道筋を考えるタイプ。','計画に余白を作って、思いがけない出来事も楽しめるようにすると柔軟に過ごせます。'],
 PPM:['予算や予定を先に確認し、安心して楽しめる準備を大切にするタイプ。','準備が整わなくても小さく試せる範囲を見つけると、新しい楽しみが増えます。'],
 PMC:['状況を見ながら予定や方法を組み替え、無理のない選択をするタイプ。','変更するときは、自分や周りの人が大切にしたいことも確かめておくと安心です。'],
 MPA:['友人や家族との集まりで、予定や役割を整え、皆で楽しめるようにするタイプ。','全員を気にかけるだけでなく、自分が楽しみたいことも伝えると負担が偏りにくくなります。'],
 MMP:['身の回りや生活を整え、安心できる状態を保つことを大切にするタイプ。','決めた方法にこだわりすぎず、相手のやり方や新しい選択肢にも余裕を持てると楽になります。'],
 MMC:['友人や家族の異なる意見を受け止め、居心地のよい関係を作るタイプ。','周囲に合わせるだけでなく、自分の希望や境界線も言葉にすると関係を続けやすくなります。'],
 MCA:['困っている人を自然に気にかけ、相手が楽しめるように工夫するタイプ。','相手が必要としている助けを聞き、自分の時間も確保すると無理なく支えられます。'],
 CMP:['将来の楽しみや新しい可能性を思い描くことが好きなタイプ。','大きなイメージを小さな予定に分けて、一つずつ試すと実現に近づきます。'],
 CCM:['身近なものに新しい使い方を見つけ、日常を自分なりに工夫するタイプ。','アイデアが増えすぎたときは、今楽しみたい一つを選ぶと形にしやすくなります。'],
 CCA:['好奇心のまま新しい場所や趣味を試し、体験を楽しむタイプ。','気になったことを試しながら、安全や予算、周りの人との約束も確認すると安心です。'],
 CAP:['思いついたアイデアを作品や体験など、具体的な形にすることが好きなタイプ。','作ることに集中しながら、途中で振り返る時間を作ると自分らしい形に仕上げやすくなります。']
};
const ioName=code=>code.endsWith('I')?'インプット型':'アウトプット型';
const formatType=code=>typeKey(code)+' '+TYPES[code.slice(0,3)].name+'（'+ioName(code)+'）';
function imageFor(code){
 const key=typeKey(code),t=TYPES[code.slice(0,3)];
 if(typeof CHARACTER_IMAGES==='undefined'||!CHARACTER_IMAGES[key])return null;
 const img=el('img');img.src=CHARACTER_IMAGES[key];img.alt=t.name+'（'+ioName(code)+'）のキャラクター';img.loading='lazy';return img;
}
function openRelationship(context){
 const code=result?.profiles[context]?.code;if(!code)return;
 const host=$('relationshipContent');renderRelationships(code,host);
 const label=el('p','あなたの'+contexts[context]+'：'+formatType(code),'context-label');
 host.insertBefore(label,host.firstChild);show('relationships');
}
function overviewCard(context,code){
 const base=code.slice(0,3),t=TYPES[base],card=el('article',undefined,'profile-card '+base[0].toLowerCase());
 card.append(el('h2',context==='work'?'仕事でのあなた':'プライベートでのあなた','context-heading'),el('div',typeKey(code),'typecode'),el('h3',t.name,'profile-name'),el('p',ioName(code),'profile-io'));
 const img=imageFor(code);if(img)card.append(img);
 card.append(el('p',context==='work'?t.tagline:privateDescriptions[base][0],'profile-summary'));
 const b=el('button',contexts[context]+'の相性を見る','secondary');b.type='button';b.onclick=()=>openRelationship(context);card.append(b);return card;
}
function detailPanel(context,code){
 const base=code.slice(0,3),io=code.slice(-1),t=TYPES[base],p=panel();
 p.append(el('h2',contexts[context]+'の詳しい解説'),el('div',formatType(code),'typecode '+base[0].toLowerCase()));
 if(context==='work'){
  p.append(el('h3','仕事での強み（仮説）'),el('p',t.core),el('h3','考えを深める方法'),el('p',t[io]));
  t.sections.forEach((s,i)=>{if(s.title==='タイプ相性')return;const d=el('details');d.open=i===0;d.append(el('summary',s.title));s.lines.forEach(line=>d.append(el('p',line)));p.append(d)});
 }else{
  p.append(el('h3','日常での傾向（仮説）'),el('p',privateDescriptions[base][0]),el('h3','人との関わり・過ごし方'),el('p',privateDescriptions[base][1]),el('h3','考えを深める方法'),el('p',io==='I'?'情報や相手の話を受け取り、じっくり整理することで考えが深まる傾向があります。':'話す・書く・試すなど、外に表現しながら考えが深まる傾向があります。'));
 }
 const map=el('details');map.append(el('summary',contexts[context]+'の相関図'),APMCCircle.map(code));p.append(map);return p;
}
function bars(profile,axis,parent){
 const expected={B:8,S:4,U:4,IO:4};
 parent.append(el('h3',axes[axis]+'（有効 '+profile.n[axis]+'/'+expected[axis]+'問）'));
 for(const [k,v] of Object.entries(profile.means[axis])){
  const row=el('div',undefined,'barrow '+k.toLowerCase()),track=el('div',undefined,'track'),fill=el('div',undefined,'fill');fill.style.width=(v===null?0:v*100)+'%';track.append(fill);row.append(el('span',names[k]||k),track,el('b',v===null?'—':Math.round(v*100)));parent.append(row)
 }
}
function renderResult(){
 const host=$('resultContent');host.replaceChildren();$('status').textContent='';const r=result,p=panel();host.append(p);
 p.append(el('div','YOUR APMC STYLE / 社会人立ち位置診断','eyebrow'));
 const work=r.profiles.work.code,privateCode=r.profiles.private.code,has=!!(work&&privateCode);
 $('copy').disabled=!has;$('download').disabled=!has;
 if(!has){p.append(el('h1','判定に必要な回答が不足しています','resulttitle'),el('p','もう一度診断して、40問すべてに回答してください。'));return}
 p.append(el('h1','あなたのタイプはこれです','resulttitle'));
 const cards=el('div',undefined,'profile-grid');cards.append(overviewCard('work',work),overviewCard('private',privateCode));p.append(cards);
 p.append(el('p',work===privateCode?'仕事とプライベートで同じタイプになりました。':work.slice(0,3)===privateCode.slice(0,3)?'基本タイプは同じですが、考えを深める方法（I/O）が場面によって異なります。':'仕事とプライベートで異なるタイプになりました。場面によって振る舞いが変わることは自然です。','note'));
 const stats=panel();host.append(stats);stats.append(el('h2','仕事とプライベートの傾向比較'),el('p','各項目への当てはまり方を0〜100に換算しています。4領域は独立した指標なので、合計100%にはなりません。','note'));
 const grid=el('div',undefined,'profile-stats');for(const context of ['work','private']){const column=el('div');column.append(el('h3',contexts[context],'context-heading'));bars(r.profiles[context],'B',column);const d=el('details');d.append(el('summary','解決方法・共感・I/Oの内訳'));for(const axis of ['S','U','IO'])bars(r.profiles[context],axis,d);column.append(d);grid.append(column)}stats.append(grid);
 host.append(detailPanel('work',work),detailPanel('private',privateCode));
 if(previous){const overlap=form.filter(q=>previous.ids.includes(q.id)).length;const compare=panel();host.append(compare);compare.append(el('h2','前回の診断との比較'),el('p','前回と共通する質問ID：'+overlap+' / 40問'));
  if(previous.version==='0.9.3'&&previous.work&&previous.private&&TYPES[previous.work.slice(0,3)]&&TYPES[previous.private.slice(0,3)])compare.append(el('p','前回の仕事面：'+formatType(previous.work)),el('p','前回のプライベート面：'+formatType(previous.private)));
  else compare.append(el('p','前回は旧版のため、仕事面・プライベート面の直接比較はできません。','note'));
 }
 host.append(el('p','仕事面とプライベート面を各20問で別々に判定しています。自己申告に基づく試作版で、実際の能力・適性や診断確率を表すものではありません。','note'));
}
$('copy').onclick=async()=>{try{const r=result.profiles;await navigator.clipboard.writeText('APMC社会人立ち位置診断（試作版）\n仕事面：'+formatType(r.work.code)+'\nプライベート面：'+formatType(r.private.code));$('status').textContent='コピーしました。'}catch{$('status').textContent='コピーできませんでした。'}};
$('download').onclick=()=>{const at=new Date().toISOString(),r=result.profiles,tieKeys=['work_B','work_S','work_U','work_IO','private_B','private_S','private_U','private_IO'];const rows=[['version','completed_at','position','question_id','slot','context','axis','key','statement','rating_1_to_5','response_label','work_type','private_type','work_undifferentiated','private_undifferentiated',...tieKeys.map(k=>'tie_break_'+k)],...form.map((q,i)=>['0.9.3',at,i+1,q.id,q.slot,q.context,q.axis,q.key,q.text,answers[q.id],scaleLabels[answers[q.id]],r.work.code,r.private.code,r.work.undifferentiated,r.private.undifferentiated,...tieKeys.map(k=>tieAnswers[k])])];const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='apmc-likert-v093-response.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='CSV保存を開始しました。'};
$('returnResult').onclick=()=>show('result');
