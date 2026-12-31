// C.C. • The four TV scenes follow broadcast order. The film has its own route.
// All choices and the final keepsake are personal readings, not quoted lines.
(() => {
  'use strict';
  const symbols={
    shield:'M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM12 6v12m-5-9 5 3 5-3',
    snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4',
    wings:'m2 4 8 4 2 7 2-7 8-4-2 7-8 9-8-9Zm5 6 5 5 5-5',
    slice:'M3 4q12-3 18 8L5 21ZM4 7q9-3 14 6M8 10h.1M9 15h.1M13 12h.1',
    heart:'M12 21 4 13C-2 6 6 0 12 6 18 0 26 6 20 13Z',
    open:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
    check:'m4 12 5 5L20 6',
    next:'M4 12h16m-6-6 6 6-6 6',
    seal:'M12 1 16 8 23 12 16 16 12 23 8 16 1 12 8 8ZM12 8l4 4-4 4-4-4Z'
  };
  const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[id]}"/></svg>`;
  const site='https://geass.jp/';
  const films=[4,1,3,6];
  const order=[2,0,3,1];
  const inRange = (v,max) => Number.isInteger(v) && v>=0 && v<max;

  window.journeys.cc = ({area,t,state,save,frame,photo,signal,spoilerFree=true,collect,isCollected}) => {
    const scenes=[
      {
        n:7, symbol:'shield', color:'#cceca3', ep:'STAGE 01', link:'first/story_01.html',
        name:t('新宿','Shinjuku','新宿'),piece:t('盾','Shield','盾'),
        title:t('白衣越过枪口','Between two strangers','白い服の向こう'),
        intro:t('新宿，枪口对着一个少年。白衣少女突然挡到了前面。把画面停在两人还来不及互报姓名的这一秒。','In Shinjuku a gun points at a boy. A girl in white steps between him and the barrel. Hold the moment before either has time to give a name.','新宿で少年に銃口が向けられる。間に飛び込む白い服の少女。二人が名乗る暇もない一瞬で、画面を止めてみる。'),
        lore:t('随后，C.C. 以实现一个愿望为条件，给了鲁路修使人绝对服从的 Geass。她能把条件说清楚，至于那个愿望，却要很久才肯告诉他。','C.C. grants Lelouch the power of absolute obedience in exchange for one wish. The terms come easily. It will take her much longer to tell him what she wants.','C.C. は願いを一つ叶えることを条件に、ルルーシュに絶対遵守のギアスを授ける。条件を口にできても、その願いを明かすまでには長い時間がかかる。'),
        views:[
          [t('看张开的衣袖','White sleeves','広がった袖'),t('对着枪口的人看得到危险。站在她身后的人，视野里忽然只剩一片白。','She can see the danger. For the boy behind her, the world suddenly turns white.','彼女には銃口が見える。その背後にいる少年の視界は、不意に白で埋まる。'),
           t('一片白','A flash of white','白い影'),t('挡在前面','A shield','盾になる')],
          [t('看两人的距离','The gap','二人の距離'),t('走这一步之前，他们还只是偶遇的陌生人。给对方争来的时间，短得只够吸一口气。','A step ago they were strangers who happened to meet. The time she buys him is just long enough for a breath.','一歩前までは偶然出会っただけの二人。彼女が稼いだ時間は、ほんのひと呼吸。'),
           t('一口气','One breath','ひと呼吸'),t('向前一步','A step forward','前への一歩')]
        ]
      },
      {
        n:5,symbol:'snow',color:'#a7dbff',ep:'STAGE 11',link:'first/story_11.html',
        name:t('成田','Narita','成田'),piece:t('雪','Snow','雪'),
        title:t('雪落在两个人之间','Snow between them','二人の間に降る雪'),
        intro:t('成田的山坡上，雪还在落。鲁路修呼出的白气散得很快，C.C. 却在这时回过头。','Snow drifts down the slopes of Narita. Lelouch’s breath fades into the air just as C.C. looks back.','成田の斜面に雪が降り続く。ルルーシュの白い息が消えかける頃、C.C. が振り返る。'),
        lore:t('山洞里，鲁路修偶然听见了她的真名。观众听不见那几个音节。等她让他再叫一次，那一声对她有多重要，已经很清楚了。','In the cave, Lelouch overhears her real name. We never hear the syllables. Her request to hear them again tells us how much they mean.','洞窟でルルーシュは偶然、彼女の本名を耳にする。視聴者には聞こえない。その名をもう一度呼んでほしいと願う姿が、名前の重みを伝えてくれる。'),
        views:[
          [t('跟着那缕白气','Watch his breath','白い息'),t('一句话说完，在冷空气里还有一小段看得见的尾音。你愿意把这片空白留给谁？','A spoken word lingers for an instant in the cold air. Who would you leave that little space for?','言い終えた言葉の余韻が、冷たい空気の中に一瞬だけ見える。この余白を誰のために残そう。'),
           t('等她开口','Wait for her','声を待つ'),t('先叫住她','Call out','呼びかける')],
          [t('看风里的长发','Watch her hair','風になびく髪'),t('风把头发吹向画面外，她的眼睛却望向相反的方向。只差这一次回头，两人就会错开。','The wind carries her hair one way, her eyes look the other. They might have missed each other by a single turn.','髪は風に流され、目だけが反対を向く。振り返らなければ、二人はすれ違ったかもしれない。'),
           t('停在雪里','Stay in the snow','雪の中で待つ'),t('回头望去','Look back','振り返る')]
        ]
      },
      {
        n:9,symbol:'wings',color:'#e8b7ec',ep:'STAGE 25',link:'first/story_2425.html',
        name:t('驾驶舱','Cockpit','操縦席'),piece:t('翼','Wings','翼'),
        title:t('并肩坐过的地方','A seat beside her','隣の席'),
        intro:t('驾驶舱把外面的战场隔开。镜头推到 C.C. 眼前，能看清她的表情，却看不见她正在看的人。','The cockpit shuts out the battlefield. The close-up shows C.C.’s expression and leaves the person she is looking at outside the frame.','外の戦場を隔てる操縦席。カメラが寄ると C.C. の表情だけが見えて、視線の先にいる人は画面の外に隠れる。'),
        lore:t('神根岛近在眼前，鲁路修得去找娜娜莉。C.C. 留下驾驶高文号，独自迎战。新宿那天，她站在他前面。这一回，她把前面的路让给了他。','Near Kamine Island, Lelouch needs to find Nunnally. C.C. stays in the Gawain to fight alone. In Shinjuku she stepped in front of him. Here she clears his way forward.','神根島でナナリーを捜すルルーシュを送り出し、C.C. はガウェインに残り一人で戦う。新宿では彼の前に立ち、今度は彼の前に道を開く。'),
        views:[
          [t('看她的眼睛','Her eyes','まなざし'),t('先遮住画面的边缘。只看她略微垂下的眼睛，很难想象周围还在交战。','Imagine covering the edges. Her lowered gaze gives almost no hint of the fight outside.','画面の端を隠してみる。少し伏せた目だけでは、外で戦いが続いているとは思えない。'),
           t('记住眼神','Keep that gaze','まなざしを記す'),t('目送他走','See him off','見送る')],
          [t('看向画面之外','Beyond the frame','画面の外'),t('如果镜头再往后退一点，两张座位就能一起入画。你想在这两张座位之间留点什么？','Pull the camera back a little and both seats would fit. What would you leave between them?','もう少し引けば、二つの席が画面に収まる。その間に何を残したい？'),
           t('片刻安静','A quiet pause','ひと時の静けさ'),t('一句保重','A farewell','気遣う一言')]
        ]
      },
      {
        n:2,symbol:'slice',color:'#ffcf94',ep:'R2 · TURN 16',link:'r2/story_16.html',
        name:t('餐桌','Table','食卓'),piece:t('披萨','Pizza','ピザ'),
        title:t('趁芝士还热','While the cheese is warm','チーズが熱いうちに'),
        intro:t('视线从驾驶舱回到桌边。她小心托着披萨，咬下去，眼睛一下子弯了起来。','From the cockpit to the table. She cradles a slice of pizza, takes a bite and closes her eyes in delight.','操縦席から食卓へ。両手で大切にピザを支え、ひと口かじった途端に目を細める。'),
        lore:t('上一话揭开了她的过去。年幼的她曾得到让所有人爱上自己的 Geass，后来又被迫继承不死的 Code。如今失去那段记忆，连最熟悉的披萨都能让她像第一次尝到那样惊喜。','The previous episode reveals a childhood Geass that made everyone love her, then a Code of immortality forced upon her. With those memories gone, even her favorite pizza can delight her like a first taste.','前の回で明かされた幼い頃の記憶。誰からも愛されるギアスを授かり、やがて不死のコードを押しつけられた。記憶を失った今、大好物のピザにも初めて出会うように驚く。'),
        views:[
          [t('留意她的双手','Her hands','両手'),t('手指托着饼边，一点也舍不得让馅料掉下来。把盘子推近一点，她就可以放心吃了。','Her fingers support the crust so nothing slips off. Move the plate a little closer and she can eat without a worry.','具が落ちないように指先で生地を支える。そっと皿を寄せたら、もっと安心して食べられそうだ。'),
           t('慢慢吃完','Take her time','ゆっくり味わう'),t('把盘子推近','Offer a plate','皿を寄せる')],
          [t('看她眯起眼睛','Her closed eyes','細めた目'),t('她还没开口说好不好吃，眼睛已经回答了。那一瞬间不需要任何契约。','Her eyes answer the question before she can say how it tastes. No contract is needed for this moment.','おいしいかどうか、言うより先に目が答えている。その瞬間に契約はいらない。'),
           t('记住这一口','Savor the bite','ひと口を覚える'),t('分一块给他','Share a slice','分け合う')]
        ]
      }
    ];

    const album=[
      [t('门前','At the door','扉の前'),t('鲁路修缩成很小的一团。她得俯下身，才能把他整个抱住。','Lelouch curls up so tightly that she has to bend down to hold him.','小さくうずくまるルルーシュを包むように、彼女は身をかがめる。')],
      [t('金瞳','Gold','金の瞳'),t('金色的眼睛里有光。把目光往下移一点，那点笑意才显出来。','Her golden eyes catch the light. Look a little lower to catch the smile.','光を映す金色の瞳。視線を少し下げると、ほほえみに気づく。')],
      [t('印记','Mark','紋章'),t('红色的光落到双眼之间。回看前一帧，柔和的神情已经换成了决心。','Red light falls between her eyes. Compare it with the last shot. Warmth gives way to determination.','瞳の間に赤い光が宿る。前の一枚と見比べると、柔らかな表情が決意に変わっている。')],
      [t('同行','Together','二人旅'),t('行囊几乎遮住了整个背影。前方是人群，身边是跟着她一起往前走的人。','Her pack almost covers her back. A crowd lies ahead, and someone keeps pace beside her.','大きな荷物が背中を覆う。前方には人混みがあり、隣には歩調を合わせてくれる人がいる。')]
    ];
    const endings=[
      [t('把钟拨慢一格','A little more time','時計をひと目盛り戻す'),t('每一扇窗都多停了一会儿。藏在契约背后的，是能安心吃完一顿饭的时间。','You lingered at every window. Behind the pact, there is time enough to finish a meal in peace.','どの窓辺でも少し長く立ち止まった。契約の奥にあるのは、安心して食事を終えられる時間。')],
      [t('等一句回答','Room for a reply','返事を待つ'),t('长久的沉默里有一次主动靠近。轻得像雪落下来，足够让人回头。','One small gesture crosses a long silence. Light as falling snow, it is enough to make someone turn.','長い沈黙の中で一度だけ近づいた。降る雪のように軽くても、振り向くには十分だった。')],
      [t('两个人的步幅','In step','二人の歩幅'),t('两次停留，两次伸手。走在一起的时候，总有一个人记得慢半步。','Twice you paused, twice you reached out. Walking together means remembering to slow down half a step.','二度立ち止まり、二度手を伸ばした。一緒に歩くときは、どちらかが半歩ゆるめている。')],
      [t('出发前的一秒','Before setting out','出発まであと一秒'),t('三次向前，一次停留。留出的这一秒，刚好够把身边人的样子记下来。','Three steps forward, one pause. That second is just enough to remember the face beside you.','三度進んで、一度だけ止まった。その一秒があれば、隣にいる人の顔を覚えられる。')],
      [t('从伸手开始','Within reach','手を伸ばすところから'),t('每一次都选择了靠近。大到挡下一次危险，小到递出一只盘子，都是她和另一个人之间的事。','You reached out each time. Shielding someone from danger and passing a plate both close the distance between two people.','どの場面でも近づく方を選んだ。危険からかばうことも、皿を差し出すことも、二人の距離を縮めていく。')]
    ];

    // Each choice stores a detail (0 or 1) and a keepsake (0 or 1).
    // Only a consecutive run of collected pieces can unlock the next scene.
    const old=state.corridor||{};
    const picks=[];
    for(let k=0;k<scenes.length&&inRange(old.picks?.[k],4);k++)picks.push(old.picks[k]);
    const full=()=>picks.length===scenes.length;
    let step=Math.min(picks.length,inRange(old.step,4)?old.step:0);
    let placed=full()&&inRange(old.placed,5)?old.placed:0;
    let puzzle=full()&&old.puzzle===true;
    const remembered=k=>picks[k]===undefined?null:picks[k]>>1;
    let detail=remembered(step),miss=false,hint=false,back=false,film=-1;
    const persist=()=>{
      state.corridor={step,picks,placed,puzzle};
      save();
    };
    const word=k=>scenes[k].views[remembered(k)][2+(picks[k]%2)];
    const link=(path,label)=>`<a href="${site+path}" target="_blank" rel="noreferrer">${label}</a>`;
    const lock=()=>`<p class="ccr-lock">${icon('lock')}${t('在上方关闭「剧透保护」即可阅读剧情。','Turn off Spoiler protection above to read the story.','上の「ネタバレ防止」をオフにすると物語が読めます。')}</p>`;
    function still(n,title){
      const on=isCollected(n);
      return `<div class="ccr-still">
        <button data-ccr="photo-${n}" aria-label="${t('查看原图','Open still','拡大')} · ${title}"><img src="${frame(n)}" alt="${title}">${icon('open')}</button>
        <button data-ccr="save-${n}" data-scene="${n}" aria-pressed="${on}" aria-label="${t('收藏画面','Save still','場面を保存')}">${icon('heart')}</button>
      </div>`;
    }
    function rail(){
      return `<nav class="ccr-rail" aria-label="${t('按播出顺序回看','TV chapters in broadcast order','放送順に振り返る')}">
        ${scenes.map((s,k)=>`<button data-ccr="step-${k}" style="--pane:${s.color}" ${k>picks.length?'disabled':''} aria-pressed="${!puzzle&&step===k}">
          <i>${icon(k>picks.length?'lock':s.symbol)}</i><span><small>${s.ep}</small>${s.name}</span>
          ${picks.length>k?icon('check'):''}</button>`).join('')}
        </nav>`;
    }
    function entry(){
      const s=scenes[step],d=s.views[detail],saved=remembered(step),done=saved!==null;
      const next=full()?'join':'step-'+picks.length;
      return `<div class="ccr-spread" style="--pane:${s.color}">
          <div>${still(s.n,s.title)}
            <div class="ccr-caption">${icon(s.symbol)} ${s.ep}<span>${s.name}</span></div>
            ${spoilerFree?lock():`<button class="ccr-flip" data-ccr="back" aria-expanded="${back}">${t('记忆背面','Behind the memory','記憶の裏側')}<span>${back?'−':'+'}</span></button>
              ${back?`<div class="ccr-back"><p>${s.lore}</p>${link(s.link,t('官方分集','Official episode guide','公式あらすじ'))} ${step===3?link('r2/chara_04.html','C.C.'):''}</div>`:''}`}
          </div>
          <div class="ccr-copy">
            <h3>${s.title}</h3><p>${s.intro}</p>
            <div class="ccr-options">${s.views.map(([name],i)=>`<button data-ccr="inspect-${i}" aria-pressed="${detail===i}">${name}</button>`).join('')}</div>
            ${d?`<div class="ccr-inside"><p>${d[1]}</p>
              <strong>${t('给这枚碎片留一句话','Leave a note on the piece','かけらに残す言葉')}</strong>
              <div class="ccr-options">${d.slice(2).map((note,i)=>`<button data-ccr="take-${i}" aria-pressed="${picks[step]===detail*2+i}">${note}</button>`).join('')}</div></div>`:''}
            ${done?`<div class="ccr-next"><span role="status">${icon(s.symbol)} ${s.piece} · ${word(step)}</span>
              <button data-ccr="${next}">${full()?(placed===4?t('回看彩窗','View glass','彩窓を見る'):t('拼合契约','Assemble','契約をつなぐ')):t('下一扇窗','Next window','次の窓')}${icon('next')}</button></div>`:''}
          </div>
        </div>`;
    }
    // Each quadrant is a separate pane with a facet in the glass.
    const rose=()=>`<svg class="ccr-rose" viewBox="-108 -108 216 216" aria-hidden="true">
      <circle r="103"/><circle r="99" stroke-dasharray="1 6"/><circle r="94"/>
      ${scenes.map((s,i)=>`<g transform="rotate(${90*i})" style="color:${i<placed?s.color:'#485363'}">
        <path d="M4-16 4-90A90 90 0 0 1 90-4L16-4Z" fill="currentColor" fill-opacity="${i < placed ? 0.29 : 0.09}"/>
        <path d="M5-89 37-64 64-37 89-5 40-18 18-40ZM37-64 64-64 64-37 40-18 15-15 18-40Z" fill="currentColor" fill-opacity="${i < placed ? 0.26 : 0.04}"/>
        <path d="M18-40 37-64M64-37 40-18M64-64 16-16M4-90 4-105 11-94"/>
        <circle cx="44" cy="-44" r="17" fill="#191e29"/>
        <path transform="translate(44 -44) rotate(${-90*i}) translate(-12 -12)" d="${symbols[s.symbol]}" stroke-width="1.6"/>
      </g>`).join('')}
      <path d="M0-32 8-8 32 0 8 8 0 32-8 8-32 0-8-8Z" fill="#171d23"/>
      <path d="M0-10 6 0 0 10-6 0Z" fill="currentColor"/>
    </svg>`;
    function puzzlePage(){
      const target=scenes[placed];
      return `<div class="ccr-spread ccr-puzzle">
        ${rose()}<div class="ccr-copy">
        <h3>${t('把记忆拼回彩窗','Restore the stained glass','彩窓をつなぐ')} · ${placed}/4</h3>
        <p>${t('按刚才走过的顺序放入四枚碎片。选错可以重试，已经拼好的部分会保留。','Place the pieces in the order you visited the scenes. Try again if you miss. Finished panes stay in place.','訪れた順に四つのかけらをはめよう。違っても、はめた分はそのまま残ります。')}</p>
        <div class="ccr-pieces">${order.map(i=>`<button style="--pane:${scenes[i].color}" ${i<placed?'disabled':''} data-ccr="piece-${i}">${icon(i<placed?'check':scenes[i].symbol)}<span>${scenes[i].piece}<small>${word(i)}</small></span></button>`).join('')}</div>
        <div class="ccr-prompt" role="status">${miss?t('还没到这段记忆。','That one comes later.','その記憶はもう少し後。'):''}
          ${hint||miss?`${target.ep} · ${target.name} · ${target.piece}`:t('下一枚','Next','次')+' · '+target.ep}</div>
        <button class="ccr-flip" data-ccr="hint" aria-expanded="${hint||miss}">${t('提示','Hint','ヒント')}<span>${hint||miss?'−':'+'}</span></button>
        </div></div>`;
    }
    function coda(){
      if(spoilerFree)return lock();
      const tv=film<0;
      return `<div class="ccr-coda">
        <div class="ccr-options">
          <button data-ccr="tv" aria-pressed="${tv}">${t('电视版终幕','TV epilogue','テレビ版の終幕')}</button>
          <button data-ccr="film" aria-pressed="${!tv}">${t('剧场版别册','Film album','劇場版別冊')}</button>
        </div>
        <div class="ccr-spread">
          <div>${tv?still(8,t('蓝天','Blue sky','青空')):still(films[film],album[film][0])}</div>
          <div class="ccr-copy">
            ${tv?`<h3>R2 · TURN 25</h3><p>${t('她仰望蓝天，一朵白云从眼前飘过。还记得新宿那天她说起的孤独吗？最后，她把这句话留给了鲁路修。镜头里只剩她，声音却仍然有了去处。','A white cloud drifts by as she looks up. Remember what she said about loneliness in Shinjuku? Here under the blue sky she addresses Lelouch. She is alone in the frame, but her words have somewhere to go.','仰いだ青空に白い雲が流れる。新宿で語った孤独を覚えているだろうか。最後にルルーシュに語りかける彼女。画面には一人でも、言葉には届く先がある。')}</p>${link('r2/story_25.html',t('电视版最终话','TV finale','テレビ版最終話'))}`:
            `<h3>${t('复活的鲁路修','Lelouch of the Re;surrection','復活のルルーシュ')}</h3>
            <p>${t('这条故事线从剧场版三部曲延续而来。电视版的长廊停在上一页的蓝天。','This story follows the film trilogy. The TV timeline closes under the blue sky in the other tab.','劇場版三部作から続く物語。テレビ版の回廊は隣のタブの青空で幕を閉じる。')}</p>
            <div class="ccr-film">${album.map(([title],k)=>`<button aria-pressed="${film===k}" data-ccr="cut-${k}">${title}</button>`).join('')}</div>
            <p role="status">${album[film][1]}</p>${link('R-geass/',t('剧场版官网','Official film site','劇場版公式サイト'))}`}
          </div>
        </div></div>`;
    }
    function result(){
      const [title,text]=endings[picks.reduce((sum,p)=>sum+p%2,0)];
      return `<div class="ccr-spread ccr-puzzle">${rose()}<div class="ccr-copy">
        <h3>${title}</h3><p>${text}</p>
        <div class="ccr-pieces">${scenes.map((s,i)=>`<button data-ccr="step-${i}" style="--pane:${s.color}">${icon(s.symbol)}<span>${word(i)}<small>${s.name}</small></span></button>`).join('')}</div>
        <p class="ccr-fine">${t('选一枚碎片重写它。彩窗会留下你最新的四句话。','Choose a piece to rewrite it. The glass keeps your latest four notes.','かけらを選び直すと、彩窓には新しい四つの言葉が残ります。')}</p>
        </div></div>${coda()}`;
    }
    function render(focus){
      area.innerHTML=`<div class="ccr">
        ${rail()}
        <div class="ccr-guide"><span>${t('电视版 · 选一个细节，再留一句话，收下契约碎片。','TV series · Choose a detail and a note to collect each piece.','テレビ版・気になるところと言葉を選び、契約のかけらを集めよう。')}</span>
          <button data-ccr="join" ${full()?'':'disabled'} aria-pressed="${puzzle}">${icon(full()?'seal':'lock')}${t('契约碎片','Pact pieces','契約のかけら')} ${picks.length}/4</button>
        </div>
        ${puzzle?(placed===4?result():puzzlePage()):entry()}
      </div>`;
      if(focus)area.querySelector('[data-ccr="'+focus+'"]')?.focus({preventScroll:true});
    }
    area.addEventListener('click',e=>{
      const b=e.target.closest('button[data-ccr]');
      if(!b||b.disabled)return;
      let focus=b.dataset.ccr,jump=false;
      const [action,value]=focus.split('-'), n=Number(value);
      if(action==='photo'||action==='save'){
        const group=puzzle&&placed===4&&!spoilerFree?(film<0?[8]:films):[scenes[step].n];
        if(!group.includes(n))return;
        if(action==='photo')return photo(group.indexOf(n)+1,group);
        collect(n);
      } else if(action==='step'&&inRange(n,4)&&n<=picks.length){
        jump=puzzle||!b.closest('.ccr-rail');
        puzzle=false;step=n;detail=remembered(step);back=false;
      } else if(action==='inspect'&&inRange(n,2))detail=n;
      else if(action==='take'&&detail!==null&&inRange(n,2))picks[step]=detail*2+n;
      else if(action==='back'&&!spoilerFree)back=!back;
      else if(action==='join'&&full()){
        jump=!puzzle;puzzle=true;miss=false;hint=false;film=-1;
      } else if(action==='hint'){hint=!(hint||miss);miss=false}
      else if(action==='piece'&&puzzle&&placed<4&&inRange(n,4)){
        miss=n!==placed;
        if(!miss){
          placed++;hint=false;
          focus=placed===4?'join':'piece-'+order.find(k=>k>=placed);
          jump=placed===4;
        }
      } else if(!spoilerFree&&placed===4&&puzzle&&action==='tv')film=-1;
      else if(!spoilerFree&&placed===4&&puzzle&&action==='film')film=0;
      else if(!spoilerFree&&placed===4&&puzzle&&action==='cut'&&inRange(n,4))film=n;
      else return;
      persist();
      render(focus);
      if(jump)area.scrollIntoView({block:'start'});
    },{signal});
    render();
  };
})();
