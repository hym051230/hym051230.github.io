// Still Awake? · Single catalog for the home, character rooms and screening room.
// Put <id>.mp4 and <id>.jpg in assets/mad/. For each chapter, add
// assets/cuts/<id><index>.jpg (zero-based). Text order is zh / en / ja.
// "page" preserves legacy share URLs. New films default to /mad/index.html#<id>.
(() => {
  'use strict';
  const films = {
    nazuna: {
      owner: "nazuna",
      series: "CALL OF THE NIGHT",
      kind: "portrait",
      time: "01:07",
      bilingual: true,
      version: "bilingual",
      page: "nazuna.html",
      title: ["夜里见·七草荠","See You After Dark","また、夜に。"],
      subject: ["彻夜之歌","Nazuna Nanakusa","七草ナズナ"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《彻夜之歌》第一、二季，共 7 集","Call of the Night · 7 episodes across seasons 1 and 2","『よふかしのうた』第1期・第2期から計7話"],
      edition: ["中日双语版","Chinese and Japanese subtitles","日中字幕版"],
      craft: ["售货机前，初见和重逢用了同一组切点。提示音再次响起，这回换成荠转过头来。","The two encounters at the vending machine share the same cuts. When the chime rings again, it’s Nazuna who turns around.","自販機の前での出会いと再会を、同じタイミングでつないだ。もう一度電子音が鳴ると、今度はナズナが振り向く。"],
      note: ["从路灯的暖黄走到片尾的星空，中间用一个仰头的动作换了夜色。","The light shifts from amber streetlamps to stars as Nazuna tips her head back.","街灯の琥珀色から星空へ。ナズナが顔を上げる動きで夜の色が変わる。"],
      points: [
        [17.083,"路灯下挥手","Under the streetlight","街灯の下"],
        [41.167,"仰头看夜空","Looking into the night","夜空を見上げて"],
        [65.25,"夜色片尾","The sky at the end","夜の終幕"]
      ]
    },
    reply: {
      owner: "nazuna",
      series: "CALL OF THE NIGHT",
      kind: "story",
      time: "02:04",
      bilingual: true,
      page: "reply.html",
      title: ["收到请回答·七草荠","Please Respond","聞こえたら、応えて"],
      subject: ["彻夜之歌","Nazuna Nanakusa","七草ナズナ"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《彻夜之歌》第一、二季，共 12 集","Call of the Night · 12 episodes across seasons 1 and 2","『よふかしのうた』第1期・第2期から計12話"],
      edition: ["精修版","Refined cut","ブラッシュアップ版"],
      craft: ["在同一只手表上切换两季。第一季金色的路口，一眨眼就变成了第二季泛蓝的窗边。","A match cut on the same wristwatch jumps from a golden intersection in season one to a blue-lit window in season two.","同じ腕時計を重ねて、第1期の金色に染まる交差点から、第2期の青い光が差す窓辺へつないだ。"],
      note: ["精修版沿着对讲机的信号，从一个人的特写切到两个人飞过夜城的远景。","The final cut follows a radio signal from a close-up to a wide shot of two people above the city.","トランシーバーの信号を辿り、一人のアップから夜の街を飛ぶ二人のロングショットへ。"],
      points: [
        [13.125,"抬起手腕","Wrist radio","手首を上げて"],
        [86.083,"回应","The reply","返事"],
        [106.958,"飞过夜城","Over the rooftops","夜の街の上で"]
      ]
    },
    encore: {
      owner: "nazuna",
      series: "CALL OF THE NIGHT",
      kind: "story",
      time: "02:04",
      bilingual: true,
      page: "encore.html",
      title: ["一直都很可爱·七草荠","Always Adorable","いつも、かわいい。"],
      subject: ["彻夜之歌","Nazuna Nanakusa","七草ナズナ"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《彻夜之歌》第一、二季，共 8 集画面","Footage from 8 episodes of Call of the Night, seasons 1 and 2","『よふかしのうた』第1期・第2期の計8話から映像を使用"],
      edition: ["精修版","Refined cut","ブラッシュアップ版"],
      craft: ["开场的东京塔一闪而过。等两人站上展望台，鼓声停了，车窗外一晃而过的夜景终于能慢慢看了。","Tokyo Tower flashes past the train window. When the two reach the observation deck, the drums fall away and the view finally lingers.","電車の窓を一瞬で通り過ぎる東京タワー。二人が展望台に着くとドラムがやみ、今度はゆっくり夜景を眺められる。"],
      note: ["荠笑着开了个玩笑，光一时没答上来。等飞过屋顶，换他背着荠回家，那句回答才说出口。","Nazuna teases Ko and leaves him speechless. After their flight over the rooftops, he finally finds his answer as he carries her home.","ナズナにからかわれて、すぐには答えられなかったコウ。屋根の上を飛んだ帰り道、彼女を背負ってようやく返事をする。"],
      points: [
        [45.5,"她的玩笑","Her teasing smile","ナズナの冗談"],
        [75.75,"和你来东京","Tokyo with you","君と東京へ"],
        [115,"背她回家","Carrying her home","おぶって帰る夜"]
      ]
    },
    glide: {
      owner: "nazuna",
      series: "CALL OF THE NIGHT",
      kind: "montage",
      time: "00:23",
      page: "glide.html",
      title: ["流光快剪·七草荠","Glide","流光・七草ナズナ"],
      subject: ["彻夜之歌","Nazuna Nanakusa","七草ナズナ"],
      date: "2027-01-01",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《彻夜之歌》第一、二季，共 17 集画面","17 episodes of Call of the Night across seasons 1 and 2","『よふかしのうた』第1期・第2期の計17話"],
      edition: ["混剪 · 48 fps","Montage · 48 fps","ミックス · 48 fps"],
      craft: ["22.75 秒里剪了 61 个镜头。第 5 秒，镜头推向荠的方框眼镜，下一拍，光从圆镜片上闪过。","61 shots in 22.75 seconds. Five seconds in, the camera pushes toward Nazuna’s square frames. On the next beat, light glints off round lenses.","22.75秒に61カット。5秒を過ぎたところでナズナの四角い眼鏡に寄り、次の一拍で丸いレンズに光が走る。"],
      note: ["舞台上的眨眼、掠过满月的剪影、瞳孔里的一道红光。最后一拍，荠歪着头笑了。","A wink onstage, two silhouettes crossing the moon and a red glint in Nazuna’s eye. On the last beat, she tilts her head and smiles.","ステージでのウインク、満月を横切る二人の影、瞳に走る赤い光。最後の一拍で、ナズナが首をかしげて笑う。"],
      points: [
        [0.625,"舞台眨眼","Onstage wink","ウインク"],
        [7.875,"飞过满月","Across the moon","満月を横切って"],
        [17.25,"红瞳亮起","A flash of red","赤く光る瞳"]
      ]
    },
    summer: {
      owner: "kurisu",
      series: "STEINS;GATE",
      kind: "story",
      time: "01:31",
      bilingual: true,
      version: "loop-sfx",
      page: "index.html#summer",
      title: ["在你消失的夏天","The Summer You Disappeared","君が消えた夏"],
      subject: ["冈部 × 红莉栖","Okabe × Kurisu","岡部 × 紅莉栖"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《命运石之门》第 22 话、OVA、剧场版及第 23β 话对白","STEINS;GATE · episode 22, OVA, film and dialogue from episode 23β","『シュタインズ・ゲート』第22話、OVA、劇場版、第23話βの台詞"],
      edition: ["回环声效版 · 中日双语","Loop edit · new sound design and Chinese/Japanese subtitles","ループ音響版・日中字幕"],
      craft: ["跟着红莉栖的瞳孔移动，让两次接吻在她眼里重合。玻璃声倒放的余响引出这一幕。","A reversed glass sound ushers in a close-up of Kurisu. Tracking her iris brings two kisses together in the same reflection.","ガラスの音を逆再生し、その余韻で紅莉栖の目元へ。瞳の動きを追い、二度のキスを同じ位置に重ねた。"],
      note: ["回环声效版把闭眼留给片尾。接回开头，世界线的数字又落在睁开的眼睛里。","The loop closes on a smile. When the edit starts again, another world line appears in an open eye.","ループ音響版の最後は目を閉じる瞬間。冒頭に戻ると、開いた瞳に世界線の数字が浮かぶ。"],
      points: [
        [1.5,"瞳孔里的数字","A number in the iris","瞳の数字"],
        [82.833,"白光中的侧脸","In the white light","白い光の中で"],
        [89.58,"闭眼微笑","A smile with eyes closed","目を閉じて微笑む"]
      ]
    },
    ichigo: {
      owner: "ichigo",
      series: "BLEACH",
      kind: "action",
      time: "01:39",
      bilingual: true,
      page: "ichigo.html",
      title: ["chAngE","chAngE","chAngE"],
      subject: ["黑崎一护","Ichigo Kurosaki","黒崎一護"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","ModernGL"],
      sources: ["《死神》TV 版与《千年血战篇》，配乐取自 TV 第 270 话片头","BLEACH and Thousand-Year Blood War · music from the opening of episode 270","『BLEACH』と『千年血戦篇』。楽曲はTV第270話のオープニングより"],
      edition: ["中日双语版","Chinese and Japanese subtitles","日中字幕版"],
      craft: ["副歌前的换气声里，画面合成一道斜缝。第一拍落下，斜缝张开，露出一护手中的双刀。","On the breath before the chorus, the picture narrows to a diagonal slit. It opens on the first beat to reveal Ichigo holding both blades.","サビ前の息継ぎで画面を斜めの細い隙間まで絞る。サビの一拍目で一気に開き、二刀を構える一護を映した。"],
      note: ["月牙先出现在天上，随后落在刀锋上。隔着一分钟的两个弧线，接住了同一个动作。","First a crescent in the sky, then a glint on the blade. An arc ties two shots a minute apart together.","空の三日月から刀の光へ。一分離れた二つのカットを同じ弧で結ぶ。"],
      points: [
        [25.5,"月牙","Crescent","三日月"],
        [50.133,"火光中的眼神","Eyes in the firelight","炎の中の眼差し"],
        [92.567,"花瓣间挥刀","A blade among petals","花びらの中の一閃"]
      ]
    },
    cc: {
      owner: "cc",
      series: "CODE GEASS",
      kind: "story",
      time: "01:38",
      bilingual: true,
      page: "cc.html",
      title: ["共犯","Accomplices","共犯"],
      subject: ["C.C. × 鲁路修","C.C. × Lelouch","C.C. × ルルーシュ"],
      date: "2026-12-31",
      tools: ["FFmpeg","Python","OpenCV","PyAV"],
      sources: ["《反叛的鲁路修》、R2 与剧场版《复活的鲁路修》","Code Geass: Lelouch of the Rebellion, R2 and Lelouch of the Re;surrection","『コードギアス 反逆のルルーシュ』、R2、劇場版『復活のルルーシュ』"],
      edition: ["蓝天结尾版 · 中日双语","Blue-sky ending · Chinese and Japanese subtitles","青空エンディング版・日中字幕"],
      craft: ["最后一秒定格在 C.C. 仰望蓝天的侧脸。字幕先淡去，弦乐的余音陪她留到最后。","The last second holds on C.C. looking up at the blue sky. The subtitles fade first, leaving the sound of strings with her until the end.","最後の一秒は青空を見上げるC.C.の横顔で静止。先に字幕を消し、最後まで弦の余韻を残した。"],
      note: ["蓝天结尾版。风吹起长发，门前的重逢过后，最后一秒停在她抬头的侧脸。","The blue-sky cut opens on windswept hair. After the reunion, the edit lingers on her upturned face.","青空エンディング。風になびく髪、扉の前での再会、最後の一秒は空を見上げる横顔。"],
      points: [
        [6.5,"风中回眸","A glance in the wind","風の中で"],
        [74.167,"门前重逢","At the door","扉の前で"],
        [97.25,"仰望蓝天","Under blue skies","青空を見上げて"]
      ]
    }
  };
  const path = id => films[id].page || 'index.html#' + encodeURIComponent(id);
  const media = id => 'mad/' + id + '.mp4' + (films[id].version ? '?v=' + encodeURIComponent(films[id].version) : '');
  window.nightMAD = {films, path, media};
})();
