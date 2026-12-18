'use strict';
const APMCDailyBank=(()=>{
const bank=[
  {
    "id": 1,
    "slot": 1,
    "axis": "R",
    "key": "A",
    "context": "private",
    "text": "休日にやりたいことが決まったら、細かい準備より先にできることから始めることが多い。"
  },
  {
    "id": 2,
    "slot": 1,
    "axis": "R",
    "key": "A",
    "context": "private",
    "text": "行きたい店を見つけると、詳しく調べる前に実際に足を運ぶことが多い。"
  },
  {
    "id": 3,
    "slot": 2,
    "axis": "R",
    "key": "P",
    "context": "private",
    "text": "旅行をするときは、出発前に行き先や移動の順番を考えておくことが多い。"
  },
  {
    "id": 4,
    "slot": 2,
    "axis": "R",
    "key": "P",
    "context": "private",
    "text": "休日に複数の用事があるときは、先に回る順番を考えることが多い。"
  },
  {
    "id": 5,
    "slot": 3,
    "axis": "R",
    "key": "M",
    "context": "private",
    "text": "友達と集まるときは、全員が無理なく楽しめているかが気になる。"
  },
  {
    "id": 6,
    "slot": 3,
    "axis": "R",
    "key": "M",
    "context": "private",
    "text": "家族や友達と出かけるとき、忘れ物や困っている人がいないか自然に気を配る。"
  },
  {
    "id": 7,
    "slot": 4,
    "axis": "R",
    "key": "C",
    "context": "private",
    "text": "普段の生活の中で、今までと違う楽しみ方を思いつくことが多い。"
  },
  {
    "id": 8,
    "slot": 4,
    "axis": "R",
    "key": "C",
    "context": "private",
    "text": "初めて訪れた場所では、定番の楽しみ方以外にも何かできないか考えることが多い。"
  },
  {
    "id": 9,
    "slot": 5,
    "axis": "R",
    "key": "A",
    "context": "private",
    "text": "友達と何か始めようという話になったら、自分から最初の行動を起こすことが多い。"
  },
  {
    "id": 10,
    "slot": 5,
    "axis": "R",
    "key": "A",
    "context": "private",
    "text": "家の中でやるべきことを見つけると、先延ばしせずその場で取りかかることが多い。"
  },
  {
    "id": 11,
    "slot": 6,
    "axis": "R",
    "key": "P",
    "context": "private",
    "text": "欲しいものがいくつもあるとき、優先順位を決めてから買うことが多い。"
  },
  {
    "id": 12,
    "slot": 6,
    "axis": "R",
    "key": "P",
    "context": "private",
    "text": "趣味で目標を立てたときは、達成までの順序を考えるのが楽しい。"
  },
  {
    "id": 13,
    "slot": 7,
    "axis": "R",
    "key": "M",
    "context": "private",
    "text": "友達の集まりでは、会話に入れていない人がいると自然に気になる。"
  },
  {
    "id": 14,
    "slot": 7,
    "axis": "R",
    "key": "M",
    "context": "private",
    "text": "家で使う物は、誰が使っても分かりやすい状態に整えておきたい。"
  },
  {
    "id": 15,
    "slot": 8,
    "axis": "R",
    "key": "C",
    "context": "private",
    "text": "友達が話す何気ない出来事から、別の面白いアイデアが浮かぶことが多い。"
  },
  {
    "id": 16,
    "slot": 8,
    "axis": "R",
    "key": "C",
    "context": "private",
    "text": "趣味では決まった方法を繰り返すより、自分なりの工夫を考えるのが楽しい。"
  },
  {
    "id": 17,
    "slot": 9,
    "axis": "W",
    "key": "A",
    "context": "work",
    "text": "仕事で急ぎの依頼を受けたとき、すぐに対応できる作業から着手することが多い。"
  },
  {
    "id": 18,
    "slot": 9,
    "axis": "W",
    "key": "A",
    "context": "work",
    "text": "職場で作業が滞っているとき、自分が引き受けられる部分を進めることが多い。"
  },
  {
    "id": 19,
    "slot": 10,
    "axis": "W",
    "key": "P",
    "context": "work",
    "text": "仕事を始める前に、期限と必要な作業の順番を整理している。"
  },
  {
    "id": 20,
    "slot": 10,
    "axis": "W",
    "key": "P",
    "context": "work",
    "text": "複数の仕事が重なったとき、優先順位を決めてから進めている。"
  },
  {
    "id": 21,
    "slot": 11,
    "axis": "W",
    "key": "M",
    "context": "work",
    "text": "仕事を終える前に、間違いや抜け漏れがないか確認する習慣がある。"
  },
  {
    "id": 22,
    "slot": 11,
    "axis": "W",
    "key": "M",
    "context": "work",
    "text": "職場では、自分の作業が他の人に与える影響を確認してから進めている。"
  },
  {
    "id": 23,
    "slot": 12,
    "axis": "W",
    "key": "C",
    "context": "work",
    "text": "職場で同じ問題が繰り返されると、従来とは違う方法を提案することが多い。"
  },
  {
    "id": 24,
    "slot": 12,
    "axis": "W",
    "key": "C",
    "context": "work",
    "text": "仕事で使っている道具や仕組みに、別の使い方を見つけて試すことがある。"
  },
  {
    "id": 25,
    "slot": 13,
    "axis": "W",
    "key": "A",
    "context": "work",
    "text": "仕事で必要な連絡や依頼があれば、後回しにせず自分から行うことが多い。"
  },
  {
    "id": 26,
    "slot": 13,
    "axis": "W",
    "key": "A",
    "context": "work",
    "text": "担当する仕事の目標が決まったら、実際に成果を出す作業に時間を使うことが多い。"
  },
  {
    "id": 27,
    "slot": 14,
    "axis": "W",
    "key": "P",
    "context": "work",
    "text": "新しい業務を教わるとき、全体の流れや作業の目的を確認するようにしている。"
  },
  {
    "id": 28,
    "slot": 14,
    "axis": "W",
    "key": "P",
    "context": "work",
    "text": "仕事で予定が変わったとき、残り時間と必要な作業を整理し直している。"
  },
  {
    "id": 29,
    "slot": 15,
    "axis": "W",
    "key": "M",
    "context": "work",
    "text": "仕事で使う物や情報を、次の担当者が困らないように整えている。"
  },
  {
    "id": 30,
    "slot": 15,
    "axis": "W",
    "key": "M",
    "context": "work",
    "text": "職場で新人や慣れていない人が困っているとき、作業が進むようサポートしている。"
  },
  {
    "id": 31,
    "slot": 16,
    "axis": "W",
    "key": "C",
    "context": "work",
    "text": "仕事で改善案を求められたとき、他の職場や分野のやり方も参考にしている。"
  },
  {
    "id": 32,
    "slot": 16,
    "axis": "W",
    "key": "C",
    "context": "work",
    "text": "職場では、今ある手順にこだわらず別の選択肢を考えることがある。"
  },
  {
    "id": 33,
    "slot": 17,
    "axis": "S",
    "key": "A",
    "context": "private",
    "text": "初めての趣味に挑戦するとき、説明をすべて理解するより実際に試せる部分から始める方法が好きだ。"
  },
  {
    "id": 34,
    "slot": 17,
    "axis": "S",
    "key": "A",
    "context": "private",
    "text": "部屋の模様替えをするとき、まず家具を動かして実際の感じを確かめる方法が好きだ。"
  },
  {
    "id": 35,
    "slot": 18,
    "axis": "S",
    "key": "P",
    "context": "private",
    "text": "大きな買い物では、価格や機能を比較して納得できる理由を見つけてから決めたい。"
  },
  {
    "id": 36,
    "slot": 18,
    "axis": "S",
    "key": "P",
    "context": "private",
    "text": "限られた予算で旅行するとき、費用と時間を比較しながら最適な予定を考えるのが好きだ。"
  },
  {
    "id": 37,
    "slot": 19,
    "axis": "S",
    "key": "M",
    "context": "private",
    "text": "友達と共同で使う物は、誰でも迷わず使えるルールを決めておく方がやりやすい。"
  },
  {
    "id": 38,
    "slot": 19,
    "axis": "S",
    "key": "M",
    "context": "private",
    "text": "家の片づけでは、散らかりにくい置き場所を決めてその状態を保つ方法が好きだ。"
  },
  {
    "id": 39,
    "slot": 20,
    "axis": "S",
    "key": "C",
    "context": "private",
    "text": "料理の材料が足りないとき、手元の材料で別の料理にできないか考えるのが好きだ。"
  },
  {
    "id": 40,
    "slot": 20,
    "axis": "S",
    "key": "C",
    "context": "private",
    "text": "プレゼントを選ぶとき、定番の品より相手が驚くような組み合わせを考えるのが好きだ。"
  },
  {
    "id": 41,
    "slot": 21,
    "axis": "IO",
    "key": "I",
    "context": "private",
    "text": "休日に初めてのことを始めるとき、まず説明や体験談を読んでから考える方が理解しやすい。"
  },
  {
    "id": 42,
    "slot": 21,
    "axis": "IO",
    "key": "I",
    "context": "private",
    "text": "友達から知らない話題を聞いたとき、まず相手の話をじっくり聞いてから自分の考えをまとめたい。"
  },
  {
    "id": 43,
    "slot": 22,
    "axis": "IO",
    "key": "O",
    "context": "private",
    "text": "趣味で新しいことを覚えるとき、実際に作ったり試したりすると考えが整理される。"
  },
  {
    "id": 44,
    "slot": 22,
    "axis": "IO",
    "key": "O",
    "context": "private",
    "text": "友達と話しているうちに、自分が本当は何を考えているのか分かることが多い。"
  },
  {
    "id": 45,
    "slot": 23,
    "axis": "S",
    "key": "A",
    "context": "work",
    "text": "仕事の進め方を自由に選べるなら、まず小さく実行して結果を見てから調整したい。"
  },
  {
    "id": 46,
    "slot": 23,
    "axis": "S",
    "key": "A",
    "context": "work",
    "text": "自分で仕事を進められる場合は、考える時間より実際に作業を進める時間を多く取りたい。"
  },
  {
    "id": 47,
    "slot": 24,
    "axis": "S",
    "key": "P",
    "context": "work",
    "text": "仕事の進め方を自由に選べるなら、目標から逆算して必要な作業を組み立てたい。"
  },
  {
    "id": 48,
    "slot": 24,
    "axis": "S",
    "key": "P",
    "context": "work",
    "text": "仕事の問題を解決するときは、原因を整理してから対策を決める方法が好きだ。"
  },
  {
    "id": 49,
    "slot": 25,
    "axis": "S",
    "key": "M",
    "context": "work",
    "text": "仕事の進め方を自由に選べるなら、ミスが起きにくい手順や環境を作りたい。"
  },
  {
    "id": 50,
    "slot": 25,
    "axis": "S",
    "key": "M",
    "context": "work",
    "text": "仕事では、一人だけができる状態より誰でも同じように作業できる仕組みを作る方が好きだ。"
  },
  {
    "id": 51,
    "slot": 26,
    "axis": "S",
    "key": "C",
    "context": "work",
    "text": "仕事の進め方を自由に選べるなら、今までの方法より良い別の方法を考えたい。"
  },
  {
    "id": 52,
    "slot": 26,
    "axis": "S",
    "key": "C",
    "context": "work",
    "text": "仕事で行き詰まったとき、既存のやり方を見直して新しい案を出すのが好きだ。"
  },
  {
    "id": 53,
    "slot": 27,
    "axis": "IO",
    "key": "I",
    "context": "work",
    "text": "仕事で初めて担当する作業は、手順や見本を見てから自分で整理する方が理解しやすい。"
  },
  {
    "id": 54,
    "slot": 27,
    "axis": "IO",
    "key": "I",
    "context": "work",
    "text": "職場で問題が起きたとき、まず状況や関係者の話を聞いてから考えをまとめたい。"
  },
  {
    "id": 55,
    "slot": 28,
    "axis": "IO",
    "key": "O",
    "context": "work",
    "text": "仕事のアイデアは、仮の案を書き出してみると考えがまとまりやすい。"
  },
  {
    "id": 56,
    "slot": 28,
    "axis": "IO",
    "key": "O",
    "context": "work",
    "text": "新しい仕事の進め方は、実際に試したり人に説明したりすることで理解しやすくなる。"
  },
  {
    "id": 57,
    "slot": 29,
    "axis": "U",
    "key": "A",
    "context": "private",
    "text": "友達が十分な準備を待たず、できる範囲で新しいことを始める姿勢には共感できる。"
  },
  {
    "id": 58,
    "slot": 29,
    "axis": "U",
    "key": "A",
    "context": "private",
    "text": "みんなが迷っているとき、最初に行動を起こす人を見ると、その考え方に納得できる。"
  },
  {
    "id": 59,
    "slot": 30,
    "axis": "U",
    "key": "P",
    "context": "private",
    "text": "友達が楽しみな旅行でも、費用や日程を事前に詳しく確認する気持ちは理解できる。"
  },
  {
    "id": 60,
    "slot": 30,
    "axis": "U",
    "key": "P",
    "context": "private",
    "text": "すぐに答えを出さず、理由や根拠を整理してから判断する人の考え方に共感できる。"
  },
  {
    "id": 61,
    "slot": 31,
    "axis": "U",
    "key": "M",
    "context": "private",
    "text": "友達が自分の希望よりも、グループ全員が安心して楽しめることを優先する気持ちは理解できる。"
  },
  {
    "id": 62,
    "slot": 31,
    "axis": "U",
    "key": "M",
    "context": "private",
    "text": "新しいことを始める前に、周りの人が困らないかを確認する人の考え方に共感できる。"
  },
  {
    "id": 63,
    "slot": 32,
    "axis": "U",
    "key": "C",
    "context": "private",
    "text": "友達がいつもの店より、まだ行ったことのない店を選びたがる気持ちは理解できる。"
  },
  {
    "id": 64,
    "slot": 32,
    "axis": "U",
    "key": "C",
    "context": "private",
    "text": "今の方法でも問題ないのに、もっと面白い方法がないか考える人の気持ちが分かる。"
  },
  {
    "id": 65,
    "slot": 33,
    "axis": "U",
    "key": "A",
    "context": "work",
    "text": "仕事で困っているとき、細かい説明よりもまず手を貸してくれる人の考え方に共感する。"
  },
  {
    "id": 66,
    "slot": 33,
    "axis": "U",
    "key": "A",
    "context": "work",
    "text": "職場で予定が崩れたとき、悩むよりその場でできることを始めようとする人に納得できる。"
  },
  {
    "id": 67,
    "slot": 34,
    "axis": "U",
    "key": "P",
    "context": "work",
    "text": "仕事で急いでいても、一度立ち止まって目的と手順を整理する人の考え方に納得できる。"
  },
  {
    "id": 68,
    "slot": 34,
    "axis": "U",
    "key": "P",
    "context": "work",
    "text": "仕事で新しい道具や方法を選ぶ前に、複数の候補を比較する人の気持ちがよく分かる。"
  },
  {
    "id": 69,
    "slot": 35,
    "axis": "U",
    "key": "M",
    "context": "work",
    "text": "仕事で成果を急ぐよりも、ミスを防ぎ安定して続けられることを大切にする人の気持ちが分かる。"
  },
  {
    "id": 70,
    "slot": 35,
    "axis": "U",
    "key": "M",
    "context": "work",
    "text": "職場で作業を分担するとき、全員の負担が偏らないよう考える人の理由に納得できる。"
  },
  {
    "id": 71,
    "slot": 36,
    "axis": "U",
    "key": "C",
    "context": "work",
    "text": "仕事で前例のない提案が出たとき、まずその可能性を考えたいという人に共感できる。"
  },
  {
    "id": 72,
    "slot": 36,
    "axis": "U",
    "key": "C",
    "context": "work",
    "text": "仕事で失敗しても、新しい発見のきっかけにしようとする人の気持ちが分かる。"
  },
  {
    "id": 73,
    "slot": 37,
    "axis": "IO",
    "key": "I",
    "context": "private",
    "text": "新しい趣味を覚えるときは、まず説明や見本から情報を得て、頭の中で整理する方が理解しやすい。"
  },
  {
    "id": 74,
    "slot": 37,
    "axis": "IO",
    "key": "I",
    "context": "private",
    "text": "プライベートで悩んだとき、まず起きたことを一人で振り返ってから考えを人に伝えたい。"
  },
  {
    "id": 75,
    "slot": 38,
    "axis": "IO",
    "key": "O",
    "context": "private",
    "text": "休日の予定を決めるとき、考えをメモに書き出すと自分の希望がはっきりすることが多い。"
  },
  {
    "id": 76,
    "slot": 38,
    "axis": "IO",
    "key": "O",
    "context": "private",
    "text": "趣味のアイデアは、仮の案を友達に見せて反応を聞くことで考えが深まりやすい。"
  },
  {
    "id": 77,
    "slot": 39,
    "axis": "IO",
    "key": "I",
    "context": "work",
    "text": "仕事で判断に迷ったときは、資料や記録を確認してから自分の考えをまとめたい。"
  },
  {
    "id": 78,
    "slot": 39,
    "axis": "IO",
    "key": "I",
    "context": "work",
    "text": "会議で初めて聞く意見が出たとき、まず他の人の意見を聞いてから自分の考えを伝えたい。"
  },
  {
    "id": 79,
    "slot": 40,
    "axis": "IO",
    "key": "O",
    "context": "work",
    "text": "職場で判断に迷ったときは、考えを図やメモに書き出すと整理しやすい。"
  },
  {
    "id": 80,
    "slot": 40,
    "axis": "IO",
    "key": "O",
    "context": "work",
    "text": "会議や打ち合わせでは、まず自分の案を話し、やり取りする中で考えを深めることが多い。"
  }
];
const codes=["ACM","AAC","AAP","APM","PAC","PPA","PPM","PMC","MPA","MMP","MMC","MCA","CMP","CCM","CCA","CAP"];
function shuffle(xs,rng=Math.random){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function draw(previousIds=[],rng=Math.random){const prev=new Set(previousIds),slots=[...new Set(bank.map(q=>q.slot))];const chosen=slots.map(slot=>{const pool=bank.filter(q=>q.slot===slot);return shuffle(pool.filter(q=>!prev.has(q.id)),rng)[0]||shuffle(pool,rng)[0]});return shuffle(chosen,rng)}
function score(answers,form,tieAnswers={}){
 if(form.length!==40||new Set(form.map(q=>q.id)).size!==40||Object.keys(answers).length!==40)throw Error("40 answers required");
 const keys={B:"APMC",S:"APMC",U:"APMC",IO:"IO"},expected={B:8,S:4,U:4,IO:4};
 function profile(context){
  const totals={},counts={},means={},n={},ready={};
  for(const [axis,ks] of Object.entries(keys)){totals[axis]={};counts[axis]={};means[axis]={};n[axis]=0;for(const k of ks){totals[axis][k]=0;counts[axis][k]=0}}
  for(const q of form.filter(q=>q.context===context)){
   const a=answers[q.id];if(a==="na")continue;if(!Number.isInteger(a)||a<1||a>5)throw Error("invalid response");
   const axis=q.axis==="R"||q.axis==="W"?"B":q.axis;
   totals[axis][q.key]+=(a-1)/4;counts[axis][q.key]++;n[axis]++;
  }
  for(const [axis,ks] of Object.entries(keys)){
   for(const k of ks)means[axis][k]=counts[axis][k]?totals[axis][k]/counts[axis][k]:null;
   ready[axis]=n[axis]===expected[axis]&&[...ks].every(k=>counts[axis][k]>0);
  }
  const ranked=ready.B&&ready.S&&ready.U?codes.map(code=>({code,score:(means.B[code[0]]+means.S[code[1]]+means.U[code[2]])/3})).sort((a,b)=>b.score-a.score||a.code.localeCompare(b.code)):[];
  const insufficient=!ranked.length||!ready.IO;
  const high=ranked[0]?.score,near=ranked.filter(x=>high-x.score<=.08+1e-9);
  const undifferentiated=!insufficient&&(near.length>4||high-ranked.at(-1).score<.08||high<=.5);
  let best=ranked.filter(x=>high-x.score<=1e-9).map(x=>x.code),tieBreak=null;
  if(!insufficient){
   for(const [i,axis] of ['B','S','U'].entries()){
    if(best.length<=1)break;
    const options=[...new Set(best.map(code=>code[i]))].sort();
    if(options.length<=1)continue;
    const key=context+'_'+axis;
    if(!options.includes(tieAnswers[key])){tieBreak={context,axis,key,options};break}
    best=best.filter(code=>code[i]===tieAnswers[key]);
   }
  }
  const delta=ready.IO?means.IO.I-means.IO.O:0;
  const io=delta>1e-9?['I']:delta< -1e-9?['O']:['I','O'];
  if(!insufficient&&!tieBreak&&io.length>1){
   const key=context+'_IO';
   if(io.includes(tieAnswers[key]))io.splice(0,io.length,tieAnswers[key]);
   else tieBreak={context,axis:'IO',key,options:io.slice()};
  }
  const code=!insufficient&&!tieBreak&&best.length===1&&io.length===1?best[0]+io[0]:null;
  return {context,n,counts,means,ready,ranked,code,insufficient,undifferentiated,io,tieBreak};
 }
 const work=profile('work'),privateProfile=profile('private');
 const insufficient=work.insufficient||privateProfile.insufficient;
 return {profiles:{work,private:privateProfile},insufficient,tieBreak:insufficient?null:work.tieBreak||privateProfile.tieBreak};
}
return {bank,codes,draw,score};})();
if(typeof module==='object'&&module.exports)module.exports=APMCDailyBank;
