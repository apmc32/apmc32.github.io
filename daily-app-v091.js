'use strict';
const $=id=>document.getElementById(id);
const contexts={work:'仕事面',private:'プライベート面'};
const scaleLabels={5:'とても当てはまる',4:'やや当てはまる',3:'どちらともいえない',2:'あまり当てはまらない',1:'まったく当てはまらない'};
const historyKey='apmc-likert-v09-last-completed';
let form=[],answers={},index=0,result=null,tieAnswers={},previewMode=false;
function readHistory(){try{const h=JSON.parse(localStorage.getItem(historyKey)||'null');return h&&Array.isArray(h.ids)&&h.ids.length===40&&new Set(h.ids).size===40&&h.ids.every(id=>Number.isInteger(id)&&id>=1&&id<=80)?h:null}catch{return null}}
function saveHistory(){try{localStorage.setItem(historyKey,JSON.stringify({ids:form.map(q=>q.id),version:'0.9.6'}));return true}catch{return false}}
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
function start(){if(previewMode){previewMode=false;$('download').hidden=false;$('copy').hidden=false;$('restart').textContent='もう一度診断する';const u=new URL(location.href);['preview','work','private'].forEach(k=>u.searchParams.delete(k));history.replaceState(null,'',u.pathname+u.search+u.hash)}tieAnswers={};const previous=readHistory();form=APMCDailyBank.draw(previous?.ids||[]);answers={};index=0;result=null;show('quiz');render()}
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
const roleTendencies={A:'行動を起こすこと',P:'計画や優先順位を考えること',M:'人や状況を整えること',C:'新しい発想や可能性を考えること'};
function compareProfiles(work,privateCode){
 const relation=APMCCircle.relation(privateCode,work),d=relation.distance;
 const privateName=TYPES[privateCode.slice(0,3)].name,workName=TYPES[work.slice(0,3)].name;
 const sameBase=privateCode.slice(0,3)===work.slice(0,3),sameIO=privateCode[3]===work[3],samePrimary=privateCode[0]===work[0];
 let category,title,description,advice;
 if(sameBase){
  category='aligned';title='自然に力を発揮しやすい立ち位置';
  description='仕事とプライベートで基本タイプが同じです。普段の自分の考え方や行動を仕事でも活かしやすく、現在の役割が自分に合っていると感じられる可能性があります。';
  advice='自分が自然にできている仕事や、やりがいを感じる場面を確認し、その強みを活かせる役割や進め方を増やしてみましょう。';
 }else if(d<=3){
  category='aligned';title='相性がよく、進めやすい立ち位置';
  description=(samePrimary?'どちらも'+roleTendencies[privateCode[0]]+'を軸にしており、':'基本タイプは異なりますが、')+'相関図上では近い立ち位置です。プライベートで使っている考え方を仕事にも応用しやすく、役割の切り替えが比較的自然にできる可能性があります。';
  advice='普段から得意なやり方を仕事にも取り入れつつ、仕事面のタイプならではの強みを伸ばしましょう。';
 }else if(relation.opposite&&d<=5){
  category='complementary';title='違う視点を補い合える立ち位置';
  description='相関図では対角の領域にありますが、比較的近い位置関係です。APMCでは反発よりも尊敬・相談を通じた意見交換が期待できる組み合わせと考えます。普段の自分と異なる役割でも、違いを活かして仕事を進められる可能性があります。';
  advice='仕事で求められる進め方を、普段の得意な考え方と組み合わせてみましょう。どちらか一方を無理に抑える必要はありません。';
 }else if(d===8){
  category='opposed';title='反発しやすく、違和感が出やすい立ち位置';
  description='相関図上で真正面にあり、判断の基準や進め方が大きく異なる組み合わせです。仕事で普段と反対の振る舞いを続けると、自分らしく進められず、仕事や今の役割が合っていないと感じることがあるかもしれません。一方で、違う視点を使い分けることは強みにもなり得ます。';
  advice='どの作業や場面で無理を感じるのかを切り分け、得意な進め方を取り入れられる余地や役割分担について相談してみましょう。';
 }else if(relation.opposite){
  category='tension';title='考え方の違いで負担が生じることもある立ち位置';
  description='相関図では対角の領域にあり、真正面に近い位置関係です。仕事での進め方が普段の感覚と食い違いやすく、意識的な切り替えを続けることで疲れや違和感につながる可能性があります。';
  advice='仕事の中で自分の得意な方法を使える場面と、周りに合わせている場面を整理し、無理なく続けられる工夫を考えてみましょう。';
 }else{
  category='complementary';title='役割を切り替え、強みを広げられる立ち位置';
  const direction=relation.cw<8?'尊敬・学び':'教育・相談';
  description='相関図では'+direction+'の方向にあり、別のやり方を取り入れたり、自分の強みを違う役割に活かしたりしやすい関係と考えます。仕事とプライベートで違う振る舞いをすること自体は不自然ではありません。ただし、切り替えに負担を感じていないかも大切です。';
  advice='それぞれの役割で得意なことを確認し、仕事中にも普段の自分らしい進め方を使える工夫を取り入れてみましょう。';
 }
 const privateRole=roleTendencies[privateCode[0]],workRole=roleTendencies[work[0]];
 const difference=samePrimary?'どちらの場面でも、'+privateRole+'を軸にする傾向があります。':'プライベートでは'+privateRole+'、仕事では'+workRole+'を軸にする傾向が見られます。';
 const ioExplanation=sameIO?'両方とも'+ioName(work)+'で、考えを深める方法は共通しています。':'プライベートでは'+ioName(privateCode)+'、仕事では'+ioName(work)+'です。考えを深める方法も切り替えているため、自分が使いやすい情報整理や伝え方を確保するとよいでしょう。';
 return {category,title,description,advice,difference,ioExplanation,relation,privateName,workName};
}
function comparisonPanel(work,privateCode){
 const c=compareProfiles(work,privateCode),p=el('section',undefined,'panel comparison-panel '+c.category);
 p.append(el('div','YOUR APMC STYLE / 社会人立ち位置診断','eyebrow'),el('h1','あなたの診断結果','resulttitle'));
 if(previewMode)p.append(el('p','【画面確認用サンプル】実際の診断結果ではありません。','context-label'));
 p.append(el('h2','仕事とプライベートの相性'));
 p.append(el('p','仕事面：'+typeKey(work)+' '+c.workName+' ／ プライベート面：'+typeKey(privateCode)+' '+c.privateName,'context-label'));
 p.append(el('h3',c.title,'comparison-title'),el('p',c.difference),el('p',c.description),el('p',c.ioExplanation));
 p.append(el('h3','仕事を進めやすくするヒント'),el('p',c.advice));
 const map=el('details',undefined,'comparison-map');
 map.append(el('summary','2つの立ち位置を相関図で見る'),APMCCircle.map(privateCode,work,{fromLabel:'プライベート面',toLabel:'仕事面',comparison:true}));p.append(map);
 p.append(el('p','APMCの円環上の位置関係を使った仮説です。仕事の適性・能力・ストレスの有無を判定するものではありません。実際の仕事内容や人間関係、働く環境なども考慮してください。','note'));
 return p;
}
function profileSection(context,code){
 const base=code.slice(0,3),io=code.slice(-1),t=TYPES[base],p=el('section',undefined,'panel profile-section '+base[0].toLowerCase());
 p.id='profile-'+context;
 p.append(el('h2',context==='work'?'仕事でのあなた':'プライベートでのあなた','context-heading'));
 const heading=el('div',undefined,'profile-heading');
 heading.append(el('div',typeKey(code),'typecode'),el('h3',t.name,'profile-name'),el('p',ioName(code),'profile-io'));p.append(heading);
 const overview=el('div',undefined,'profile-overview'),img=imageFor(code);
 if(img)overview.append(img);else overview.classList.add('no-image');
 const intro=el('div',undefined,'profile-intro');
 intro.append(el('p',context==='work'?t.tagline:privateDescriptions[base][0],'profile-summary'));
 if(context==='work'){
  intro.append(el('h4','仕事での強み（仮説）'),el('p',t.core),el('h4','考えを深める方法'),el('p',t[io]));
 }else{
  intro.append(el('h4','人との関わり・過ごし方'),el('p',privateDescriptions[base][1]),el('h4','考えを深める方法'),el('p',APMC_PRIVATE_PROFILES[base][io]));
 }
 overview.append(intro);p.append(overview);
 const sections=context==='work'?t.sections:APMC_PRIVATE_PROFILES[base].sections;
 const more=el('div',undefined,'profile-detail');more.append(el('h3',contexts[context]+'の詳しい解説'));
 sections.forEach((s,i)=>{if(s.title==='タイプ相性')return;const d=el('details');d.open=i===0;d.append(el('summary',s.title));s.lines.forEach(line=>d.append(el('p',line)));more.append(d)});p.append(more);
 const map=el('details',undefined,'profile-more');map.append(el('summary',contexts[context]+'の相関図'),APMCCircle.map(code));p.append(map);
 const b=el('button',contexts[context]+'の相性を見る','secondary profile-relationship');b.type='button';b.onclick=()=>openRelationship(context);p.append(b);
 return p;
}
function renderResult(){
 const host=$('resultContent');host.replaceChildren();$('status').textContent='';const r=result;
 const work=r.profiles.work.code,privateCode=r.profiles.private.code,has=!!(work&&privateCode);
 $('copy').disabled=!has||previewMode;$('download').disabled=!has||previewMode;
 if(!has){const p=panel();host.append(p);p.append(el('div','YOUR APMC STYLE / 社会人立ち位置診断','eyebrow'),el('h1','判定に必要な回答が不足しています','resulttitle'),el('p','もう一度診断して、40問すべてに回答してください。'));return}
 host.append(comparisonPanel(work,privateCode));
 host.append(profileSection('work',work));
 host.append(profileSection('private',privateCode));
 host.append(el('p','仕事面とプライベート面を各20問で別々に判定しています。自己申告に基づく試作版で、実際の能力・適性や診断確率を表すものではありません。','note'));
}
$('copy').onclick=async()=>{try{const r=result.profiles;await navigator.clipboard.writeText('APMC社会人立ち位置診断（試作版）\n仕事面：'+formatType(r.work.code)+'\nプライベート面：'+formatType(r.private.code));$('status').textContent='コピーしました。'}catch{$('status').textContent='コピーできませんでした。'}};
$('download').onclick=()=>{const at=new Date().toISOString(),r=result.profiles,tieKeys=['work_B','work_S','work_U','work_IO','private_B','private_S','private_U','private_IO'];const rows=[['version','completed_at','position','question_id','slot','context','axis','key','statement','rating_1_to_5','response_label','work_type','private_type','work_undifferentiated','private_undifferentiated',...tieKeys.map(k=>'tie_break_'+k)],...form.map((q,i)=>['0.9.6',at,i+1,q.id,q.slot,q.context,q.axis,q.key,q.text,answers[q.id],scaleLabels[answers[q.id]],r.work.code,r.private.code,r.work.undifferentiated,r.private.undifferentiated,...tieKeys.map(k=>tieAnswers[k])])];const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='apmc-likert-v096-response.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='CSV保存を開始しました。'};
$('returnResult').onclick=()=>show('result');

// A direct result preview; never records or invents a completed questionnaire.
function openSamplePreview(){
 const params=new URLSearchParams(location.search);
 if(params.get('preview')!=='1')return;
 const pick=(key,fallback)=>{const raw=(params.get(key)||'').toUpperCase().replace(/-/g,'');return /^[A-Z]{3}[IO]$/.test(raw)&&Object.prototype.hasOwnProperty.call(TYPES,raw.slice(0,3))?raw:fallback};
 previewMode=true;
 result={profiles:{work:{code:pick('work','PPAI')},private:{code:pick('private','CCMO')}}};
 $('copy').hidden=true;$('download').hidden=true;$('restart').textContent='通常の診断を始める';
 show('result');renderResult();navigateScroll('top');
}
openSamplePreview();
