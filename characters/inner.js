// Three readings of Ichigo's inner world. Interpretations are not anime dialogue.
(() => {
  'use strict';
  const mark = [
    'M7 23 28 2l-4 12-13 12zm0 0-5 5m13-10L25 8',
    'M2 9q14-5 28 6-16 10-28-6Zm11 1 2 8 3-7M7 5l6 2m10 14 4 5M7 18l3 6',
    'M4 24 27 3l-4 7L8 25m-5-5 8 8m-5-4-4 5m12-8 4 4-4 4-4-4m8 0h7l4-4-4-4-4 4'
  ];
  const icons = {
    check:'M5 12l5 5L20 7',
    expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
    heart:'M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3'
  };
  const icon = id => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[id]}"/></svg>`;
  const emblem = i => `<svg class="iw-emblem" aria-hidden="true" viewBox="0 0 32 32"><path d="${mark[i]}"/></svg>`;
  const glossary = 'https://bleach-anime.com/keyword/';
  const arc = 'https://www.tv-tokyo.co.jp/anime/bleach_2012/episodes/episodes26/index.html';

  window.journeys.ichigo = ({area, state, save, frame, photo, signal, spoilerFree = true, collect, isCollected, t}) => {
    const voices = [
      {
        name:t('斩月','Zangetsu','斬月'),
        label:t('名字','Name','名'),
        intro:t('先把目光放在那把宽刃上。听清刀的名字以后，一护的手有了变化吗？',
          'Start with the broad blade. What changes in Ichigo’s grip once he knows the name of his sword?',
          '大きな刃に目を向ける。刀の名を聞き取った一護の手は、どう変わっただろう。'),
        source:glossary,
        reveal:t('一护一直叫作「斩月大叔」的那个人，是他从母亲真咲那里继承的灭却师之力。一护想保护身边的人，大叔也有想护住的人。再看这只握刀的手，谁在扶着谁？',
          'The man Ichigo calls Old Man Zangetsu embodies the Quincy power he inherited from Masaki. Ichigo has people to protect. So does the old man. Look at the hand on that hilt again. Who is steadying whom?',
          '一護が「斬月のおっさん」と呼んできた相手は、母・真咲から受け継いだ滅却師の力。一護にも、おっさんにも護りたい人がいる。あの手を支えているのは誰だろう。'),
        frames:[7,8],
        shots:[
          [t('举刀','Raised','構え'),
           t('风先吹动了哪里？','Where do you feel the wind first?','風を先に感じるのは？'),
           [[t('柄尾的白布','In the white cloth','柄の白い布'),t('白布一直在动。手腕稳着，风的速度才看得清。','The cloth never stops moving. A steady wrist lets you see the speed of the wind.','布は揺れ続ける。手首が動かないから、風の速さが伝わる。')],
            [t('迎风的刀刃','On the blade','風を受ける刃'),t('宽刃挡掉了一大块天空。一护把这份重量先举了起来。','The blade cuts a great piece out of the sky. Ichigo has already lifted that weight.','大きな刃が空の一角を覆う。その重みを一護はもう持ち上げている。')]]],
          [t('横刀','Level','水平'),
           t('顺着刀尖往回看，你会停在哪里？','Trace the sword back from its tip. Where do you stop?','切っ先から目でたどると、どこで止まる？'),
           [[t('压低的重心','His low stance','低い重心'),t('身体先沉下去，手里的刀才平了。起手之前也有一拍。','His body sinks before the blade levels out. The stroke has a quiet first beat.','体が沈んでから刀が水平になる。振る前にも一拍ある。')],
            [t('伸直的手臂','His outstretched arm','伸ばした腕'),t('白布、手臂、刀尖连成一线。光看这个方向，就能猜到下一步。','Cloth, arm and point form one line. It tells you where the next step will land.','布と腕と切っ先が一直線に並ぶ。その線が次の一歩を教える。')]]]
        ]
      },
      {
        name:t('白一护','White Ichigo','白一護'),
        label:t('本能','Instinct','本能'),
        intro:t('白一护和一护有同一张脸。这里换个角度，从一护戴上面具的两帧里找他的影子。',
          'White Ichigo shares Ichigo’s face. Look for his influence in two shots of Ichigo wearing the mask.',
          '一護と同じ顔をした白一護。ここでは仮面をつけた一護の二つのカットに、その気配を探す。'),
        source:glossary,
        reveal:t('白一护是他内在的虚。危急时，这股一护一度害怕的力量也救过他的命。把两帧并排放在心里，面具挡住了他的脸，也替他接下了攻击。',
          'White Ichigo is the Hollow within him. The very power Ichigo once feared has saved his life in battle. Think of both frames together. The mask hides his face, and it takes the blow.',
          '白一護は内なる虚。かつて一護が恐れた力は、窮地で命を救ってもいる。二枚を重ねてみよう。顔を覆う仮面が、攻撃も受け止める。'),
        frames:[3,11],
        shots:[
          [t('眼睛','Eye','目'),
           t('面具转过来时，你先注意到什么？','As the mask turns, what catches your eye?','仮面が振り向く瞬間、どこを見る？'),
           [[t('露出的瞳孔','The pupil','のぞく瞳'),t('只留了一条缝，眼神反而更清楚。还能认出那是他的目光。','There is only a narrow opening, yet his gaze comes through clearly. It still looks like him.','わずかな隙間だからこそ、いつもの一護の目だとわかる。')],
            [t('回头的速度','The sudden turn','振り向く速さ'),t('肩膀还朝着前方，视线已经找到了身后。身体先做出了判断。','His shoulders face forward, but his eyes have already found what is behind him. His body reacts first.','肩はまだ前を向き、視線はすでに背後を捉える。体が先に答えている。')]]],
          [t('面具','Mask','仮面'),
           t('哪一处让你感觉到危险？','Where do you sense danger?','危うさを感じるのは？'),
           [[t('遮住的表情','His hidden expression','隠れた表情'),t('看不到嘴角，就很难判断他是不是在勉强自己。面具也把担心的人隔在外面。','With his mouth hidden, you cannot tell if he is pushing too hard. Even those who worry about him are kept outside.','口元が見えないと、無理をしているかもわからない。心配する人との間にも仮面がある。')],
            [t('锋利的红纹','The sharp red stripes','鋭い赤の線'),t('红纹顺着脸颊落下，像一道已经挥出去的斩击。','The stripes cut down his cheek like the path of a stroke already thrown.','頬を走る赤い線は、振り抜いた斬撃の跡にも見える。')]]]
        ]
      },
      {
        name:t('天锁斩月','Tensa Zangetsu','天鎖斬月'),
        label:t('守护','Protection','護り'),
        intro:t('卍解之后，刀变窄了。试着把刀身和它周围的空白分开看，哪一边更有分量？',
          'In Bankai, the blade becomes slender. Look at it, then at the space around it. Which carries more weight?',
          '卍解で細くなる刃。刀身とその余白を別々に見たら、どちらに重みを感じるだろう。'),
        source:arc,
        reveal:t('一护以卍解的姿态进入内心世界，见到了年轻的天锁斩月。为了学会最后的月牙天冲，他面对的是天锁斩月与白一护合而为一的身影。每次刀刃相交，传来的却是寂寞。',
          'Entering his inner world in Bankai, Ichigo meets a younger Tensa Zangetsu. His training for the Final Getsuga Tensho brings him face to face with Tensa and White Ichigo united. Every clash carries a sense of loneliness.',
          '卍解したまま内なる世界に入った一護の前に、若い姿の天鎖斬月が現れる。最後の月牙天衝を得る修行で対峙するのは、白一護とひとつになった姿。刃を交えるたび、寂しさが伝わってくる。'),
        frames:[9,10],
        shots:[
          [t('烟尘','Dust','土煙'),
           t('这一刻像是停下，还是蓄势？','Is this a pause or a windup?','静止と予備動作、どちらに見える？'),
           [[t('停下','A pause','静止'),t('刀垂在一旁，周围的尘土还没落下。有了这段静止，下一步才显得快。','The blade hangs at his side while the dust is still settling. This pause makes the next step feel fast.','刀は下がり、砂はまだ舞っている。この静けさが次の一歩を速く見せる。')],
            [t('蓄势','A windup','予備動作'),t('刀尖离地面很近，抬手就能划出一道弧线。下一刀已经有了起点。','The point is close to the ground. A lift of the hand will trace an arc. The next stroke has a starting point.','切っ先は地面のすぐそば。手を上げるだけで弧が描ける。次の一振りはもう始まっている。')]]],
          [t('花瓣','Petals','花びら'),
           t('穿过这场花雨，你会盯着哪一点？','Where do your eyes settle amid the petals?','花びらの中で目を留めるのは？'),
           [[t('一护的站姿','His stance','立ち姿'),t('粉色向四面飞散，身体的轮廓留在原处。看着背影，就有了距离感。','Pink scatters in every direction. His silhouette holds still and gives the scene its depth.','桃色が四方に散っても、人影はそこに残る。立ち姿が奥行きを作る。')],
            [t('一线黑刃','The dark edge','黒い刃'),t('花瓣越密，越容易看见那条直线。视线已经先跟着刀走了。','The denser the petals, the clearer that single line. Your eyes are following the blade already.','花びらが密になるほど、一本の直線が際立つ。目はもう刃を追っている。')]]]
        ]
      }
    ];

    // The last choice for each voice forms a three-bit reading. Each shot
    // also remembers its own choice, so it can be revisited independently.
    const endings = [
      t('风停以前','Before the wind stops','風が止む前'),
      t('静处落刀','A stroke in stillness','静けさの一閃'),
      t('目光先行','The eyes move first','視線の先'),
      t('迎着风','Against the wind','風に向かって'),
      t('握刀的手','The hand on the hilt','刀を握る手'),
      t('一线之间','A single line','一本の線'),
      t('先站到身前','Step in first','前に立つ'),
      t('破开花雨','Through the petals','花びらを裂いて')
    ];
    const old = state.inner || {};
    const inRange = (n,limit) => Number.isInteger(n) && n>=0 && n<limit;
    const answers = Array.from({length:6},(_,i)=>inRange(old.answers?.[i],2)?old.answers[i]:null);
    const selected = voices.map((_,i)=>{
      const n=old.selected?.[i];
      return inRange(n,2)&&answers[2*i+n]!==null?n:null;
    });
    const seen = [...new Set(Array.isArray(old.seen)?old.seen.filter(n=>inRange(n,8)):[])];
    const score = ()=>selected.filter(x=>x!==null).length;
    const complete = ()=>score()===voices.length;
    let i = inRange(old.voice,3)?old.voice:0;
    let shot = inRange(old.shot,2)?old.shot:0;
    let summary = complete() && old.summary===true;
    let lore = false;
    const saveView = () => {
      state.inner={voice:i,shot,answers,selected,seen,summary};
      save();
    };
    const current = () => selected.reduce((n,s,v)=>n*2+(answers[v*2+s]||0),0);
    const colors=['#9edefd','#ffbd85','#efc8ff'];
    const tag = (i,active) => `<button data-iw="voice-${i}" aria-pressed="${active}" style="--iw-ac:${colors[i]}">
      ${emblem(i)}<span>${voices[i].name}<small>${voices[i].label}</small></span>
      ${selected[i]===null?'':`<i aria-label="${t('已选择','Selected','選択済み')}">${icon('check')}</i>`}</button>`;
    const fav = n => {
      const on = isCollected(n);
      return `<button class="iw-fav" data-iw="save-${n}" data-scene="${n}" aria-pressed="${on}">${icon('heart')}<span data-scene-label>${on?t('已收藏','Saved','保存済み'):t('收藏这帧','Save still','この一枚を保存')}</span></button>`;
    };
    const guide = () => `<div class="iw-guide">
      <span>${t('每个视角选一处细节，合看三帧。','Pick one detail per voice to see the three frames together.','それぞれの視点で気になるところを選び、三枚を並べよう。')}</span>
      <button class="iw-open" data-iw="end" ${complete()?'':'disabled'}>${complete()?icon('book'):icon('lock')}<span>${t('三帧合页','Triptych','三枚を並べる')}</span> ${score()}/3</button>
    </div>`;
    function source(v){
      if(spoilerFree)return `<p class="iw-muted">${icon('lock')}${t('想知道力量的来处，可以在上方关闭「剧透保护」。','Turn off Spoiler protection above to explore the source of this power.','上の「ネタバレ防止」をオフにすると、力の由来を読めます。')}</p>`;
      return `<button class="iw-lore" data-iw="lore" aria-expanded="${lore}">${icon('book')}${t('力量的来处','Source of power','力の由来')}<span>${lore?'−':'+'}</span></button>
        ${lore?`<div class="iw-reveal"><p>${v.reveal}</p>
          <a href="${v.source}" target="_blank" rel="noreferrer">${i===2?t('东京电视台 · 第 306、309 话','TV Tokyo · Episodes 306 & 309','テレビ東京・第306話、第309話'):t('千年血战篇 · 官方用语集','Thousand-Year Blood War · Official glossary','千年血戦篇・公式用語集')}</a></div>`:''}`;
    }
    function explore(){
      const v = voices[i],n=v.frames[shot],a=answers[2*i+shot];
      const [label,question,choices] = v.shots[shot];
      const next = selected.findIndex(x=>x===null);
      return `<div class="iw-panel">
        <div class="iw-still">
          <button class="iw-image" data-iw="photo" aria-label="${t('查看原图','Open still','拡大')} · ${label}"><img src="${frame(n)}" alt="${label}"><i>${icon('expand')}</i></button>
          <div class="iw-strip">
            ${v.shots.map(([title],k)=>`<button data-iw="shot-${k}" aria-pressed="${shot===k}"><img alt="" src="${frame(v.frames[k])}">${title}</button>`).join('')}
            ${fav(n)}
          </div>
        </div>
        <div class="iw-notes">
          <p>${v.intro}</p><h3>${question}</h3>
          <div class="iw-options">${choices.map(([answer],k)=>`<button data-iw="answer-${k}" aria-pressed="${a===k&&selected[i]===shot}">${answer}</button>`).join('')}</div>
          <div class="iw-response" role="status">${a===null?'':`<p>${choices[a][1]}</p>
            ${selected[i]!==shot?`<button data-iw="use">${t('改用这一帧','Use this frame','この一枚にする')}</button>`:
              `<button data-iw="${next<0?'end':'voice-'+next}">${next<0?t('打开三帧合页','Open triptych','三枚を並べる'):t('下一个视角','Next voice','次の視点')+' · '+voices[next].name}</button>`}`}
          </div>
          <div class="iw-source">${source(v)}</div>
        </div>
      </div>`;
    }
    function sheet(){
      const code = current();
      const cards=selected.map((s,k)=>{
        const v=voices[k], ans=answers[2*k+s], n=v.frames[s];
        return `<div class="iw-card" style="--iw-ac:${colors[k]}">
          <button data-iw="voice-${k}" aria-label="${t('重新选择','Change choice','選び直す')} · ${v.name}">
            <img src="${frame(n)}" alt=""><strong>${v.name}</strong>
            <span>${v.shots[s][2][ans][0]}</span>
          </button>
        </div>`;
      }).join('');
      const final = [
        [t('风经过了衣角，一护站稳了。','A gust catches the cloth. Ichigo holds his ground.','布が揺れ、一護は踏みとどまる。'),t('一护把重量送到了刀尖。','Ichigo carries the weight to the tip.','一護は重みを刃の先まで運ぶ。')],
        [t('藏在面具下的目光，还在看着身后的人。','Behind the mask, his gaze stays with the people at his back.','仮面の奥の視線が背後の人を気にかける。'),t('危险靠近时，身体比念头更快。','As danger closes in, his body moves faster than thought.','危険が迫り、思考より早く体が動く。')],
        [t('刀垂在身侧，他就站在这里。','Blade lowered, he stays right here.','刀を下ろし、彼はここに立ち続ける。'),t('下一步，黑刃已经劈开了花雨。','In one step the dark blade parts the petals.','次の一歩で、黒い刃が花びらを割る。')]
      ];
      return `<section class="iw-sheet">
        <div class="iw-title"><span>${t('你的画面解读','Your reading','あなたの読み方')} · ${seen.length}/8</span><h3>${endings[code]}</h3></div>
        <div class="iw-cards">${cards}</div>
        <p>${final.map((line,k)=>line[(code>>(2-k))&1]).join(' ')}</p>
        <div class="iw-foot">${t('点任意一帧修改选择。每组选择会得到不同的解读。','Choose a frame to revisit it. Each combination has a different reading.','一枚を選んでやり直せます。選び方によって読み方も変わります。')}</div>
        ${spoilerFree?`<p class="iw-muted">${icon('lock')}${t('关闭「剧透保护」还可查看终章。','Turn off Spoiler protection for the epilogue.','「ネタバレ防止」をオフにすると終章が開きます。')}</p>`:`<div class="iw-epilogue">
          <button class="iw-image" data-iw="final"><img src="${frame(6)}" alt="${t('两把斩月','Two blades','二振りの斬月')}"><i>${icon('expand')}</i></button>
          <div><h4>${t('终章 · 刀与我','Epilogue · The blade and I','終章・刃と自分')}</h4>
            <p>${t('回到凤凰殿，一护要和过去那个「斩月」告别。在这幅画面里，左右手都握着刀。一护终于能把一直在体内争执的两种声音，都叫作斩月。',
              'Back at the palace of the Sword God, Ichigo has to say goodbye to the Zangetsu he knew. Now he has a blade in each hand and can call both of those conflicting voices Zangetsu.',
              '鳳凰殿に戻り、これまでの「斬月」に別れを告げる一護。両手に刀を持つ今、ぶつかり合っていた二つの声を、どちらも斬月と呼べる。')}</p>
            <div>${fav(6)}<a href="https://bleach-anime.com/story/?id=13" target="_blank" rel="noreferrer">TYBW 013 · THE BLADE IS ME</a></div></div></div>`}
      </section>`;
    }
    function render(focus){
      area.innerHTML=`<div class="iw" style="--iw-ac:${colors[i]}">
        <div class="iw-nav" role="group" aria-label="${t('切换视角','Select a voice','視点を切り替え')}">${voices.map((v,k)=>tag(k,!summary&&k===i)).join('')}</div>
        ${summary?sheet():guide()+explore()}</div>`;
      if(focus)area.querySelector('[data-iw="'+focus+'"]')?.focus({preventScroll:true});
    }
    area.addEventListener('click',event=>{
      const b=event.target.closest('button[data-iw]');
      if(!b || b.disabled)return;
      const [action,arg]=b.dataset.iw.split('-');
      const n=Number(arg);
      if(action==='photo')return photo(shot+1,voices[i].frames);
      if(action==='final'&&!spoilerFree)return photo(1,[6,13,2]);
      let focus=b.dataset.iw, jump=false;
      if(action==='voice'){
        jump=summary || !b.closest('.iw-nav');
        summary=false;
        i=n;
        shot=selected[i]??0;
        lore=false;
      } else if(action==='shot')shot=n;
      else if(action==='answer'||action==='use'){
        if(action==='answer')answers[2*i+shot]=n;
        selected[i]=shot;
        focus='answer-'+answers[2*i+shot];
      } else if(action==='end' && complete()){
        summary=true;
        const code=current();
        if(!seen.includes(code))seen.push(code);
        focus='voice-'+i;
        jump=true;
      } else if(action==='lore')lore=!lore;
      else if(action==='save')collect(n);
      else return;
      saveView();
      render(focus);
      if(jump)area.scrollIntoView({block:'start'});
    },{signal});
    render();
  };
})();
