// A fan-written, standalone branching observation. All readings belong to this story.
(() => {
  'use strict';
  window.journeys.kurisu = ctx => {
    const {area, t, state, save, frame, signal, spoilerFree, collect, isCollected, photo} = ctx;
    // IDs form a binary tree. Their prefixes are exact rewind points, even after reload.
    const scene = (value, image, name, text, ...choices) => ({value, image, name, text, choices});
    const story = {
      r: scene('0.317041',1,t('明天的回信','A reply from tomorrow','明日からの返事'),
        t('实验室收到一封空邮件，日期是明天。附件只有一张屋顶的照片。照片里，红莉栖正举着一把蓝伞。窗外晴得连一片云也没有。','A blank email dated tomorrow lands in the lab inbox. It has one attachment. On the roof, Kurisu holds a blue umbrella under a cloudless sky.','ラボに明日の日付で空のメールが届く。添付は写真が一枚。雲一つない屋上で、紅莉栖が青い傘を掲げている。'),
        t('请红莉栖检查照片','Have Kurisu inspect the photo','紅莉栖と写真を調べる'),
        t('和冈部去找蓝伞','Look for the umbrella with Okabe','岡部と青い傘を探す')),
      r0: scene('0.417083',2,t('照片的背面','Behind the image','写真の裏側'),
        t('红莉栖把照片放大了八倍。伞面映着一块倒过来的钟，秒针有两道重影。她拿来一面小镜子，又指了指天台。','Kurisu magnifies the image eightfold. A clock reflected in the fabric runs backwards, its second hand doubled. She offers a pocket mirror, then points upstairs.','紅莉栖が写真を八倍に拡大した。傘に映る時計は鏡文字で、秒針が二重にぶれている。彼女は手鏡を取り出し、屋上を指さした。'),
        t('用镜子读钟','Read the clock in the mirror','鏡で時計を読む'),
        t('上天台寻找拍摄位置','Find the camera angle upstairs','屋上でカメラの位置を探す')),
      r1: scene('0.217028',4,t('伞架上的空位','The missing umbrella','空っぽの傘立て'),
        t('伞架上只有一根湿漉漉的蓝丝带。冈部的手机响了两声。语音里只有列车进站的广播，随后传来红莉栖数秒的声音。','A wet blue ribbon hangs from the empty stand. Okabe’s phone rings twice. A station announcement plays on his voicemail, followed by Kurisu counting seconds.','傘立てに濡れた青いリボンが一本。岡部の携帯が二度鳴る。留守電から列車の到着案内が流れ、続いて紅莉栖が秒を数える声がした。'),
        t('循着广播去车站','Follow the announcement to the station','放送を頼りに駅へ行く'),
        t('把语音带回实验室','Bring the recording back to the lab','録音をラボへ持ち帰る')),
      r00: scene('0.417231',2,t('相差一分钟','One minute apart','一分のずれ'),
        t('镜子里有两只时钟，相差整整一分钟。一只藏在玻璃背后，一只在红莉栖腕上。她把笔推了过来，等你圈出其中一只。','Two dials in the mirror are exactly a minute apart. One is behind glass, the other on Kurisu’s wrist. She hands you a pen to circle one.','鏡には一分ずれた時計が二つ。ガラス越しの時計と紅莉栖の腕時計だ。彼女が片方に丸をつけるようペンを渡した。'),
        t('圈出玻璃后的钟','Circle the dial behind glass','ガラスの奥の時計に丸をつける'),
        t('圈出她的腕表','Circle her watch','腕時計に丸をつける')),
      r01: scene('0.417562',3,t('两道影子','Two shadows','二つの影'),
        t('天台上，影子的长度和照片恰好吻合。红莉栖往旁边站了一步，地上却还有两道影子。你举起相机。','The rooftop shadows match the photograph. Kurisu steps aside. Two shadows remain on the ground. You raise the camera.','屋上の影の長さは写真とぴったり合う。紅莉栖が一歩横にずれたのに、地面にはまだ影が二つ。カメラを構えた。'),
        t('对焦在影子上','Focus on the shadows','影にピントを合わせる'),
        t('把相机交给她','Give her the camera','彼女にカメラを渡す')),
      r10: scene('0.216924',5,t('站台的尽头','The far platform','ホームの端'),
        t('末班列车还早，站台却空了。失物招领处有一把蓝伞，伞柄上贴着实验室的电话号码。冈部发现它还挂着两张票。','The last train is hours away, yet the platform is deserted. A blue umbrella in lost property bears the lab’s number. Okabe finds two tickets tied to its handle.','終電にはまだ早いのに、ホームは無人だ。忘れ物窓口の青い傘にはラボの番号が貼ってある。岡部が持ち手に結ばれた切符を二枚見つけた。'),
        t('把伞带回去','Take the umbrella home','傘を持ち帰る'),
        t('沿车票上的线路走','Follow the route on the tickets','切符の行き先をたどる')),
      r11: scene('0.218037',1,t('录音里的人','A second voice','録音の中の声'),
        t('红莉栖把左右声道分开。左边是她自己的声音，右边有人在纸上飞快地写着什么。每隔一分钟，笔尖就会停一下。','Kurisu separates the stereo channels. Her voice comes from the left. On the right, a pen scratches across paper, pausing once a minute.','紅莉栖が録音を左右に分けた。左は彼女自身の声。右は紙に何かを書きつける音。一分ごとにペン先が止まる。'),
        t('听她数到最后','Listen to the final count','最後までカウントを聞く'),
        t('在停笔时敲两下桌子','Tap twice in the silence','音が途絶えたら机を二度たたく')),
      r000: scene('0.417239',2,t('玻璃后的晴天','Sunshine behind glass','ガラス越しの晴天'),
        t('那是实验室墙上的钟。红莉栖拉起百叶窗，窗玻璃上映出明天的她。两个红莉栖隔着玻璃，同时在雾气里写下了日期。','The dial belongs to the lab. Kurisu lifts the blinds and finds her future self reflected in the glass. Both write the date in the mist at once.','ラボの壁掛け時計だった。ブラインドを上げると、窓には明日の紅莉栖が映る。二人は同時に曇ったガラスに日付を書いた。')),
      r001: scene('0.417265',1,t('迟到的秒针','A second hand runs late','遅れた秒針'),
        t('表冠被拔了出来。红莉栖按回去，手机又收到了同一张照片。这次照片里的她正笑着把手指放在嘴边，示意你保密。','The watch stem is out. Kurisu presses it in. The same photo arrives again, this time with her smiling, a finger to her lips.','時計のりゅうずが引き出されていた。押し戻すと、また同じ写真が届く。今度は笑った紅莉栖が口元に指を当てていた。')),
      r010: scene('0.417568',3,t('第十三张底片','The thirteenth negative','十三枚目のネガ'),
        t('快门合上的瞬间，另一道影子抬起手和你道别。冲洗出来的相片里只剩一把蓝伞。红莉栖把它夹进了实验笔记。','As the shutter closes, the other shadow waves goodbye. Only a blue umbrella appears in the print. Kurisu presses it between the pages of her notebook.','シャッターが切れると、もう一つの影が手を振った。現像した写真には青い傘だけが残る。紅莉栖は写真を実験ノートに挟んだ。')),
      r011: scene('0.417593',3,t('交换视线','Trading places','視線の交換'),
        t('红莉栖接过相机，发现取景框里的人变成了你。你不知道自己什么时候撑开了伞。她倒数三声，按下快门，留住了这个晴天。','Kurisu looks through the finder and sees you holding the umbrella. You can’t recall opening it. She counts down from three and keeps this sunny afternoon on film.','彼女がファインダーをのぞくと、そこには傘を差したあなたがいた。いつ開いたのか覚えていない。三つ数えて、彼女は晴れた午後を写真に収めた。')),
      r100: scene('0.216911',4,t('伞下的小雨','Rain under the umbrella','傘の下の小雨'),
        t('伞在实验室里撑开了。雨点只落在伞下，溅湿了冈部的白大褂。红莉栖一边拿毛巾，一边坚持要把水样留下来。','The umbrella opens inside the lab. Rain falls only beneath it, soaking Okabe’s coat. Kurisu brings a towel and insists on keeping a sample.','ラボで傘が開いた。雨は傘の下にだけ降り、岡部の白衣をぬらした。紅莉栖はタオルを取りに行きながら、水のサンプルを取ると言い張った。')),
      r101: scene('0.216930',6,t('没有站名的一站','The unnamed stop','名前のない駅'),
        t('车票指向地图边缘的一块空白。列车停下时，红莉栖已经等在那里，手里拿着两张返程票。她给来时的站取名叫昨天。','The tickets lead to a blank space on the map. Kurisu is waiting with two return tickets. She names the station you came from Yesterday.','切符が示すのは地図の端の空白だった。列車が止まると、紅莉栖が帰りの切符を二枚持って待っていた。彼女は出発駅に「昨日」と名をつけた。')),
      r110: scene('0.218021',1,t('第六十一秒','The sixty-first second','六十一秒目'),
        t('数到六十一，她突然笑了。录音里的笑声和耳机外的笑声重叠了。红莉栖摘下耳机，提议把这一秒留作两个人的假期。','At sixty-one, she laughs. The laughter inside and outside the headphones coincides. Kurisu takes them off and suggests keeping that second as a holiday for two.','六十一で、彼女は吹き出した。ヘッドホンの内と外で笑い声が重なる。彼女はヘッドホンを外し、その一秒を二人の休日にしようと言った。')),
      r111: scene('0.218042',5,t('回敲','A knock in reply','ノックの返事'),
        t('桌子底下也响了两声。一张折好的纸从抽屉里滑出来。纸上是红莉栖的笔迹，问你明天还愿不愿意再来做一次实验。','Two knocks come from beneath the desk. A folded note slips from the drawer. In her own handwriting, Kurisu asks if you’ll come back tomorrow for another experiment.','机の下から二度ノックが返る。引き出しから落ちた手紙には、明日も実験に付き合ってくれるかと、紅莉栖の字で書かれていた。')),
      x: scene('0.317040',3,t('拼回空邮件','Rebuilding the email','空メールの復元'),
        t('红莉栖将两份不同世界线的记录叠在一起。附件是一张刚刚拍好的蓝伞照片，收件人是昨天的实验室。想让它在昨天的 17:41 抵达，今天该几点按下发送键？','Kurisu overlays the two records. The blue umbrella photo is ready, addressed to the lab yesterday. To arrive at 17:41 yesterday, what time today must you press send?','二つの世界線の記録を重ねた。添付は青い傘の写真、宛先は昨日のラボ。昨日の17時41分に届けるため、今日の何時に送信すればいい？')),
      z: scene('0.317042',6,t('借来的明天','Tomorrow on loan','借りた明日'),
        t('按下发送键后，昨天的实验室亮起了收件灯。你终于在取景框的倒影里认出那个拍照的人。红莉栖收起蓝伞，把相机还给你。这一次，你们把定时器拨到了十秒。','Yesterday’s inbox lights up. In the reflection you finally recognize who took the photo. Kurisu folds her umbrella and hands the camera back to you. This time you set the timer for ten seconds.','昨日のラボに受信ランプが灯る。映り込みを見て、ようやく撮影者がわかった。紅莉栖は傘を閉じ、あなたにカメラを返す。今度は二人でタイマーを十秒に合わせた。'))
    };

    const rows = [['r'], ['r0','r1'], ['r00','r01','r10','r11'],
      ['r000','r001','r010','r011','r100','r101','r110','r111']];
    const leaves = [...rows[3], 'z'];
    const stored = state.observatory;
    const seen = new Set(['r']);
    for (const key of Array.isArray(stored?.seen) ? stored.seen : []) {
      if (typeof key === 'string' && /^r[01]{1,3}$/.test(key)) {
        for (let i=2; i<=key.length; i++) seen.add(key.slice(0,i));
      }
    }
    const has = side => rows[3].some(k=>k.startsWith(side) && seen.has(k));
    const ready = () => has('r0') && has('r1');
    if (ready() && stored.seen.includes('x')) {
      seen.add('x');
      if (stored.seen.includes('z')) seen.add('z');
    }
    let key = seen.has(stored?.current) ? stored.current : 'r';
    const check = t('已观测','Observed','観測済み');
    const start = t('从头开始','Start over','最初から');
    const back = t('回到上个选择','Previous choice','一つ前の選択');
    const hidden = t('待观测','Unseen','未観測');
    const clock = ['17:41','17:44','17:49','17:58'];
    const day = t('次日','Next day','翌日');
    const secret = t('合并记录','Join records','記録を合わせる');
    const val = s => s.value+'%';
    const label = id => seen.has(id) ? story[id].name+' · '+val(story[id]) : hidden;
    const isSecret = () => key==='x'||key==='z';
    const completed = () => leaves.filter(k=>seen.has(k)).length;
    // The main story reuses the original gallery. The winter story has one dedicated still.
    function shot(id){
      const beta=id.startsWith('b');
      const n=beta?27:story[id].image;
      const num=spoilerFree&&window.atlas.secret('kurisu',n)?n-3:n;
      const item=window.storyFrames.kurisu[num-1];
      return {num,src:frame(num),source:beta?'STEINS;GATE 0':'STEINS;GATE',alt:t(...item.title)};
    }
    const esc = str => String(str).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
    const choiceLabel = (code,text)=>`<b class="ob-code">${code}</b><span>${text}</span>`;
    const icon = path => `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${path}"/></svg>`;
    const star = icon('M12 3l2.9 5.9 6.6.9-4.8 4.7 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.8-4.7 6.6-.9Z');
    const focusIcon = icon('M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5');
    const q = sel => area.querySelector(sel);
    const branch = key => key.startsWith('r0') ? 'a' : key.startsWith('r1') ? 'b' : 'c';

    function artwork(ref){
      const n=ref.num;
      return `<img src="${esc(ref.src)}" alt="${esc(ref.alt)}"><span class="ob-source">${esc(ref.source)}</span>
      <div class="ob-keys">
        <button type="button" data-favorite data-scene="${n}" aria-pressed="${isCollected(n)}" aria-label="${t('收藏画面','Save frame','場面を保存')}">${star}</button>
        <button type="button" data-enlarge aria-label="${t('放大画面','View frame','場面を拡大')}">${focusIcon}</button>
      </div>`;
    }
    function mediaAction(btn,id){
      if(btn.hasAttribute('data-favorite'))btn.setAttribute('aria-pressed',String(collect(shot(id).num)));
      else if(btn.hasAttribute('data-enlarge'))photo(shot(id).num);
      else return false;
      return true;
    }
    // The two stories share a doorway but keep separate resumes and discoveries.
    const zero=location.hash==='#beta';
    const prior=stored?.beta;
    const choices0=[0,1,2].map(i => [0,1].includes(prior?.choices?.[i])?prior.choices[i]:null);
    const codes=new Set((Array.isArray(prior?.codes)?prior.codes:[]).filter(v=>typeof v==='string'&&/^[01]{3}$/.test(v)));
    const voices = code => code.split('1').length-1;
    const outcomes=()=>new Set(Array.from(codes,voices));
    const joined=()=>seen.has('z')&&codes.size>0;
    let linked=joined()&&prior?.linked===true;
    const filled=()=>choices0.filter(v=>v!==null).length;
    const knownPage=p=>{
      if(typeof p!=='string')return false;
      if(/^b[012]?$/.test(p))return true;
      if(/^b[012][01]$/.test(p))return choices0[Number(p[1])]===Number(p[2]);
      if(p==='bcheck')return filled()===3;
      if(p==='blink')return linked;
      return /^bend[0-3]$/.test(p)&&filled()===3&&codes.has(choices0.join(''))&&voices(choices0.join(''))===Number(p[4]);
    };
    let page0=knownPage(prior?.page)?prior.page:'b';
    const missed=t('未接来电','Missed call','不在着信');
    function doorway(){
      return `<nav class="ob-arcs" aria-label="${t('切换短篇','Choose a story','短編を選ぶ')}">
        <a href="#journey" ${zero?'':'aria-current="page"'}><span><b>${t('观测所','Observatory','観測所')}</b>
          <strong>${story.r.name}</strong></span><small>${completed()} / 9</small></a>
        <a href="#beta" ${zero?'aria-current="page"':''}><span><b>β · STEINS;GATE 0</b>
          <strong>${missed}</strong></span><small>${outcomes().size} / 4</small></a>
      </nav>`;
    }
    function futureFilms(){
      const library=window.nightMAD;
      const rows=Object.entries(library?.films||{}).filter(([,f])=>f.owner==='kurisu'&&f.arc==='zero');
      if(!rows.length)return `<span class="ob-production">${t('0 线 MAD · 筹备中','STEINS;GATE 0 edit · In preparation','ゼロのMAD・準備中')}</span>`;
      return `<div class="ob-productions">${rows.map(([id,f])=>`<a href="../mad/${esc(library.path(id))}">
        <span>STEINS;GATE 0 · MAD</span> ${esc(t(...f.title))} <time>${esc(f.time||'')}</time></a>`).join('')}</div>`;
    }
    function betaStory(){
      const system=spoilerFree?t('终端','Terminal','端末'):'Amadeus';
      const topic=t('失联记录','Lost connection','通信途絶の記録');
      const data=t('数据','Data','データ');
      const voice=t('人声','Voice','声');
      const axis=[data,voice];
      const diagnosis=t('检查修复结果','Review the restoration','復元結果を確かめる');
      const postscript=t('交汇后日谈','Where the stories meet','交差する後日談');
      const tags=[t('时钟','Clock','時計'),t('雪夜','Snow','雪の夜'),t('屏幕','Screen','画面')];
      const opening=spoilerFree?
        t('冬天的一个晚上，冈部的手机显示一通零秒来电。接通之前，屏幕上的红莉栖就消失了。终端留下三份受损记录，每份只能恢复一层信息。',
          'One winter night, Okabe’s phone registers a call lasting zero seconds. Kurisu vanishes from the screen before he can answer. Three damaged records remain. Only one layer of each can be restored.',
          '冬の夜、岡部の携帯に通話時間ゼロ秒の着信が残った。応答する前に画面から紅莉栖が消える。壊れた三つの記録から、それぞれ一層だけ復元できる。'):
        t('冬天的一个晚上，Amadeus 中的红莉栖打来电话。冈部还没来得及接通，屏幕就暗了。通话时长零秒，却留下三份记录。每份只能救回数据或人声中的一种。',
          'One winter night, Kurisu calls through Amadeus. Before Okabe can answer, the screen goes dark. The call lasted zero seconds yet left three records. Each can yield either data or a voice.',
          '冬の夜、アマデウスの紅莉栖から着信があった。岡部が応答する前に画面が暗くなる。通話時間はゼロ秒。それでも三つの記録が残った。それぞれデータか声の片方を復元できる。');
      const clips=[
        {
          time:'18:02',name:t('早了一秒的铃声','A ring one second early','一秒早い着信音'),
          text:t('系统把同一秒写了两遍。第一次记录了拨号时间，第二次夹着一声很轻的吸气。要保留哪一秒？',
            'The system wrote one second twice. One copy holds the dialing time. The other contains a tiny intake of breath. Which second should survive?',
            '同じ一秒が二度記録されていた。最初の一秒には発信時刻、次の一秒には息を吸う小さな音。どちらを残す？'),
          pick:[t('校准发信时钟','Set the outgoing clock','発信時刻を合わせる'),t('放大呼吸声','Bring up the breath','息づかいを拾う')],
          found:[t('17:41 的收件灯','The 17:41 light','17時41分のランプ'),t('迟疑的称呼','A hesitant greeting','ためらいがちな呼びかけ')],
          note:[
            t('校正后，来电时间退回了 17:41。桌上的旧手机亮了一下，信箱里多出一封没有正文的邮件。','After calibration, the call time reads 17:41. An old phone on the desk lights up. Its inbox holds a blank email.','補正した着信時刻は17時41分。机の古い携帯が光り、受信箱には本文のないメールが一通増えていた。'),
            t('呼吸声后面藏着两次开口。第一次像在喊冈部，第二次却把那几个音节咽了回去。','Two false starts follow the breath. The first sounds like Okabe’s name. The second dissolves before the last syllable.','息のあとに言いかけた声が二度。初めは岡部の名を呼んでいるようで、二度目は語尾を飲み込んでいた。')]
        },
        {
          time:'18:07',name:t('雪地里的信号','A signal in the snow','雪の中の信号'),
          text:t('第二份记录来自一盏路灯下。风雪盖住了大半段。剩下的信号可以还原一个位置，也可以留下脚步声里的一句话。',
            'The second record comes from beneath a streetlamp. Snow obscures most of it. What remains is enough for a location or a few words between footsteps.',
            '二つ目は街灯の下で残った記録。吹雪に覆われた信号から、位置情報か足音に交じる一言を復元できる。'),
          pick:[t('定位最后一次连接','Locate the last connection','最後の接続先を探す'),t('分离脚步间的话','Isolate the words','足音から声を分ける')],
          found:[t('屋顶的坐标','Rooftop coordinates','屋上の座標'),t('绕远路','The long way back','遠回り')],
          note:[
            t('坐标指向实验室的天台。镜头下方露出一抹蓝色，像一把伞的边缘。','The location resolves to the lab roof. A sliver of blue at the edge of the image looks like the rim of an umbrella.','座標が示すのはラボの屋上。画面の下に、傘のふちに似た青い線が映っていた。'),
            t('她说今天的雪落得很慢，回去时可以走远一点。冈部把手机换到另一只手，沿街多走了一站。','She says the snow is falling slowly enough for a detour. Okabe switches hands and walks one stop farther.','今日は雪がゆっくり降るから遠回りできそうだと彼女は言う。岡部は携帯を持ち替え、ひと駅分だけ歩いた。')]
        },
        {
          time:'18:11',name:t('光标还在闪','The cursor is still blinking','点滅するカーソル'),
          text:t('最后一份记录停在保存前。红莉栖的头像旁有一个光标，每闪一次，文件就短一点。最后的空间留给什么？',
            'The last record cuts off before autosave. Next to Kurisu’s portrait, each blink of the cursor shortens the file. What should occupy the space left?',
            '最後の記録は保存直前で途切れた。紅莉栖の顔の横でカーソルが点滅するたび、ファイルが少しずつ短くなる。残りを何に使う？'),
          pick:[t('恢复缓存的附件','Recover the attachment','添付ファイルを復元'),t('留下她的笑声','Keep her laughter','笑い声を残す')],
          found:[t('未寄出的底片','The unsent negative','送れなかったネガ'),t('通话末尾','At the end of the call','通話の終わり')],
          note:[
            t('附件没有文件名。打开后是一张曝光过度的照片，窗玻璃上写着明天的日期。','The attachment has no filename. Inside is an overexposed picture of a window with tomorrow’s date written on it.','ファイル名は空欄。白く飛んだ写真を開くと、窓ガラスに明日の日付が書かれていた。'),
            t('一声短促的笑穿过杂音。背景里有人数到三，像在等谁按下快门。','A short laugh cuts through the static. Behind it someone counts to three, waiting for a shutter to click.','雑音の向こうから短い笑い声。奥で誰かが、シャッターを待つように三つ数えていた。')]
        }
      ];
      const endings=[
        [t('自动归档','Automatic archive','自動保存'),
          t('终端恢复了所有字段。发件人、时间和地点一应俱全。冈部给这份记录添了一个字段，写下了自己听到铃声时在想什么。',
            'The terminal recovers every field. Caller, time and location are intact. Okabe adds one more field for what he was thinking when the phone rang.',
            '発信者、時刻、場所。すべての項目が戻った。岡部は記録にもう一行足して、着信音が鳴ったときに考えていたことを書いた。')],
        [t('一格信号','One bar of signal','一本のアンテナ'),
          t('两条记录拼出了回家的路。唯一留下的声音反复响起。街角的信号灯变了三次，冈部才按下暂停。',
            'Two records map the walk home. A single sound plays on repeat. The crossing light changes three times before Okabe presses pause.',
            '二つの記録が帰り道を描く。残った音が繰り返し流れ、交差点の信号が三度変わってから岡部は一時停止を押した。')],
        [t('迟来的接通','The delayed connection','遅れてつながった電話'),
          t('两段声音之间留下了半秒空隙。冈部试着说了声晚安。屏幕里的她轻轻点了一下头，通话时长第一次跳到了 00:01。',
            'Half a second separates the two fragments. Okabe slips in a good night. She nods on screen and the call timer ticks up to 00:01 for the first time.',
            '二つの音の間に半秒の空白があった。岡部がそこにおやすみと言ってみる。画面の彼女がうなずき、通話時間が初めて00:01に変わった。')],
        [t('不挂断的冬天','Winter on the line','切らずにいた冬'),
          t('所有时间戳都消失了。红莉栖的声音从雪地一路跟到实验室。冈部把手机靠在窗边，留出一小块地方，让她也能看见雪。',
            'Every timestamp is gone. Kurisu’s voice follows Okabe from the snowy pavement to the lab. He props his phone against the window so she can watch the snow too.',
            '時刻の記録はすべて消えた。雪道からラボまで紅莉栖の声が続く。岡部は窓辺に携帯を立てかけて、彼女にも雪が見えるようにした。')]
      ];

      const combination=()=>choices0.join('');
      const ledger=t('接通记录','Connection log','接続履歴');
      const again=t('重新选择','Choose again','選び直す');
      const review=t('回看','Revisit','見返す');
      const result=t('接通','Connect','つなぐ');
      const toLog=t('返回来电','Back to the call','着信に戻る');
      const versions=Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0'));
      const link=t('在《明天的回信》找到隐藏结局，再接通一条 β 线。','Find the secret ending in A reply from tomorrow and complete a β route.','「明日からの返事」の隠しエンドとβルート一つを見届ける。');
      const go=(id,code,text,selected=false)=>`<button type="button" class="ob-pick" data-record="${id}">
        ${choiceLabel(code,text)}${selected?'<small>✓</small>':''}</button>`;
      function fragment(index){
        const clip=clips[index], answer=choices0[index];
        const active=page0.startsWith('b'+index);
        return `<button type="button" class="ob-pick" data-record="b${index}" ${active?'aria-current="step"':''}>
          ${choiceLabel(clip.time,clip.name)}
          <small>${answer===null?'◇':'✓ '+axis[answer]}</small></button>`;
      }
      function outcome(code){
        const found=codes.has(code), index=voices(code);
        const bits=[...code].map(Number);
        const label=bits.map((bit,i)=>tags[i]+' · '+axis[bit]).join(', ');
        return `<button type="button" data-restore="${code}" ${found?'':'disabled'}
          aria-label="${label} · ${found?review+' '+endings[index][0]:hidden}" ${page0.startsWith('bend')&&combination()===code?'aria-current="step"':''}>
          <span aria-hidden="true">${bits.map(bit=>`<i class="ob-track-${bit}">${axis[bit]}</i>`).join('')}</span>
          ${found?endings[index][0]:hidden}</button>`;
      }
      // Scene and summary are derived from the restored layers, never from the DOM.
      function describe(){
        const next=choices0.indexOf(null);
        const proceed=()=>next<0 ? go('bcheck','03',diagnosis) : go('b'+next,'0'+(next+1),clips[next].name);
        if(page0==='b')return [topic,missed,opening,proceed()];
        if(page0==='blink')return [postscript,t('夏天的雪','Summer snow','夏の雪'),
          t('冈部把冬天的手机贴在实验室的窗玻璃上。十秒后，那张蓝伞下的合照多了一层倒影。两个人身后，屏幕里的红莉栖伸出手，接住了今年的第一片雪。',
            'Okabe holds the phone from that winter against the lab window. Ten seconds later a reflection appears behind the two figures under the blue umbrella. Kurisu reaches out from the screen to catch the first snowflake of the year.',
            '岡部は冬の携帯をラボの窓に当てた。十秒後、青い傘の下の二人の写真に、もう一つの影が映る。背後の画面の中で紅莉栖が手を伸ばし、今年最初の雪を受け止めていた。'),
          `<a href="#journey" class="ob-merge">${story.r.name}</a>`];
        if(page0.startsWith('bend')){
          const index=voices(combination());
          return [ledger+' · β0'+(index+1),...endings[index],
            `<p class="ob-close">${clips.map((clip,i)=>clip.found[choices0[i]]).join(' · ')}</p>`+
            (joined()?go('blink','✦',postscript,linked):`<a href="#journey" class="ob-merge">${story.r.name}</a>`)];
        }
        if(page0==='bcheck'){
          const n=voices(combination());
          return [diagnosis,data+' '+(3-n)+' · '+voice+' '+n,
            t('接通后会保存这次组合。数据和人声的占比决定来电的结局。你也可以重开任一份记录，换回另一层。',
              'Connect to save this combination. The balance of data and voice determines how the call ends. To change a layer, reopen its record.',
              'つなぐと組み合わせが保存される。データと声の割合で結末が変わる。記録を開き直せば、一層ずつ変更できる。'),
            `<div class="ob-summary">${clips.map((clip,i)=>`<button type="button" data-record="b${i}"><time>${clip.time}</time> ${clip.found[choices0[i]]}</button>`).join('')}</div>
              <button type="button" class="ob-merge" data-record="finish">${codes.has(combination())?review:result} · β0${n+1}</button>`];
        }
        const i=Number(page0[1]),clip=clips[i];
        if(page0.length===2)return [clip.time+' · 0'+(i+1),clip.name,clip.text,
          clip.pick.map((pick,j)=>go(page0+j,axis[j],pick,j===choices0[i])).join('')];
        const j=choices0[i];
        return [clip.time+' · '+axis[j],clip.found[j],clip.note[j],proceed()];
      }
      function renderZero(focus=false){
        const ref=shot(page0),[time,name,text,actions]=describe();
        const canEdit=/^b[012][01]$/.test(page0);
        const welcome=t('可按任意顺序打开，随时改选。','Open in any order. Change a layer at any time.','どの記録からでも、何度でも復元できる。');
        area.innerHTML=`<div class="ob-root ob-zero">${doorway()}
          <div class="ob-intro"><a class="ob-notice" href="../copyright.html#works">${t('同人短篇 · 剧情为个人设想','Original fan story · Non-canon','二次創作・オリジナル短編')}</a>
            <strong>${ledger}　${outcomes().size} / 4</strong></div>
          <div class="ob-panel">
            <div class="ob-photo">
              ${artwork(ref)}
              <div class="ob-pulse">
                <span>β · ${system}</span><strong>${topic}　${filled()} / 3</strong>
                <div aria-hidden="true">${choices0.map(v=>`<i class="ob-track-${v??'empty'}"></i>`).join('')}</div>
              </div>
            </div>
            <div class="ob-script">
              <div class="ob-time">${time}</div>
              <h3 tabindex="-1">${name}</h3><p>${text}</p>
              <div class="ob-actions">${actions}</div>
              <div class="ob-rewind">${page0==='b'?`<span>${welcome}</span>`:`<button type="button" data-record="b">${toLog}</button>`}
                ${canEdit?`<button type="button" data-record="${page0.slice(0,2)}">${again}</button>`:''}
                ${filled()===3&&page0!=='bcheck'&&!canEdit&&page0!=='b'?`<button type="button" data-record="bcheck">${diagnosis}</button>`:''}
              </div>
            </div>
          </div>
          <div class="ob-fragments">${clips.map((_,i)=>fragment(i)).join('')}</div>
          <div class="ob-paths">
            <div><h4>${t('修复组合','Restorations','復元の組み合わせ')}　${codes.size} / 8</h4>
            <p>${tags.join(' → ')} · ${t('选择已接通的组合即可回看。','Revisit a saved combination.','保存された組み合わせで再生。')}</p>
            <div class="ob-outcomes">${versions.map(outcome).join('')}</div></div>
            <div class="ob-proof"><h4>${postscript}</h4>
              <div class="ob-clues"><div><strong>${seen.has('z')?'✓ ':'◇ '}${story.r.name}</strong><span>${codes.size?'✓ ':'◇ '}β · ${missed}</span></div></div>
              ${joined()?go('blink','✦',postscript,linked):`<p>${link}</p><a class="ob-return" href="#journey">${story.r.name}</a>`}
              ${futureFilms()}
            </div>
          </div>
        </div>`;
        if(focus)focusPanel();
      }
      area.addEventListener('click',event=>{
        const btn=event.target.closest('.ob-root button');
        if(!btn||btn.disabled)return;
        if(mediaAction(btn,page0))return;
        const {record,restore}=btn.dataset;
        if(restore&&codes.has(restore)){
          Array.from(restore,Number).forEach((bit,i)=>{choices0[i]=bit});
          page0='bend'+voices(restore);
        }else if(record==='finish'&&page0==='bcheck'&&filled()===3){
          codes.add(combination());
          page0='bend'+voices(combination());
        }else if(record==='blink'&&joined()){
          linked=true;
          page0=record;
        }else if(/^b[012][01]$/.test(record)&&record.startsWith(page0)&&page0.length===2){
          choices0[Number(record[1])]=Number(record[2]);
          page0=record;
        }else if(knownPage(record))page0=record;
        else return;
        persist();
        renderZero(true);
      },{signal});
      renderZero();
    }
    if(zero){betaStory();return;}
    function tree(){
      const path = (i,n) => (i+.5)*100/n;
      const chosen = k => key.startsWith(k);
      const nodes = [], lines = [];
      rows.forEach((group,depth)=>group.forEach((k,i)=>{
        const x = path(i,group.length);
        const y = 12.5 + depth*25;
        const number = depth===3 ? String(i+1).padStart(2,'0') : '';
        const desc = [depth ? clock[depth] : start,number,label(k)].filter(Boolean).join(' · ');
        const style = `class="ob-${branch(k)} ${chosen(k)?'ob-path':''} ${seen.has(k)?'ob-visited':''}"`;
        nodes.push(`<button type="button" ${style} style="left:${x}%;top:${y}%" data-go="${k}" title="${desc}" aria-label="${desc}" ${seen.has(k)?'':'disabled'} ${key===k?'aria-current="step"':''}><span>${number}</span></button>`);
        if(depth){
          const px=path(Math.floor(i/2),group.length/2);
          lines.push(`<path ${style} d="M${px},${y-25}V${y-15}L${x},${y-10}V${y}" vector-effect="non-scaling-stroke"/>`);
        }
      }));
      return `<div class="ob-tree" role="group" aria-label="${t('回到已观测的分支','Revisit an observed branch','観測した分岐に戻る')}">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>${nodes.join('')}
        <span class="ob-tag ob-a">A · ${t('照片','Photo','写真')}</span><span class="ob-tag ob-b">B · ${t('蓝伞','Umbrella','青い傘')}</span>
      </div>`;
    }
    function evidence(){
      return [
        ['r0',t('照片背面','Photo stamp','写真の裏'),t('昨天 17:41 收件','Received yesterday at 17:41','昨日の17:41に受信')],
        ['r1',t('伞柄编号','Umbrella ID','傘の番号'),t('邮件回到 23 小时 59 分钟前','Mail travels back 23 hours 59 minutes','メールは23時間59分前へ届く')]
      ].map(([route,name,clue])=>`<div class="ob-${branch(route)}"><strong>${name}</strong><span>${has(route)?clue:t('完成这条路线的任意结局','Reach any ending on this route','このルートの結末を一つ見る')}</span></div>`).join('');
    }
    function choices(scene){
      if(key==='x')return `<div class="ob-clues">${evidence()}</div>
        <div class="ob-times">${['17:40','17:41','17:42'].map(time=>`<button type="button" data-send="${time}">${time}</button>`).join('')}</div>
        <p role="status" class="ob-feedback"></p>`;
      if(scene.choices.length)return scene.choices.map((name,i)=>{
        const next = key+i;
        return `<button type="button" class="ob-pick ob-${branch(next)}" data-go="${next}">
          ${choiceLabel(i?'B':'A',name)}${seen.has(next)?`<small aria-label="${check}">✓</small>`:''}</button>`;
      }).join('');
      if(key==='z')return `<p class="ob-close">${t('底片上，这次有两个人。','This time, two people are in the picture.','今度の写真には二人が写っている。')}</p>
        <a class="ob-merge" href="#beta">β · ${missed} · ${joined()?t('交汇后日谈已解锁','Shared epilogue unlocked','後日談を解放'):t('寻找另一张照片','Find another photo','もう一枚の写真を探す')}</a>`;
      const other = key.startsWith('r0')?'r1':'r0';
      return `<button type="button" class="ob-pick ob-${branch(ready()?'x':other)}" data-go="${ready()?'x':other}">${choiceLabel(ready()?'✦':other==='r1'?'B':'A',ready()?secret:story.r.choices[other==='r1'?1:0])}</button>`;
    }
    function render(focus=false){
      const s=story[key], ref=shot(key), number=leaves.indexOf(key)+1;
      const prev=key==='z'?'x':key==='x'?'r':key.slice(0,-1);
      const stamp=isSecret()?day+' '+(key==='z'?'17:40':'17:39'):clock[key.length-1];
      area.innerHTML=`<div class="ob-root ob-${branch(key)}">
        ${doorway()}
        <div class="ob-intro"><a class="ob-notice" href="../copyright.html#works">${t('同人短篇 · 虚构读数','Fan story · Fictional readings','二次創作・架空の数値')}</a>
          <strong>${t('已发现结局','Endings found','観測した結末')}　${completed()} / 9</strong></div>
        <div class="ob-panel"><div class="ob-photo">
          ${artwork(ref)}
          <div class="ob-gauge"><span>${t('观测值','Reading','観測値')}</span>
            <output aria-label="${val(s)}">${Array.from(s.value,ch=>ch==='.'?'<i>.</i>':`<b>${ch}</b>`).join('')}<small>%</small></output>
          </div>
        </div><div class="ob-script">
          <div class="ob-time"><time>${stamp}</time> · ${number?t('结局 ','Ending ','結末 ')+String(number).padStart(2,'0'):key==='x'?secret:t('选择 ','Choice ','選択 ')+key.length+' / 3'}</div>
          <h3 tabindex="-1">${s.name}</h3><p>${s.text}</p>
          <div class="ob-actions">${choices(s)}</div>
          <div class="ob-rewind"><button type="button" data-go="${prev}" ${key==='r'?'disabled':''}>${back}</button>
          <button type="button" data-go="r" ${key==='r'?'disabled':''}>${start}</button></div>
        </div></div>
        <div class="ob-paths"><div>
          <h4>${t('世界线分岔图','World line map','世界線の分岐図')}</h4>
          <p>${t('点亮的节点可以重访。回溯会保留已发现的结局。','Select a lit node to revisit it. Unlocked endings stay in your log.','光る点から分岐に戻れます。見つけた結末は残ります。')}</p>
          ${tree()}
        </div>
        <div class="ob-proof"><h4>${t('跨线证据','Evidence across lines','世界線を越えた手がかり')}</h4>
          <div class="ob-clues">${evidence()}</div>
          <button type="button" class="ob-merge" data-go="x" ${ready()?'':'disabled'}>${ready()?'✦ '+secret:t('两边各完成一个结局即可合并','Finish one ending on each side to combine','左右で一つずつ結末を見ると合成できる')}</button>
        </div></div>
        <details class="ob-log"><summary>${t('结局记录','Ending log','結末の記録')}　${completed()} / 9</summary>
        <div>${leaves.map((k,i)=>`<button type="button" data-go="${k}" class="ob-${branch(k)}" ${seen.has(k)?'':'disabled'}><b>0${i+1}</b>${seen.has(k)?story[k].name:hidden}${seen.has(k)?`<small>${val(story[k])}</small>`:''}</button>`).join('')}</div></details>
      </div>`;
      if(focus)focusPanel();
    }
    function focusPanel(){
      const heading=q('.ob-script h3');
      heading.focus({preventScroll:true});
      const panel=q('.ob-panel');
      if(panel.getBoundingClientRect().top<0)panel.scrollIntoView({block:'start'});
    }
    function persist(){
      state.observatory={current:key,seen:[...seen],
        beta:{page:page0,choices:choices0.slice(),codes:[...codes],linked}};
      save();
    }
    function visit(next){
      if(!Object.hasOwn(story,next))return;
      key=next;
      seen.add(key);
      persist();
      render(true);
    }
    area.addEventListener('click',event=>{
      const btn=event.target.closest('.ob-root button');
      if(!btn||btn.disabled)return;
      const {go,send}=btn.dataset;
      if(mediaAction(btn,key))return;
      if(go)visit(go);
      else if(send==='17:40')visit('z');
      else if(send){
        const result=send==='17:41'?'17:42':'17:43';
        q('.ob-feedback').textContent=t('抵达时间是昨天 '+result+'，试着再早一点。','Delivery would be yesterday at '+result+'. Try an earlier time.','昨日の'+result+'に届いてしまう。もう少し早く送ろう。');
      }
    },{signal});
    render();
  };
})();
