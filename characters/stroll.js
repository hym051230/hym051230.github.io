/* A three-stop walk with Nazuna. Only the current walk and completed routes are saved.
   All scenes are original vignettes for this site. The frames are from the existing gallery. */
(() => {
  'use strict';
  const stops = {
    street: {
      name: ['街道','Street','街角'], frame:3, x:17, y:63, tint:'#ffd599',
      first:['末班车刚开走。斑马线上空无一人，荠往后退了两步，鞋尖抵住第一道白线。',
        'The last bus is gone. Nazuna steps back until her toes touch the first stripe of the empty crossing.',
        '最終バスが行った。誰もいない横断歩道で、ナズナは二歩下がって最初の白線につま先を合わせた。'],
      options:['pace','beep']
    },
    roof: {
      name:['天台','Rooftop','屋上'], frame:1, x:50, y:25, tint:'#cfc4ff',
      first:['荠靠着水塔，朝远处眯起眼。城里有一盏灯，比别的星星闪得慢一点。',
        'Nazuna squints past the water tower. One light in the city blinks a little slower than the other stars.',
        '給水塔にもたれ、ナズナが目を細めた。街の明かりがひとつ、ほかの星より少しゆっくり瞬いている。'],
      options:['star','wind']
    },
    shop: {
      name:['便利店','Corner shop','コンビニ'], frame:4, x:83, y:63, tint:'#94e5ff',
      first:['门铃响过，荠还站在冷柜前。最后一根双棒冰棍，旁边贴着一张手画的特价签。',
        'The door chimes. Nazuna is still at the freezer, studying the last twin ice pop and its hand-drawn sale sign.',
        '入店音が鳴り止んでもナズナは冷凍ケースの前にいた。最後のダブルソーダの横に手描きの値札がある。'],
      options:['ice','map']
    }
  };

  // Each object has two distinct echoes, one for each possible next stop.
  const keepsakes = {
    pace: {
      place:'street', frame:3,
      choose:['并肩数白线','Count the stripes together','並んで白線を数える'],
      item:['十一步','Eleven steps','十一歩'],
      roof:['刚数了十一步，天台就走到了头。荠转过身，试着一步不差地沿原路走回去。','Eleven steps take you across the roof. Nazuna turns to see if she can get back in exactly as many.','十一歩で屋上を横切った。ナズナは振り向いて、同じ歩数で戻れるか試し始めた。'],
      shop:['荠说从门口走到冷柜也是十一步。为了凑够最后一步，她故意在冰柜前挪了挪脚。','Nazuna bets it’s eleven steps to the freezer too. She shuffles a little to squeeze in that last step.','入口から冷凍ケースまでも十一歩だとナズナは言う。最後の一歩だけ、こっそり足をずらした。'],
      title:['多走的一步','One extra step','余分な一歩'],
      end:['第十一步落在对面的人行道上。第十二步，荠已经掉过头，踩着你的影子往回走了。','Step eleven lands on the far side. On step twelve Nazuna turns around and walks back along your shadow.','十一歩目で向こうの歩道に着いた。十二歩目には、ナズナはもう引き返して君の影を踏んでいた。']
    },
    beep: {
      place:'street', frame:6,
      choose:['学信号灯响两声','Echo the crossing signal','信号の音を二回まねる'],
      item:['两声短音','Two beeps','二つの短い音'],
      roof:['楼下的信号灯听不见了。荠用指节在栏杆上敲了两下，等你敲回去。','The crossing is out of earshot. Nazuna taps twice on the rail and waits for your answer.','ここまで信号の音は届かない。ナズナが手すりを二回叩き、返事を待っている。'],
      shop:['进门的铃声比刚才多响了一拍。荠比了个噤声的手势，又走出去听了一遍。','The shop chime has an extra beat. Nazuna puts a finger to her lips and steps outside to hear it again.','入店音はさっきより一拍多い。ナズナは口に指を当て、もう一度聞きに外に出た。'],
      title:['绿灯暗号','A green-light code','青信号の合図'],
      end:['绿灯亮了两次，两个人都没动。第三次，手腕上传来两声短音。街对面，荠笑得直不起腰。','Two green lights come and go. At the third, two beeps reach your wrist. Across the road, Nazuna is doubled over laughing.','青信号を二度見送った。三度目に手首から短い音が二つ。向こう側でナズナが腹を抱えて笑っていた。']
    },
    star: {
      place:'roof', frame:5,
      choose:['给那盏灯取名','Name the distant light','遠くの灯に名前をつける'],
      item:['一颗假星星','A borrowed star','偽物の星'],
      street:['站在路口才发现，那颗刚刚取好名字的星星，原来是洗衣店坏了一半的招牌。','From the street you can finally tell. The star you just named is a laundromat sign with half its letters burnt out.','交差点でようやく分かった。名前をつけた星の正体は、半分消えたコインランドリーの看板だ。'],
      shop:['那颗星掉进便利店的玻璃门里。门一开，它就从荠的左肩滑到了右肩。','The star lands in the glass door of the shop. As it slides open, the light travels across Nazuna’s shoulders.','あの星がコンビニのガラス戸に落ちた。扉が開くと、ナズナの左肩から右肩へ滑っていく。'],
      title:['屋檐外一厘米','Past the eaves','屋根の一センチ先'],
      end:['荠伸出手，用指尖挡住刚起好名字的星星。再移开手，整座城已经缩到了鞋尖下面。','Nazuna hides the newly named star behind one fingertip. By the time she moves it, the whole city is below your shoes.','名づけたばかりの星をナズナの指先が隠す。指をどけた時には、街はもう靴先の下にあった。']
    },
    wind: {
      place:'roof', frame:1,
      choose:['用对讲机传一阵风','Send the wind over the radio','風の音を無線で送る'],
      item:['一阵风','Rooftop wind','屋上の風'],
      street:['在巷口举起手腕，耳边又起了那阵风。荠站在几米开外，对着麦克风吹气。','The wind picks up again at the alley. A few paces away, Nazuna is blowing into the mic.','路地の入口であの風がまた耳に届いた。少し先でナズナがマイクに息を吹きかけている。'],
      shop:['冷柜的嗡声从对讲机里漏出来。荠说，这家店把天台的风冻在了里面。','The freezer hums over the radio. Nazuna says this is where they keep the rooftop wind on ice.','無線から冷凍ケースの低い音が漏れる。この店は屋上の風を凍らせている、とナズナは言う。'],
      title:['静音的三秒','Three quiet seconds','無音の三秒'],
      end:['天台的风停了三秒。对讲机那头传来的只有一声很轻的笑，近得像是靠在你肩上。','The wind drops for three seconds. All that comes through the radio is a laugh, soft and close to your shoulder.','三秒だけ屋上の風が止んだ。無線から届いたのは、肩に寄り添うほど近くて小さな笑い声だけ。']
    },
    ice: {
      place:'shop', frame:4,
      choose:['把冰棍掰成两半','Split the ice pop','アイスを半分に割る'],
      item:['半根冰棍','Half an ice pop','半分のアイス'],
      street:['汽水味的冰棍化得太快，滴在白线上。荠蹲下来，给那颗小小的蓝点画了一个圈。','Blue soda ice drips onto a white stripe. Nazuna crouches down to draw a circle around the tiny dot.','ソーダのアイスが白線にぽたりと落ちた。ナズナはしゃがんで、小さな青い点を丸で囲んだ。'],
      roof:['荠把两根冰棍棒搭成小小的取景框。透过它，楼下的自动售货机刚好装下整个月亮。','Nazuna frames the view with two ice-pop sticks. The vending machine below holds the entire moon.','二本のアイスの棒でナズナが作った小さな額縁。下の自販機に、ちょうど月が丸ごと収まった。'],
      title:['再来一根','One more on the house','もう一本'],
      end:['两根木棒拼在一起，才读得出背面的中奖字样。荠把其中一根塞给你。下次得两个人一起来换。','Only side by side do the sticks spell out the prize. Nazuna hands you one. It’ll take both of you to claim it next time.','二本の棒を合わせて初めて当たりの文字が読めた。ナズナは一本を君に渡した。交換するには二人で来るしかない。']
    },
    map: {
      place:'shop', frame:2,
      choose:['在小票背面画地图','Sketch a map on the receipt','レシートに地図を描く'],
      item:['小票地图','Receipt map','レシートの地図'],
      street:['小票上画了三条岔路，眼前却只有两条。荠用笔补了一扇门，指向旁边亮着灯的楼梯。','Three forks on the receipt, only two in sight. Nazuna draws in a door and points to a lit stairwell.','地図には道が三本、目の前には二本。ナズナは扉を描き足して、明かりのついた階段を指さした。'],
      roof:['风把小票吹得翻了面。荠就着背后透过来的灯光，给地图添了几扇亮着的窗。','The receipt flips in the wind. Holding it up to the light, Nazuna adds a few glowing windows to the map.','風でレシートが裏返った。ナズナはそれを光にかざし、地図に明るい窓を描き足した。'],
      title:['地图背面见','On the other side','地図の裏側'],
      end:['荠把最后一条路画出了纸边。再翻过去，它接上了第一条路。出发的路灯下，有人朝你挥手。','Nazuna draws the last road off the edge of the receipt. On the other side it meets the first road. Someone waves beneath the lamp where you started.','ナズナの線が紙の端をはみ出した。裏返すと最初の道に続いている。出発した街灯の下で、誰かが手を振った。']
    },
    dawn: {
      frame:5,
      title:['追上第一班车','The first train','始発と競走'],
      end:['第一班电车从桥下经过。荠在半空中放慢了速度，一扇一扇数亮起来的窗。数到最后一扇，太阳出来了。','The first train runs under the bridge. Nazuna slows down in midair to count its lit windows. With the very last one, the sun comes up.','橋の下を始発が通る。ナズナは空中で速度を落とし、明かりのついた窓を一つずつ数えた。最後の窓で、日が昇った。']
    }
  };

  const places = Object.keys(stops);
  const tags = Object.keys(keepsakes);
  const choices = tags.filter(k => keepsakes[k].place);
  const placeOf = k => keepsakes[k].place;
  const last = a => a[a.length - 1];
  const validRoute = route => {
    if (!Array.isArray(route) || route.length > 3 || !route.every(k => choices.includes(k))) return false;
    return new Set(route.map(placeOf)).size === route.length;
  };
  const terminals = book => new Set(choices.filter(k => book[k]).map(placeOf));
  function resume(raw = {}) {
    const trip = validRoute(raw?.trip) ? raw.trip.slice() : [];
    const at = places.includes(raw?.at) && !trip.map(placeOf).includes(raw.at) ? raw.at : '';
    const book = {};
    for (const k of tags) {
      const route = raw?.book?.[k];
      if (validRoute(route) && route.length === 3 && (k === 'dawn' || k === last(route))) book[k] = route.slice();
    }
    if (trip.length === 3) book[last(trip)] = trip.slice();
    if (terminals(book).size < 3) delete book.dawn;
    return {trip, at, book, dawn:!!(book.dawn && trip.length === 3 && raw?.dawn)};
  }

  // The upper skyline and the street below share a single set of coordinates.
  const marks = {start:[280,304],dawn:[92,58]};
  for (const k of places) marks[k] = [5.6*stops[k].x,3.4*stops[k].y];
  function city() {
    let seed = 17;
    const n = k => (seed = seed * 16807 % 2147483647) % k;
    const rep = (length,fn) => Array.from({length},(_,i) => fn(i)).join('');
    const stars = rep(84,()=>`<circle cx="${n(560)}" cy="${n(140)}" r="${.35+n(9)/10}" opacity="${.32+n(68)/100}"/>`);
    const blocks = rep(24,i => {
      const x = i * 25 - 10, y = 86+n(82);
      return `<path d="M${x} 233V${y}h${20+n(15)}V233Z" fill="${['#514677','#494374','#423768'][n(3)]}"/>`;
    });
    const windows = rep(140,()=>`<path d="M${n(112)*5} ${164+n(6)*8}h4" stroke="${['#9d91dd','#ffbcd6','#8eaaff','#ffdfa8'][n(4)]}"/>`);
    return `<defs>
      <linearGradient id="sw-sky" x2="0" y2="1">
        <stop stop-color="#14183f"/><stop offset=".37" stop-color="#554284"/>
        <stop offset=".71" stop-color="var(--sw-light)"/><stop offset="1" stop-color="#292945"/>
      </linearGradient>
      <linearGradient id="sw-neon"><stop stop-color="#ffc28e"/><stop offset=".5" stop-color="var(--tone)"/><stop offset="1" stop-color="#ade3fe"/></linearGradient>
      <path id="sw-twinkle" d="M0 -6 1 -1 6 0 1 1 0 6 -1 1 -6 0 -1 -1Z"/>
      <g id="sw-pylon" stroke="#19172d" fill="none" stroke-width="3">
        <path d="M0 0V150M-18 10h36m-32 13h28m-23 12H9M-10 5V0m20 5V0"/>
      </g>
    </defs>
    <rect width="560" height="340" fill="url(#sw-sky)"/>
    <g fill="#f7e3ff">${stars}<use href="#sw-twinkle" x="151" y="28"/><use href="#sw-twinkle" x="477" y="88"/><use href="#sw-twinkle" x="220" y="67"/></g>
    <g transform="translate(92 58)" fill="#fff0d6"><circle r="36" opacity=".05"/><circle r="25" opacity=".12"/>
       <path d="M7 -19A20 20 0 1 0 20 6 17 17 0 0 1 7 -19Z"/></g>
    ${blocks}<g stroke-width="3" opacity=".65">${windows}</g>
    <g fill="#262449" stroke="#282345" stroke-width="2"><path d="M0 245V178h54v-12h43v26h64v53Z"/>
      <path d="M211 236V111H349V236Z"/><path d="M211 110V86m0 9h138m0-10v25M226 95v15m17 0V95m76 0v15m16 0V95"/>
      <rect x="321" y="61" width="21" height="29" rx="5"/><path d="M324 87v15m14 0V87"/>
      <path d="M380 245V149h42v-18h47v22h40v8h51v84Z"/></g>
    <g fill="#141938"><path d="M205 109h150v6H205ZM202 145h152v91H202Z"/><path d="M0 231H560V340H0Z"/></g>
    <g fill="#817ca9">${rep(5,i=>`<path d="M${220+i*26} 123h14v14h-14z" fill="${['#faacc8','#817ca9','#171933','#7d86bd','#ffd29c'][i]}"/>`)}
      <path d="M218 154H338V221H218ZM127 183h39v43H127Z" opacity=".22"/></g>
    <g fill="none" stroke="#1a1734" stroke-width="2">
      <use href="#sw-pylon" x="27" y="109"/><use href="#sw-pylon" x="535" y="95"/>
      <path d="M-15 97Q108 166 206 130M-15 104Q105 181 207 140M348 124Q451 161 577 82M348 136Q458 186 577 100"/></g>
    <path d="M32 251H182L104 329H-5Z" fill="#827ba4" opacity=".18"/>
    <path d="M62 249l-9 10m43-10-10 10m44-10-10 10m44-10-10 10" stroke="#9d9ccc" stroke-width="17"/>
    <path d="M25 293h165M346 293h188" stroke="#867497" stroke-width="2" stroke-dasharray="16 20"/>
    <path d="M392 196H537V266H392Z" fill="#515983"/><path d="M399 210H528V260H399Z" fill="#aecef8"/>
    <path d="M404 217H522M404 244H522" stroke="#e5e9ff" stroke-width="9"/><path d="M426 204v62m27 0v-62m24 0v62m23 0v-62" stroke="#474379" stroke-width="5"/>
    <path d="M384 184h161v23H384Z" fill="#ebddfb"/><path d="M384 190h161" stroke="#80acdf" stroke-width="7"/>
    <path d="M384 201h161" stroke="#bd72ae" stroke-width="5"/>
    <path d="M0 321H560" stroke="#303057" stroke-width="6"/>
    <path d="M0 327H560M29 320v20m56 0v-20m56 0v20m56 0v-20m56 0v20m56 0v-20m56 0v20m56 0v-20m56 0v20m56 0v-20" stroke="#0b0f28" stroke-width="5"/>
    <circle cx="280" cy="304" r="6" fill="#fff5d4" stroke="#262143" stroke-width="3"/>`;
  }
  const skyline = city();
  function segment(a,b) {
    const [x,y] = marks[a], [u,v] = marks[b];
    const mid = (y + v) / 2;
    const bend = b==='dawn' ? 6 : a==='start' ? 310 : a!=='roof' && b!=='roof' ? 347 : mid - 96;
    return `M${x} ${y} Q${(x+u)/2} ${bend} ${u} ${v}`;
  }
  function trailGraphic(visited,at,dawn) {
    const chain = ['start', ...visited];
    if (at) chain.push(at);
    if (dawn) chain.push('dawn');
    const path = chain.slice(1).map((to,i)=>segment(chain[i],to)).join(' ');
    const next = places.filter(k=>!chain.includes(k)).map(k=>segment(last(chain),k)).join(' ');
    return `<svg viewBox="0 0 560 340" class="sw-city" aria-hidden="true">${skyline}
      <g fill="none" stroke-linecap="round">
        <path stroke="#fff6" stroke-width="2" stroke-dasharray="4 8" d="${next}"/>
        <path stroke="#18142e" stroke-opacity=".85" stroke-width="8" d="${path}"/>
        <path stroke="url(#sw-neon)" stroke-width="4.5" d="${path}"/>
        <path class="sw-track" stroke="#fff" stroke-width="2" stroke-dasharray="2 14" d="${path}"/>
      </g></svg>`;
  }

  const icon = kind => {
    const d = {
      star:'M12 2 15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9Z',
      expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
      undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
      restart:'M4 9a9 9 0 1 1 0 7M4 3v6h6',
      lock:'M5 11h14v10H5ZM8 11V8a4 4 0 0 1 8 0v3m-4 4v2',
      tick:'M4 12l5 5 11-11',
      moon:'M17 4v6m-3-3h6m-10-4a9.5 9.5 0 1 0 11 12A9 9 0 0 1 10 3Z'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d[kind]}"/></svg>`;
  };
  window.journeys.nazuna = ({area,t,state,save,frame,photo,signal,collect,isCollected}) => {
    const tr = words => t(...words);
    const walk = resume(state.stroll);
    const {book} = walk;
    let viewing = '';
    const clock = ['00:37','01:28','02:53','04:38'];
    const bookmark = n => isCollected(n)
      ? t('已收藏','Saved','保存済み')
      : t('收藏剧照','Save still','場面を保存');
    const pick = (cmd,text,extra='') => `<button type="button" data-sw="${cmd}" ${extra}>${text}</button>`;

    function draw() {
      const {trip,at,dawn} = walk;
      const route = viewing ? book[viewing] : trip;
      const current = viewing ? '' : at;
      const extra = viewing ? viewing === 'dawn' : dawn;
      const visited = route.map(placeOf);
      const endKey = extra ? 'dawn' : route.length === 3 ? last(route) : '';
      const destination = stops[current], ending = keepsakes[endKey];
      const prev = keepsakes[last(route)];
      const arrived = terminals(book).size;
      const count = Object.keys(book).length;
      const image = ending?.frame || destination?.frame || prev?.frame || 2;
      const unit = t('终点','Last stop','終点');
      const header = viewing ? t('回看散步','Past walk','散歩の記録') : extra ? t('隐藏尾声','Secret epilogue','隠しエピローグ') :
        ending ? t('散步回忆','Memory','思い出') : current ? t('停下脚步','At this stop','寄り道') : t('选一处路标','Pick a stop','行き先を選ぶ');
      const title = ending ? tr(ending.title) : current ? tr(destination.name) :
        route.length ? (route.length === 2 ? t('最后一站','One last stop','最後の一か所') : t('下一站去哪？','Where next?','次はどこへ？')) :
          t('今晚从哪儿走？','Where do we start?','今夜はどこから？');
      const copy = ending ? tr(ending.end) : current ? tr(prev?.[current] || destination.first) :
        prev ? t(`带着「${tr(prev.item)}」继续走。${route.length===2?'最后一个选择会留下一张回忆。':'下一站会有什么变化？'}`,
          `Take “${tr(prev.item)}” with you. ${route.length===2?'Your last choice leaves a memory.':'What will change at the next stop?'}`,
          `「${tr(prev.item)}」を持って歩こう。${route.length===2?'最後の選択で思い出が一つ残る。':'次の場所で何が変わるかな。'}`)
          : t('和荠约好，天亮前走完三个地方。每到一站，选一样东西带走。换个顺序，沿途就会遇见不同的事。',
            'You and Nazuna have three stops before dawn. Take something from each one. Change the order and you’ll find a different night.',
            '夜明けまでに、ナズナと三か所を巡ろう。立ち寄るたびに一つ持ち帰る。順番を変えると、出会う出来事も変わる。');
      const label = key => tr(stops[key].name);
      const pins = places.map(k=>{
        const place = stops[k], index = visited.indexOf(k);
        const passed = index >= 0;
        const style = `style="left:${place.x}%;top:${place.y}%;--sw-pin:${place.tint}"`;
        const content = `<i>${passed ? index+1 : current===k ? icon('moon') : '+'}</i><b>${label(k)}</b>`;
        return passed || current===k
          ? `<span class="sw-pin ${passed?'sw-past':'sw-here'}" ${style}>${content}</span>`
          : pick('go:'+k,content,`class="sw-pin" aria-label="${t('前往 ','Go to ','行き先 ')+label(k)}" ${style}`);
      }).join('');
      const strip = [0,1,2].map(i=>{
        const key = route[i], place = key ? placeOf(key) : i===route.length ? current : '';
        return `<li class="${key?'sw-found':place?'sw-at':''}"><small>${clock[i]}${i===2 ? ' · '+unit : ''}</small>
          <b>${place ? label(place) : '···'}</b>
          <span>${key ? tr(keepsakes[key].item) : place ? t('停留中','Here now','滞在中') : t('待定','Open','未定')}</span></li>`;
      }).join('');
      const options = viewing
        ? pick('close',t('回到当前散步','Resume your walk','散歩に戻る'))+
          pick('fork',t('从这条路线的末站重选','Revisit this last stop','この終点から選び直す'))
        : ending
          ? (arrived===3 && !extra ? pick('dawn',icon('moon')+t('去追第一班车','Catch the first train','始発を追う')) : '')+
            pick('again',icon('restart')+t('再散步一次','Walk again','もう一度歩く'))
          : current
            ? destination.options.map(k=>pick('do:'+k,tr(keepsakes[k].choose)+(book[k] && route.length===2 ? icon('tick') : ''))).join('')
            : places.filter(k=>!visited.includes(k)).map(k=>pick('go:'+k,label(k))).join('');
      const undo = viewing || (!trip.length && !at) ? '' : pick('undo',icon('undo')+t('退一步','Undo','一つ戻る'));
      const reset = !viewing && !ending && trip.length ? pick('again',icon('restart')+t('重新走','Restart','最初から')) : '';
      const cards = tags.map(k=>{
        const memory = keepsakes[k], seen = book[k];
        const hint = k==='dawn' ?
          t(`让三个地点各当一次终点 · ${arrived}/3`,`Finish at each stop · ${arrived}/3`,`各地点を終点にする · ${arrived}/3`)
          : label(memory.place)+' · '+tr(memory.choose);
        return seen ? pick('read:'+k,`<img src="${frame(memory.frame)}" loading="lazy" alt=""><span>${tr(memory.title)}</span>`,
          `class="sw-memory" aria-pressed="${viewing===k}"`)
          : `<div class="sw-memory sw-sealed">${icon('lock')}<span>${hint}</span></div>`;
      }).join('');
      area.innerHTML = `<div class="sw-night${extra?' sw-dawn':''}">
        <div class="sw-map">
          <div class="sw-scape">
            ${trailGraphic(visited,current,extra)}${pins}
            <time>${extra?'04:59':clock[route.length]}</time>
          </div>
          <ol aria-label="${t('路线记录','Route log','ルート記録')}">${strip}</ol>
          <div class="sw-foot"><small>${t('原创支线 · 七草荠','Fan story · Nazuna','創作エピソード · 七草ナズナ')}</small>${undo}${reset}</div>
        </div>
        <section class="sw-scene">
          <div class="sw-shot">
            ${pick('photo:'+image,`<img src="${frame(image)}" alt="">${icon('expand')}`,`aria-label="${t('放大剧照','Enlarge still','場面を拡大')}"`)}
            ${pick('save:'+image,icon('star')+`<span data-scene-label>${bookmark(image)}</span>`,`data-scene="${image}" aria-pressed="${isCollected(image)}"`)}
          </div>
          <div class="sw-text" aria-live="polite" aria-atomic="true">
            <small>${header}${current && prev ? ' · '+tr(prev.item) : ''}</small>
            <h3 tabindex="-1">${title}</h3><p>${copy}</p>
          </div>
          <div class="sw-choices">${options}</div>
        </section>
        <section class="sw-book">
          <h3>${t('散步手记','Walk journal','散歩手帳')} <small>${count} / 7</small></h3>
          <div class="sw-souvenirs">${cards}</div>
        </section>
      </div>`;
    }
    area.addEventListener('click',e=>{
      const button = e.target.closest('[data-sw]');
      if (!button || !area.contains(button)) return;
      const [action,k] = button.dataset.sw.split(':');
      if (action==='photo') return photo(Number(k));
      if (action==='save') {
        collect(Number(k));
        button.setAttribute('aria-pressed',String(isCollected(Number(k))));
        button.querySelector('span').textContent = bookmark(Number(k));
        return;
      }
      let changed = true;
      const {trip} = walk;
      if (action==='read' && tags.includes(k) && book[k]) {
        viewing = k;
        changed = false;
      } else if (action==='close') {
        viewing = '';
        changed = false;
      } else if (action==='fork' && viewing) {
        walk.trip = book[viewing].slice(0,2);
        walk.at = placeOf(book[viewing][2]);
        walk.dawn = false;
        viewing = '';
      } else if (viewing) return;
      else if (action==='go' && places.includes(k) && !trip.map(placeOf).includes(k)) {
        walk.at = k;
      } else if (action==='do' && stops[walk.at]?.options.includes(k)) {
        trip.push(k);
        walk.at = '';
        if (trip.length===3) book[k] = trip.slice();
      } else if (action==='dawn' && trip.length===3 && terminals(book).size===3) {
        walk.dawn = true;
        book.dawn = trip.slice();
      } else if (action==='undo') {
        if (walk.dawn) walk.dawn = false;
        else if (walk.at) walk.at = '';
        else if (trip.length) walk.at = placeOf(trip.pop());
      } else if (action==='again') {
        walk.trip = [];
        walk.at = '';
        walk.dawn = false;
      } else return;
      if (changed) {state.stroll = walk; save();}
      draw();
      const scene = area.querySelector('.sw-scene');
      scene.querySelector('h3').focus({preventScroll:true});
      const box = scene.getBoundingClientRect();
      if (box.top < -12 || box.bottom > window.innerHeight) scene.scrollIntoView({block:'nearest'});
    },{signal});
    draw();
  };
})();
