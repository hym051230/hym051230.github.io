/* Still Awake? · Night walk and C.C.'s pact */
(() => {
  'use strict';

  const symbol = {
    shop: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-4.5 2 3.3 3.3 0 0 1-4.5 0 3.3 3.3 0 0 1-4.5 0A3 3 0 0 1 3 10Z"/><path d="M9 20v-5h6v5"/>',
    road: '<path d="m3 21 5-18m13 18L16 3m-4 2v2m0 4v3m0 4v3"/>',
    roof: '<path d="M4 12h16v8H4zm3 0V4h7v8m-7-4h7m2 4V8h4v4m-11 4h1m4 0h1"/>',
    radio: '<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M8 2v5m7-3v3m-5 4h4m-4 3h4m-4 3h1"/>',
    moon: '<path d="M18 16A9 9 0 0 1 8 4a9 9 0 1 0 10 12ZM17 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    flip: '<path d="M6 8 3 5l3-3M3 5h12a6 6 0 0 1 6 6M18 16l3 3-3 3m3-3H9a6 6 0 0 1-6-6"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    key: '<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-5-5 3-3m0 6 3-3"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    wind: '<path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a2 2 0 1 0-2-2M3 16h10a3 3 0 1 1-3 3"/>',
    star: '<path d="M12 2q1 9 10 10-9 1-10 10-1-9-10-10Q11 11 12 2Z"/>',
    ring: '<circle cx="9" cy="9" r="6"/><circle cx="15" cy="15" r="6"/>',
    play: '<path d="M6 3v18l15-9Z" fill="currentColor" stroke="none"/>',
    expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'
  };
  const icon = id => '<svg viewBox="0 0 24 24" class="rt-icon" aria-hidden="true">' + symbol[id] + '</svg>';
  const pad = n => String(n).padStart(2,'0');
  const safeIndex = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
  const clips = (s, max) => Array.from(new Set((Array.isArray(s) ? s : []).filter(i => safeIndex(i,max))));

  // A small illustrated walk, not a map of real locations. The light changes with local time.
  function district() {
    let seed = 256;
    const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
    const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
    const stars = repeat(90, () => `<circle cx="${rnd(800)}" cy="${rnd(150)}" r="${rnd(9)/10 + .55}" opacity=".${rnd(7)+2}"/>`);
    const blocks = repeat(50, i => {
      const x = i*17-7, y = 90 + rnd(68), w = 14 + rnd(16);
      return `<path d="M${x} 188V${y}h${w}V188Z" opacity=".${rnd(5)+5}"/>`;
    });
    // Isometric façades and rooftops, with two different window orientations.
    const building = (x,y,w,h) => {
      const top = y-h, side = w*.42;
      return `<g transform="translate(${x} ${top})">
        <path fill="#171832" d="M0 0l${-w} ${-side}v${h}l${w} ${side}Z"/>
        <path fill="url(#rt-windows)" d="M0 0l${-w} ${-side}v${h}l${w} ${side}Z"/>
        <path fill="#353465" d="M0 0l${w} ${-side}v${h}l${-w} ${side}Z"/>
        <path fill="url(#rt-windows2)" d="M0 0l${w} ${-side}v${h}l${-w} ${side}Z"/>
        <path fill="var(--rt-roofs)" stroke="#9689ce" stroke-width="1" d="M0 0l${w} ${-side} ${-w} ${-side} ${-w} ${side}Z"/>
        <path fill="#453f74" d="M0 -5l${w*.50} ${-side*.50} ${-w*.50} ${-side*.50} ${-w*.50} ${side*.50}Z"/>
      </g>`;
    };
    const b = [
      [10,245,35,65],[81,228,29,58],[188,200,26,38],[242,196,18,37],[297,174,19,20],
      [486,190,23,42],[523,180,15,22],[581,187,27,46],[728,185,20,20],[789,212,30,65],
      [302,274,20,30],[267,291,20,43],[443,276,17,36],[477,292,17,26],[388,326,23,33],
      [674,337,40,80],[744,302,28,75],[798,341,32,89],[615,369,28,55],[560,390,20,56],
      [4,439,45,53],[86,435,37,67],[177,457,33,44],[124,505,48,75],[244,508,49,56],
      [426,495,39,34],[489,536,52,83],[709,524,54,102],[790,488,40,98]
    ];
    const streets = '<path d="M-35 214 670 514M-75 289 467 520M145 140 817 425M493 137 830 280M-36 402 603 130M115 504 835 198M435 516 824 351M-77 316 319 148"/>';
    return `<svg class="rt-district" viewBox="0 0 800 490" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rt-sky" x2="0" y2="1"><stop stop-color="var(--rt-zenith)"/><stop offset="1" stop-color="var(--rt-horizon)"/></linearGradient>
        <linearGradient id="rt-town" x2="0" y2="1"><stop stop-color="var(--rt-field)"/><stop offset="1" stop-color="#24234f"/></linearGradient>
        <pattern id="rt-windows" width="33" height="21" patternTransform="skewY(23)" patternUnits="userSpaceOnUse">
          <path stroke="#afa5fb" stroke-width="4" d="M3 6h4m4 0h4m4 0h4m4 0h4M11 16h4m12 0h4"/>
          <path stroke="#ffe1bb" stroke-width="4" d="M3 16h4m12 0h4"/>
        </pattern>
        <pattern id="rt-windows2" width="35" height="20" patternTransform="skewY(-23)" patternUnits="userSpaceOnUse">
          <path stroke="#bfbcff" stroke-width="3.7" d="M2 4h5m4 0h5m4 0h5m4 0h5M2 14h5m13 0h5"/>
          <path stroke="#ffb9df" stroke-width="3.7" d="M11 14h5m13 0h5"/>
        </pattern>
      </defs>
      <path d="M0 0H800V178H0Z" fill="url(#rt-sky)"/>
      <g fill="#fff5fc">${stars}</g>
      <g transform="translate(136 74)" fill="#fff4dc">
        <circle r="58" opacity=".07"/><circle r="43" opacity=".14"/>
        <path class="rt-crescent" d="M0 -31A31 31 0 1 0 31 4 30 30 0 0 1 0 -31"/>
        <circle class="rt-sun" r="29"/>
      </g>
      <g fill="#292753">${blocks}</g>
      <path d="M0 163H800V490H0Z" fill="url(#rt-town)"/>
      <path d="M-40 455 427 256 835 88" stroke="#72c2f9" stroke-width="24" opacity=".42"/>
      <path d="M-40 455 427 256 835 88" stroke="#274486" stroke-width="21"/>
      <path d="M-40 455 427 256 835 88" stroke="#b6e7ff" stroke-width="1.5" stroke-dasharray="16 27" opacity=".65"/>
      <g stroke="#9181ce" stroke-width="10" opacity=".5">${streets}</g>
      <g stroke="#cec1ea" stroke-width="1.3" stroke-dasharray="7 8" opacity=".84">${streets}</g>
      <g stroke="#fff4de" stroke-width="3"><path d="M215 192 507 316M636 258 730 218" stroke-dasharray="8 5"/></g>
      ${b.map(block=>building(...block)).join('')}
      <path d="M128 275 339 365 650 233 368 190 128 275" stroke="#1b133a" stroke-width="11" opacity=".8"/>
      <path d="M128 275 339 365 650 233 368 190 128 275" stroke="#ffbde1" stroke-width="5" stroke-dasharray="5 10"/>
      <path class="rt-secret-route" d="M650 233Q698 35 531 80 400 115 368 190" stroke="#fff6bd" stroke-width="4" stroke-dasharray="4 10"/>
    </svg>`;
  }

  window.rooms.nazuna = ctx => {
    const {area,t,state} = ctx;
    const stops = [
      ['shop',16,56,4, t('便利店','The shop','コンビニ'),t('路过便利店','A stop at the store','コンビニに寄り道'),
        t('自动门合上了。绕过亮着的招牌，街角有一台自动贩卖机。','The doors slide shut behind you. Around the corner, a vending machine is still glowing.','自動ドアが閉まる。看板の灯りを抜けた角に、自販機が一台。')],
      ['road',42.4,74.5,3,t('街道','The street','通り'),t('下个路口','At the crossing','次の交差点'),
        t('在人群里认出荠的那一刻，她刚好回头。跟她穿过斑马线，再拐个弯就到天台。','Just as you spot Nazuna in the crowd, she looks back. Follow her across the street. The rooftop is just around the corner.','人混みの中でナズナを見つけた瞬間、彼女が振り向いた。横断歩道を渡り、角を曲がれば屋上だ。')],
      ['roof',81.25,47.55,2,t('天台','Rooftop','屋上'),t('天台见','Meet on the roof','屋上で会おう'),
        t('沿消防梯爬到最高处。身后的门一关，远处楼群的灯就像另一片星空。','Climb the fire escape. As the door clicks shut, the windows across town look like a second sky.','非常階段を上りきる。背中で扉が閉まると、遠くの窓明かりがもうひとつの星空に見える。')],
      ['radio',46,38.8,6,t('对讲机','Radio','無線'),t('听得到吗？','Can you hear me?','聞こえる？'),
        t('对讲机里响了两声。要按下通话键，还是直接去天台见她？','Two clicks on the radio. Do you answer, or head straight to the rooftop?','無線が二度鳴った。返事をする？ それとも屋上まで会いに行く？')],
      ['moon',66.4,16.3,5,t('云上','Above town','雲の上'),t('凌晨的第五站','A fifth stop before dawn','夜明け前の五つ目の駅'),
        t('「我一直盼着能和谁一起来这里。」荠背着光，飞过灯火。','“I’ve always wanted to come here with someone.” Nazuna carries Ko over the city lights.','「誰かと来るのに憧れてた。」ナズナはコウを背負い、街の灯りを飛び越える。')]
    ];
    const visited = new Set(clips(state.nightStops,5));
    let current = safeIndex(state.stop,5) ? state.stop : 3;
    let preview = false;
    const name = (id)=>stops[id][4];
    const aria = t('夜游地点','Night walk stops','夜の散歩道のスポット');
    area.innerHTML = `
      <div class="rt-walk rt-root">
        <div class="rt-map">
          <div class="rt-time"><span>${icon('clock')}<time></time><span class="rt-phase"></span></span>
            <button class="rt-preview" type="button"></button>
          </div>
          <div class="rt-city" role="group" aria-label="${aria}">
            ${district()}
            ${stops.map(([key,x,y],i)=>`<button class="rt-pin" style="left:${x}%;top:${y}%" type="button">
              <span>${icon(key)}</span><b>${name(i)}</b></button>`).join('')}
          </div>
          <div class="rt-legend">
            <span class="rt-count"></span>
            <span class="rt-hint"></span>
          </div>
        </div>
        <div class="rt-stop">
          <div class="rt-preview-frame">
            <img loading="lazy" alt="">
            <button class="rt-expand" type="button" aria-label="${t('放大剧照','Enlarge the still','場面写真を拡大')}">${icon('expand')}</button>
          </div>
          <div class="rt-copy">
            <div class="rt-text" aria-live="polite"><h3></h3><p></p></div>
            <div class="rt-options">
              <button class="rt-solid" type="button">${icon('radio')}${t('按键回应','Radio back','無線で返す')}</button>
              <button class="rt-ghost" type="button">${icon('roof')}${t('去天台','To the roof','屋上へ')}</button>
            </div>
            <button class="rt-sky-mad rt-solid" type="button">${icon('play')}${t('从 01:47 看《收到请回答》','Watch Please Respond at 01:47','01:47 から「聞こえたら、応えて」')}</button>
          </div>
        </div>
      </div>`;

    const el = selector => area.querySelector(selector);
    const pins = Array.from(area.querySelectorAll('.rt-pin'));
    const clock = el('time'), toggle = el('.rt-preview');
    function locate(i, persist=true) {
      current=i;
      if (persist) {
        visited.add(i);
        state.nightStops = Array.from(visited);
        state.stop = i;
        ctx.save();
      }
      const [, , , n, , title,description] = stops[i];
      pins.forEach((button,j)=>{
        button.setAttribute('aria-pressed',String(j===i));
        button.classList.toggle('rt-visited',visited.has(j));
      });
      const img = el('.rt-preview-frame img');
      img.src = ctx.frame(n);
      img.alt = title;
      el('.rt-text h3').textContent = title;
      el('.rt-text p').textContent = description;
      el('.rt-options').hidden = i===4;
      el('.rt-sky-mad').hidden = i!==4;
      el('.rt-count').textContent = t('到访','Visited','立ち寄り')+'  '+visited.size+' / 5';
    }
    function refresh(){
      const time = new Date(), h = time.getHours(), afterMidnight = h<5;
      if (afterMidnight) preview=false;
      const late = preview || afterMidnight;
      const phase = late ? 'late' : h<7?'dawn':h<17?'day':h<19?'dusk':'night';
      const titles = {
        late:t('凌晨','After midnight','深夜'), dawn:t('清晨','Dawn','朝焼け'),
        day:t('白昼','Daylight','昼間'), dusk:t('黄昏','Dusk','夕暮れ'), night:t('入夜','Night','夜')
      };
      el('.rt-walk').dataset.phase=phase;
      clock.dateTime = clock.textContent = preview?'02:04':pad(h)+':'+pad(time.getMinutes());
      el('.rt-phase').textContent = preview ? t('预览','Preview','プレビュー') : titles[phase];
      toggle.hidden = afterMidnight;
      toggle.textContent = preview ? t('回到现在','Live time','現在に戻る') : t('预览凌晨 02:04','Preview 02:04','02:04 の景色');
      toggle.setAttribute('aria-pressed',String(preview));
      pins[4].hidden = !late;
      el('.rt-hint').textContent = late ? t('月亮上多了一站','A new stop on the moon','月に寄り道できる') : t('云上只在 00:00–04:59 出现','Above town opens 00:00–04:59','雲の上は 00:00–04:59 限定');
      if (!late && current===4) locate(3,false);
    }
    pins.forEach((b,i)=>b.onclick=()=>locate(i));
    toggle.onclick=()=>{
      preview=!preview;
      refresh();
      if (preview) locate(4);
    };
    el('.rt-expand').onclick=()=>ctx.photo(stops[current][3]);
    function respond(id,stop,seconds=0) {
      locate(stop);
      ctx.earn(id);
      ctx.openFilm(id,seconds);
    }
    el('.rt-options .rt-solid').onclick=()=>respond('reply',3);
    el('.rt-options .rt-ghost').onclick=()=>respond('nazuna',2);
    el('.rt-sky-mad').onclick=()=>respond('reply',4,107);
    locate(current,false);
    refresh();
    if (ctx.signal) {
      const timer=setInterval(refresh,15000);
      ctx.signal.addEventListener('abort',()=>clearInterval(timer),{once:true});
    }
  };

  window.rooms.cc = ctx => {
    const {area,t,state} = ctx;
    // Dialogue cue points from the blue-sky cut of 共犯.
    const memories = [
      {sign:'wind',frame:5,start:34.83,
        name:t('风声','Wind','風の音'),
        line:t('王之力会让你孤独','The power of the king will leave you alone.','王の力は お前を孤独にする'),
        note:t('棋子切到王座。说出孤独的人，也在独自祈祷。','A chess piece gives way to a throne. The one who warns of loneliness prays alone.','駒から玉座へ。孤独を告げる彼女も、ひとりで祈っている。')},
      {sign:'ring',frame:6,start:48.02,
        name:t('同行','Together','ふたり'),
        line:t('我们是共犯','We are accomplices.','俺たちは共犯者'),
        note:t('音乐退去，背靠背的两个人填满了剪影之间的空白。','The music recedes. The space between the silhouettes fills with an image of the two standing back to back.','音楽が遠のき、影と影の隙間に、背中を預け合うふたりが映る。')},
      {sign:'star',frame:4,start:72.17,
        name:t('重逢','Reunion','再会'),
        line:t('我相信 总有一天你会变回原来的样子','I believed you would be yourself again someday.','お前がいつの日か元に戻ることを信じて'),
        note:t('把时间留给门前的这一次拥抱，再去看她在他眼睛里的倒影。','Stay with the embrace at the door, then look for her reflection in his eyes.','扉の前で抱き合うふたり。その先に、彼の瞳に映る彼女が見える。')},
      {sign:'moon',frame:null,start:94.55,
        name:t('蓝天','Blue sky','青空'),
        line:t('对吧 鲁鲁修','Right, Lelouch?','なあ ルルーシュ'),
        note:t('最初的告诫在这里有了回音。字幕淡去，蓝天下还留着她的侧脸。','Her warning finds an answer. The subtitles fade, leaving her profile against the blue.','あの忠告に答えが届く。字幕が消え、青空に横顔だけが残る。')}
    ];
    const found = new Set(clips(state.fragments,3));
    const signed = ()=>safeIndex(state.pact,3);
    const unlocked = ()=>signed() && found.size===3;
    let active = safeIndex(state.memory,unlocked()?4:3) ? state.memory : 0;
    let back = false;

    area.innerHTML=`
      <div class="rt-root rt-pact">
        <div class="rt-folio">
          <button class="rt-print" type="button">
            <img alt="" loading="lazy">
            <span class="rt-print-front">
              <span class="rt-leaf"></span>
              <span class="rt-flip-label">${icon('flip')}${t('翻看背面','Turn over','裏返す')}</span>
            </span>
            <span class="rt-print-back" hidden>
              <span class="rt-caption" aria-live="polite"></span>
              <span class="rt-echo"></span>
              <span class="rt-flip-label">${icon('flip')}${t('回到画面','Back to still','表に戻す')}</span>
            </span>
          </button>
          <div class="rt-cue">
            <span>${t('《共犯》','Accomplices','「共犯」')} <span class="rt-cue-time"></span></span>
            <button class="rt-jump" type="button">${icon('play')}${t('从这句看起','Watch from this line','この台詞から見る')}</button>
          </div>
        </div>
        <div class="rt-ledger">
          <div class="rt-ribbon"><span class="rt-pact-label"></span><span class="rt-seal" aria-hidden="true"></span></div>
          <h3></h3>
          <p class="rt-terms"></p>
          <div class="rt-fragments" role="group" aria-label="${t('选择记忆','Choose a memory','記憶を選ぶ')}">
            ${memories.slice(0,3).map(m=>`<button type="button">${icon(m.sign)}<span>${m.name}</span><span class="rt-mark">${icon('check')}</span></button>`).join('')}
          </div>
          <button class="rt-sign rt-solid" type="button"></button>
          <div class="rt-bottom" aria-live="polite">
            <span class="rt-lock">${icon('lock')}<span></span></span>
            <button class="rt-ending rt-solid" type="button">${icon('key')}<span></span></button>
          </div>
        </div>
      </div>`;
    const el=selector=>area.querySelector(selector);
    const switches=Array.from(area.querySelectorAll('.rt-fragments button'));
    const card=el('.rt-print'), sign=el('.rt-sign'), ending=el('.rt-ending');

    function render(){
      const m=memories[active];
      const index=pad(active+1);
      const time=pad(Math.floor(m.start/60))+':'+pad(Math.floor(m.start%60));
      el('.rt-print img').src=m.frame?ctx.frame(m.frame):'../assets/mad/cc.jpg';
      el('.rt-leaf').textContent=index+'　/　'+m.name;
      el('.rt-print-front').hidden=back;
      el('.rt-print-back').hidden=!back;
      el('.rt-caption').textContent=t('「'+m.line+'」','“'+m.line+'”','「'+m.line+'」');
      el('.rt-echo').textContent=m.note;
      card.classList.toggle('rt-turned',back);
      card.setAttribute('aria-pressed',String(back));
      el('.rt-cue-time').textContent='· '+time;
      el('.rt-pact-label').textContent=signed()?t('契约已签署','Pact sealed','契約済み'):t('尚未签署','Unsigned','未署名');
      el('.rt-seal').innerHTML=icon(signed()?memories[state.pact].sign:'key');
      const sealName=memories[signed()?state.pact:active].name;
      el('.rt-ledger h3').textContent=signed()
        ? t('「'+sealName+'」之印','Seal of '+sealName,'「'+sealName+'」の印')
        : t('选一个记号，代替名字。','A mark in place of a name.','名前の代わりに、印を。');
      el('.rt-terms').textContent=signed()
        ? unlocked()
          ? t('三段记忆已经拼好。第四张卡，藏在影片的最后几秒。','All three memories are here. The fourth card is hidden in the final seconds of the film.','三つの記憶が揃った。四枚目は映像の最後の数秒に隠れている。')
          : t('选一张，再翻到背面。找齐三段记忆，解开最后的结局。','Choose a card and turn it over. Collect all three memories to uncover the ending.','一枚選び、裏返そう。三つの記憶を集めると結末が開く。')
        : t('如果今夜只能替她保管一段记忆，你会留下哪一段？','If you could keep one memory for her tonight, which would you choose?','今夜、彼女の記憶をひとつだけ預かるなら、どれにする？');
      switches.forEach((button,i)=>{
        button.setAttribute('aria-pressed',String(i===active));
        button.querySelector('.rt-mark').hidden=!found.has(i);
        const complete=t('，已收集',', collected','、収集済み');
        button.setAttribute('aria-label',memories[i].name+(found.has(i)?complete:''));
      });
      sign.hidden=signed();
      sign.textContent=t('以「'+sealName+'」签约','Sign with '+sealName,'「'+sealName+'」で契約する');
      el('.rt-lock').hidden=unlocked();
      el('.rt-lock span').textContent=t('隐藏结局','Secret ending','隠しエンド')+'　'+found.size+' / 3';
      ending.hidden=!unlocked();
      ending.setAttribute('aria-pressed',String(active===3));
      el('.rt-ending span').textContent=active!==3
        ? t('翻到蓝天','Reveal the blue sky','青空を開く')
        : t('重看蓝天结尾','Watch the ending','結末を見る');
    }
    function remember() {
      if(signed()&&back&&active<3) found.add(active);
      state.memory=active;
      state.fragments=Array.from(found);
      ctx.save();
      render();
    }
    switches.forEach((button,i)=>{
      button.onclick=()=>{
        active=i;
        back=false;
        remember();
      };
    });
    card.onclick=()=>{
      back=!back;
      remember();
    };
    sign.onclick=()=>{
      if(signed())return;
      state.pact=active;
      back=true;
      remember();
      card.focus({preventScroll:true});
      ctx.earn();
    };
    ending.onclick=()=>{
      if(!unlocked())return;
      if(active===3) {
        ctx.openFilm('cc',memories[3].start);
      } else {
        active=3;
        back=false;
        remember();
        card.focus({preventScroll:true});
      }
    };
    el('.rt-jump').onclick=()=>ctx.openFilm('cc',memories[active].start);
    render();
  };
})();
