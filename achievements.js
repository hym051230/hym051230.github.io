// Still Awake? · The night ledger. Keep credits independent of the character passport.
(() => {
  'use strict';
  const root = document.documentElement;
  const home = !!document.getElementById('home');
  const site = new URL('.', document.currentScript.src);
  const url = path => new URL(path, site).href;
  const room = id => url('characters/' + id + '.html#explore');
  const lang = () => root.lang.split('-')[0];
  const t = (zh,en,ja) => ({en,ja})[lang()] || zh;
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const films = window.nightMAD.films;
  const shelf = picks;
  const shots = ['543','367','505','573'];
  const blades = ['shikai','bankai','twin'];
  const gate = '1.048596';
  const passport = 'still-awake:passport:1';
  const prefix = 'still-awake:awards:1:';
  const credits = new Set();
  const rewards = ['aurora','spark','dawn'];
  let limited = false;

  const paths = {
    ledger:'M8 3h8l4 6-8 12L4 9ZM4 9h16m-8 12L9 9l3-6 3 6Z',
    moon:'M21 14A9.5 9.5 0 0 1 10 3 9.5 9.5 0 1 0 21 14ZM17 3v6m-3-3h6',
    radio:'M6 8h12v13H6ZM8 8V2m1 10h6m-6 3h6m-6 3h1m2-15q3 1 3 3m0-5q4 1 5 5',
    lab:'M8 3h8m-6 0v6l-6 9q-1 3 2 3h12q3 0 2-3l-6-9V3M7 14q3-2 5 0t5 0m-7 3h.3',
    sword:'M3 21l5-5m-4-4 8 8M7 15 17 4l5-2-2 5L10 17',
    pact:'M9 3h6l-1 5 2 2H8l2-2ZM6 21v-3c3-1 4-4 4-8m4 0c0 4 1 7 4 8v3Zm0-3h12',
    film:'M3 4h18v16H3ZM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4M10.5 9l4 3-4 3Z',
    apex:'M6 4h12v4c0 5-2 8-6 8S6 13 6 8ZM6 6H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5m-5 0h10',
    books:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1ZM12 5v15',
    beyond:'M3 19 8 7l9 10 4-13M6 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m9 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 3v5m-2.5-2.5h5',
    aurora:'M2 10q4-4 10 0t10-5M2 15q4-4 10 0t10-5M2 20q4-4 10 0t10-5M6 2v4M4 4h4',
    spark:'M3 4l16 10-6 1 3 6-3 1-3-6-4 4ZM18 2v6m-3-3h6',
    dawn:'M2 16h20M6 16a6 6 0 1 1 12 0M5 19h14M9 22h6M12 3v3m-9 2 2 2m16-2-2 2',
    tick:'M5 12l5 5L20 6', close:'M5 5l14 14M5 19 19 5',
    go:'M8 5l7 7-7 7', back:'M15 5l-7 7 7 7',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
    save:'M12 2v12m-5-5 5 5 5-5M4 15v5h16v-5'
  };
  const icon = id => '<svg class="na-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>';
  const title = () => t('夜游成就','Night achievements','夜の実績');
  const sub = (key,label,href) => ({key,label,href});
  const single = (id,label,href) => [sub(id,label,href)];
  // Each clue is a working shortcut. Identities survive reordering, new edits and language changes.
  function entries(){
    const moon = t('在当地时间 00:00–04:59 访问首页。','Visit home between 00:00 and 04:59 local time.','現地時間の0時から4時59分にホームを開く。');
    const bladeNames = [t('斩月','Zangetsu','斬月'),t('天锁斩月','Tensa Zangetsu','天鎖斬月'),t('重铸的斩月','Zangetsu reforged','打ち直された斬月')];
    return [
      ['moon','#ffe299', t('今晚也没睡','Still Awake?','今夜も眠れない'), moon,
        single('moon',t('回到首页','Home','ホームへ'),url('index.html#home'))],
      ['radio','#ffb8e2',t('收到请回答','Please Respond','聞こえたら、応えて'),
        t('在七草荠的地图上，选一句回应对讲机。','Answer the radio on Nazuna’s map.','ナズナの地図で無線に返事をする。'),
        single('radio',t('七草荠 · 夜游地图','Nazuna · Night walk','七草ナズナ · 夜の散歩道'),room('nazuna'))],
      ['lab','#ffb488','El Psy Kongroo',
        t('让时钟显示隐藏世界线的读数。','Find the hidden reading behind the clock.','時計から隠れた世界線へたどり着く。'),
        single('gate',t('世界线变动率','Divergence meter','世界線変動率'),url('index.html#worldline'))],
      ['sword','#9fdaff',t('最后的月牙天冲','Final Getsuga Tensho','最後の月牙天衝'),
        t('收齐三把斩魄刀，解锁一护的全部形态。','Collect all three blades to unlock every form of Ichigo.','斬魄刀を3本集め、一護の全形態を解放する。'),
        blades.map((key,i)=>sub('blade.'+key,bladeNames[i],room('ichigo')))],
      ['pact','#c6f59d',t('共犯','Accomplices','共犯者'),
        t('选一张记忆卡，和 C.C. 签下契约。','Choose a memory and sign a pact with C.C.','記憶のカードを選び、C.C.と契約を結ぶ。'),
        single('pact',t('C.C. · 契约','C.C. · The pact','C.C. · 契約'),room('cc'))],
      ['film','#efb3ff',t('深夜电影节','Midnight Film Fest','深夜映画祭'),
        t('看完放映室里的每一部 MAD。','Finish every MAD in the theater.','シアターのMADをすべて最後まで観る。'),
        Object.entries(films).map(([key,f])=>sub('film.'+key,t(...f.title),url('mad/'+window.nightMAD.path(key))))],
      ['apex','#ff9d9d',t('猎杀者','Predator','プレデター'),
        t('点开 Apex 的四张排位截图。','Open all four Apex ranked screenshots.','Apexのランク画像を4枚とも開く。'),
        shots.map((key,i)=>sub('shot.'+key,['S29 · SP1','S30','S30 · SP1','S31 · SP2'][i],url('index.html?apex='+(i+1)+'#rank')))],
      ['books','#9becdf',t('阅片无数','Shelf Explorer','アニメ通'),
        t('在动漫收藏馆里打开每一个系列。','Browse every series on the anime shelf.','アニメ棚の全シリーズを開く。'),
        shelf.map(s=>sub('series.'+s.key,s[lang()]||s.zh,url('index.html?series='+encodeURIComponent(s.key)+'#anime')))],
      ['beyond','#bfb0ff',t('世界的另一侧','The Other Side','世界の向こう側'),
        t('走遍四个角色的隐藏场景，再去深夜特别场。','Find four secret scenes and visit the late screening.','4人の隠しシーンと深夜特別上映を見つける。'),
        [sub('sky',t('荠 · 凌晨地图的第五站','Nazuna · The fifth stop before dawn','ナズナ · 夜明け前の5つ目の駅'),room('nazuna')),
         sub('log',t('红莉栖 · 寄出三封 D-mail 后的实验记录','Kurisu · The lab log after three D-mails','紅莉栖 · Dメール3通の先の実験記録'),room('kurisu')),
         sub('mugetsu',t('一护 · 解锁后打开无月','Ichigo · Open Mugetsu after unlocking it','一護 · 解放した無月を開く'),room('ichigo')),
         sub('blue',t('C.C. · 集齐记忆后翻开蓝天结局','C.C. · Reveal the blue sky after three memories','C.C. · 記憶を集めて青空の結末を開く'),room('cc')),
         sub('late',t('夜游护照 · 集齐四枚印章后入场','Night passport · Enter with all four stamps','夜のパスポート · スタンプ4つで入場'),url('characters/midnight.html'))]]
    ].map(([id,color,name,hint,items])=>{
      const n = items.filter(row=>credits.has(row.key)).length;
      return {id,color,name,hint,items,n,total:items.length,done:n>0 && n===items.length};
    });
  }
  const groups = entries();
  const keys = groups.flatMap(g=>g.items.map(row=>row.key));
  const known = new Set(keys);
  const count = () => groups.filter(g=>g.items.length && g.items.every(row=>credits.has(row.key))).length;
  const tier = i => 3*(i+1);
  const total = () => count()+'/'+groups.length;
  function read(key){
    try { return localStorage.getItem(key); } catch {limited=true;return null;}
  }
  function mark(key,value=true){
    if(credits.has(key)===value)return;
    if(value)credits.add(key); else credits.delete(key);
    try {
      if(value)localStorage.setItem(prefix+key,'1');
      else localStorage.removeItem(prefix+key);
    } catch {limited=true;}
  }
  // A key per discovery prevents simultaneous tabs overwriting each other's sets.
  function claim(found,quiet=false){
    const fresh = found.filter(k=>known.has(k)&&!credits.has(k));
    if(!fresh.length)return;
    const before = count();
    fresh.forEach(k=>mark(k));
    sync();
    if(!quiet && count()>before){
      const done=groups.find(g=>g.items.some(row=>fresh.includes(row.key))&&g.items.every(row=>credits.has(row.key)));
      notify(done.id);
    }
  }
  const includes = (list,value) => Array.isArray(list)&&list.includes(value);
  const all = (list,values) => values.every(value=>includes(list,value));
  function legacy(key,data){
    if(!data||typeof data!=='object')return [];
    const result=[];
    if(key===passport){
      if(includes(data.order,'nazuna'))result.push('radio');
      if(includes(data.order,'cc'))result.push('pact');
      if(data.line===gate)result.push('gate');
    } else if(key===passport+':nazuna'){
      if(includes(data.nightStops,4))result.push('sky');
    } else if(key===passport+':kurisu'){
      if(includes(data.lines,gate))result.push('gate');
      // The lab automatically reveals its log on the third message.
      if(all(data.lines,['1.130205','0.571015',gate]))result.push('log');
    } else if(key===passport+':ichigo'){
      blades.forEach(k=>{if(includes(data.blades,k))result.push('blade.'+k);});
      if(data.stage==='TV 309' && all(data.blades,blades))result.push('mugetsu');
    } else if(key===passport+':cc' && [0,1,2].includes(data.pact)){
      result.push('pact');
      if(data.memory===3 && all(data.fragments,[0,1,2]))result.push('blue');
    }
    return result;
  }
  function restore(){
    if(!limited)credits.clear();
    for(const key of [...keys,...rewards,'use.aurora','use.spark']){
      if(read(prefix+key)==='1')credits.add(key);
    }
    const found=[];
    for(const id of Object.keys(films)){
      if(window.nightPlayer?.progress(id).completed)found.push('film.'+id);
    }
    for(const suffix of ['',':nazuna',':kurisu',':ichigo',':cc']){
      const key=passport+suffix;
      try {found.push(...legacy(key,JSON.parse(read(key))));}catch{}
    }
    try {if(sessionStorage.getItem('worldline-found')==='1')found.push('gate');}catch{}
    if(found.length)claim(found,true);
    sync();
    checkTime();
    checkLateShow();
  }
  function checkTime(){
    if(home && !document.hidden && new Date().getHours()<5)claim(['moon']);
  }
  function checkLateShow(){
    if(document.getElementById('reel'))claim(['late']);
  }
  function checkShot(){
    const image=document.getElementById('fullArt');
    if(image?.complete && image.naturalWidth && document.querySelector('#viewer[open][data-scene="apex"]')){
      const code=/\/apex-(\d+)\./.exec(image.src)?.[1];
      if(shots.includes(code))claim(['shot.'+code]);
    }
  }
  function linkedShot(){
    const link=new URL(location.href);
    const order=Number(link.searchParams.get('apex'));
    if(link.hash!=='#rank'||!Number.isInteger(order)||order<1||order>shots.length||link.searchParams.has('series'))return;
    link.searchParams.delete('apex');
    try {history.replaceState(history.state,'',link.href);}catch{}
    document.querySelectorAll('#apexShots button')[order-1]?.click();
  }

  // Original skyline for the last reward. The standalone SVG is also the download.
  function skyline(){
    let seed=459;
    const random=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
    const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const city=(y,h,w,fill,panes)=>repeat(Math.ceil(1920/w),i=>{
      const x=i*w, top=y-random(h), rows=random(9)+1;
      return '<g fill="'+fill+'"><path d="M'+x+' '+top+'h'+(w+2)+'V1080H'+x+'Z"/>'+
        (i%4===1?'<path d="M'+(x+8)+' '+top+'v-22h14v22Z"/>':'')+
        (panes?repeat(rows,j=>'<path fill="'+(random(2)?'#eeb38f':'#98cbff')+'" opacity=".'+(2+random(6))+'" d="M'+(x+7+15*random(4))+' '+(top+11+j*16)+'h10v4h-10Z"/>'):'')+'</g>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">'+
      '<defs><linearGradient id="sky" x2=".12" y2="1"><stop stop-color="#060e27"/><stop offset=".4" stop-color="#343678"/><stop offset=".68" stop-color="#c47caf"/><stop offset=".79" stop-color="#ffc399"/><stop offset="1" stop-color="#32275b"/></linearGradient>'+
      '<radialGradient id="glow"><stop stop-color="#ffe9ce" stop-opacity=".42"/><stop offset="1" stop-color="#ffd6e0" stop-opacity="0"/></radialGradient>'+
      '<path id="star" d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10" fill="#fff3d8"/></defs>'+
      '<path fill="url(#sky)" d="M0 0h1920v1080H0z"/>'+
      repeat(470,()=>'<circle cx="'+random(1920)+'" cy="'+random(655)+'" r="'+(.5+random(15)/10)+'" opacity=".'+(2+random(7))+'" fill="#fff"/>')+
      '<circle fill="url(#glow)" cx="1430" cy="306" r="339"/><path fill="#fff6e1" d="M1450 207a105 105 0 1 0 83 120 92 92 0 0 1-83-120"/>'+
      '<g fill="none" stroke="#ffecfa" opacity=".3"><path d="M284 382 406 245 554 287 698 182 858 302 953 260 1000 347 1138 371 1296 297"/></g>'+
      [[284,382],[406,245],[554,287],[698,182],[858,302],[953,260],[1000,347],[1138,371],[1296,297]].map(([x,y])=>'<use href="#star" x="'+x+'" y="'+y+'"/>').join('')+
      '<path fill="#7f5383" d="M0 660Q470 850 770 749T1420 735T1920 632V1080H0Z"/>'+
      city(852,115,32,'#5b4473',false)+city(936,189,74,'#352e57',true)+city(1050,215,96,'#14162e',true)+
      '<path stroke="#0e1129" stroke-width="12" fill="none" d="M0 956H1920M0 1054H1920M1680 1040V250m-112 65h204m-181 112h188M-40 294Q950 828 1680 320L1970 195M-40 327Q950 872 1680 353L1970 238"/>'+
      repeat(17,i=>'<path d="M'+(i*119)+' 957v123" stroke="#101229" stroke-width="7"/>')+
      '<g fill="#fff6ec" text-anchor="middle" font-family="Arial,sans-serif"><text x="960" y="655" font-size="56" letter-spacing="11">04:59</text><text x="960" y="698" font-size="18" letter-spacing="6">STILL AWAKE?</text></g></svg>';
  }
  const panel=document.createElement('dialog');
  panel.id='night-awards';
  panel.setAttribute('aria-labelledby','na-title');
  const toast=document.createElement('div');
  toast.className='na-toast';
  toast.setAttribute('role','status');
  toast.hidden=true;
  document.body.append(panel,toast);
  let detail='', artwork='', wallpaperPNG='', focusItem='', pending='', hideTimer;
  function ensureEntry(){
    const dock=home?document.querySelector('#collection .section-title'):document.querySelector('body[data-story] .mast .tools');
    if(!dock || dock.querySelector('[data-awards-open]'))return;
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.className='na-trigger';
    trigger.setAttribute('data-awards-open','');
    trigger.innerHTML=icon('ledger')+'<span class="na-label"></span><span data-awards-count></span>';
    dock.append(trigger);
  }
  function buttons(){
    ensureEntry();
    for(const button of document.querySelectorAll('[data-awards-open]')){
      button.setAttribute('aria-label',title()+' · '+total());
      button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-controls',panel.id);
      const label=button.querySelector('.na-label'), point=button.querySelector('[data-awards-count]');
      if(label)label.textContent=title();
      if(point)point.textContent=total();
    }
  }
  function sync(){
    rewards.forEach((id,i)=>{
      if(count()>=tier(i))mark(id);
      root.toggleAttribute('data-award-'+id,credits.has(id)&&credits.has('use.'+id));
    });
    buttons();
    if(panel.open)render();
  }
  function dismiss(){
    clearTimeout(hideTimer);
    toast.hidden=true;
    toast.replaceChildren();
    pending='';
  }
  function announce(){
    if(!pending || document.hidden || document.fullscreenElement || document.querySelector('dialog[open]'))return;
    const entry=entries().find(g=>g.id===pending);
    if(!entry)return;
    toast.hidden=false;
    toast.innerHTML='<button type="button" data-awards-open style="--na-color:'+entry.color+'">'+icon(entry.id)+
      '<span><small>'+t('夜游成就已解锁','Achievement unlocked','実績を獲得')+'　'+total()+'</small><b>'+entry.name+'</b></span>'+icon('go')+'</button>';
    pending='';
    hideTimer=setTimeout(dismiss,4800);
  }
  function notify(id){
    dismiss();
    pending=id;
    // Some rooms open their own player on the same click. Wait for it to close.
    queueMicrotask(announce);
  }
  function tile(g){
    return '<button type="button" class="na-tile'+(g.done?' na-finished':'')+'" data-entry="'+g.id+'" style="--na-color:'+g.color+'">'+
      '<span class="na-medal">'+icon(g.id)+'</span><strong>'+g.name+'</strong>'+
      '<span class="na-state">'+(g.done?icon('tick')+'<span class="na-sr">'+t('已解锁','Unlocked','獲得済み')+'</span>':g.n+'/'+g.total)+'</span>'+
      '<span class="na-clue">'+g.hint+'</span>'+
      '<span class="na-line"><span style="width:'+(100*g.n/g.total)+'%"></span></span></button>';
  }
  function prize(id,i){
    const labels=[t('极光主题','Aurora theme','オーロラテーマ'),t('星芒光标','Star cursor','星のカーソル'),t('黎明壁纸','Dawn wallpaper','夜明けの壁紙')];
    const available=credits.has(id), active=credits.has('use.'+id);
    const text=!available?t('集齐 '+tier(i)+' 项','Earn '+tier(i)+' badges',tier(i)+'個で解放'):
      i===2?t('查看壁纸','View wallpaper','壁紙を見る'):
      active?t('已开启','On','オン'):t('开启','Enable','オンにする');
    return '<button type="button" class="na-prize" data-prize="'+id+'" '+(!available?'disabled':i<2?'aria-pressed="'+active+'"':'')+'>'+
      '<span>'+icon(id)+'</span><span><strong>'+labels[i]+'</strong><small>'+text+'</small></span>'+
      icon(!available?'lock':active?'tick':'go')+'</button>';
  }
  function rows(g){
    return '<div class="na-detail" style="--na-color:'+g.color+'"><div class="na-heading">'+icon(g.id)+'<div><h3>'+g.name+'　'+g.n+'/'+g.total+'</h3><p>'+g.hint+'</p></div></div><div class="na-rows">'+
      g.items.map((item,i)=>{
        const done=credits.has(item.key);
        return '<a href="'+escape(item.href)+'" '+(g.id==='apex'&&home?'data-shot="'+i+'"':'')+' class="'+(done?'na-found':'')+'"><span>'+
          (done?icon('tick')+'<span class="na-sr">'+t('已完成','Complete','達成済み')+'</span>':String(i+1).padStart(2,'0'))+
          '</span>'+escape(item.label)+icon('go')+'</a>';
      }).join('')+'</div></div>';
  }
  // Rasterize the original vector artwork in the browser for desktop wallpaper.
  // The SVG remains a working download even if canvas export is unavailable.
  function prepareWallpaper(){
    artwork=URL.createObjectURL(new Blob([skyline()],{type:'image/svg+xml;charset=utf-8'}));
    const image=new Image();
    image.onload=()=>{
      try {
        const canvas=document.createElement('canvas');
        canvas.width=1920;
        canvas.height=1080;
        canvas.getContext('2d').drawImage(image,0,0);
        canvas.toBlob(blob=>{
          if(!blob)return;
          wallpaperPNG=URL.createObjectURL(blob);
          const link=panel.querySelector('.na-wall a');
          if(link){
            link.href=wallpaperPNG;
            link.download='Still-Awake-0459.png';
            link.querySelector('span').textContent='PNG';
          }
        },'image/png');
      } catch {}
    };
    image.src=artwork;
  }
  function wall(){
    if(!artwork)prepareWallpaper();
    return '<div class="na-wall"><img src="'+artwork+'" alt="'+t('星轨下，城市将醒。','A city waking beneath nine stars.','九つの星の下で目覚める街。')+'">'+
      '<div><strong>04:59　/　'+t('夜游纪念','After the Night Walk','夜の散歩の記念')+'</strong><a href="'+(wallpaperPNG||artwork)+'" download="Still-Awake-0459.'+(wallpaperPNG?'png':'svg')+'">'+icon('save')+t('下载壁纸','Save wallpaper','壁紙を保存')+' <span>'+(wallpaperPNG?'PNG':'SVG')+'</span></a></div></div>';
  }
  function render(){
    const focus=panel.contains(document.activeElement)?Array.from(panel.querySelectorAll('button,a')).indexOf(document.activeElement):-1;
    const scroll=panel.querySelector('.na-scroll')?.scrollTop || 0;
    const list=entries(), current=list.find(g=>g.id===detail);
    panel.innerHTML='<div class="na-top">'+
      (detail?'<button type="button" class="na-back" aria-label="'+t('返回','Back','戻る')+'">'+icon('back')+'</button>':'')+
      '<div><small>STILL AWAKE?　 /　 NIGHT LOG</small><h2 id="na-title">'+title()+'</h2></div>'+
      '<span class="na-score">'+icon('ledger')+total()+'</span>'+
      '<button type="button" class="na-close" aria-label="'+t('关闭','Close','閉じる')+'">'+icon('close')+'</button></div>'+
      '<div class="na-scroll">'+(current?rows(current):detail==='dawn'?wall():
        '<div class="na-grid">'+list.map(tile).join('')+'</div><h3 class="na-section">'+t('夜游奖励','Night rewards','夜のごほうび')+'</h3><div class="na-gifts">'+rewards.map(prize).join('')+'</div>')+
      '<p class="na-note">'+(limited?t('浏览器限制了存储，进度只在本页保留。','Storage unavailable. Progress lasts on this page only.','保存できないため、このページのみ有効です。'):t('进度仅保存在当前浏览器。','Progress is saved only in this browser.','進行状況はこのブラウザにのみ保存されます。'))+'</p></div>';
    panel.querySelector('.na-scroll').scrollTop=scroll;
    if(focus>=0)panel.querySelectorAll('button,a')[focus]?.focus({preventScroll:true});
  }
  function show(id=''){
    detail=id;
    render();
    panel.querySelector('.na-scroll').scrollTop=0;
    if(!panel.open)panel.showModal();
    const target=id?'.na-back':focusItem||'.na-close';
    panel.querySelector(target)?.focus();
  }
  function open(){
    dismiss();
    focusItem='';
    show();
  }
  window.nightAwards={open};
  panel.addEventListener('click',e=>{
    if(e.target===panel){
      const r=panel.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
      return;
    }
    const node=e.target.closest('button,a');
    if(!node)return;
    if(node.matches('a[download]'))return;
    if(node.matches('a')){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      panel.close();
      if(node.hasAttribute('data-shot')){
        e.preventDefault();
        document.querySelectorAll('#apexShots button')[Number(node.dataset.shot)]?.click();
      }else if(node.hash==='#worldline' && home){
        e.preventDefault();
        window.openWorldline();
      }
    }else if(node.matches('.na-close'))panel.close();
    else if(node.matches('.na-back'))show();
    else if(node.dataset.entry){
      focusItem='[data-entry="'+node.dataset.entry+'"]';
      show(node.dataset.entry);
    }else if(credits.has(node.dataset.prize)){
      const key='use.'+node.dataset.prize;
      if(node.dataset.prize==='dawn'){
        focusItem='[data-prize="dawn"]';
        show('dawn');
      }else{
        mark(key,!credits.has(key));
        sync();
      }
    }
  });
  document.addEventListener('click',e=>{if(e.target.closest('[data-awards-open]'))open();});
  document.addEventListener('close',announce,true);
  document.addEventListener('fullscreenchange',announce);
  document.addEventListener('visibilitychange',()=>{checkTime();announce();});
  document.addEventListener('night-language',buttons);
  document.addEventListener('night-reading',e=>{if(e.detail===gate)claim(['gate']);});
  document.addEventListener('night-film-complete',e=>claim(['film.'+e.detail?.id]));
  document.addEventListener('night-series-open',e=>claim(['series.'+e.detail?.key]));
  document.addEventListener('night-pass-write',e=>claim(legacy(e.detail?.key,e.detail?.data)));
  window.addEventListener('storage',e=>{
    if(e.key===null || e.key.startsWith(prefix) || e.key.startsWith(passport))restore();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)restore();});
  new MutationObserver(()=>{buttons();if(panel.open)render();}).observe(root,{attributes:true,attributeFilter:['lang']});
  const mast=document.querySelector('body[data-story] .mast');
  if(mast)new MutationObserver(buttons).observe(mast,{childList:true});
  if(document.body.dataset.story==='midnight'){
    new MutationObserver(checkLateShow).observe(document.querySelector('main'),{childList:true});
  }
  if(home){
    const art=document.getElementById('fullArt');
    art.addEventListener('load',checkShot);
    new MutationObserver(checkShot).observe(art,{attributes:true,attributeFilter:['src']});
    document.addEventListener('DOMContentLoaded',linkedShot,{once:true});
    setInterval(checkTime,60000);
  }
  restore();
})();
