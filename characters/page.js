// Still Awake? · Four character pages, one local passport
(() => {
  'use strict';
  const {people,films}=window.nightStories;
  const ids=Object.keys(people);
  const id=document.body.dataset.story, person=people[id];
  const $=s=>document.querySelector(s);
  const main=$('main'), top=$('.mast'), end=$('.end'), notice=$('.notice');
  const book=$('#passbook'), screen=$('#screen'), view=$('#view');
  const page=i=>'./'+i+'.html', asset=file=>'../assets/'+file;
  const actor=i=>cast.find(c=>c.id===people[i].actor);
  const who=i=>actor(i)[lang][0];
  const series=i=>'../index.html?series='+people[i].series+'#anime';
  const filmPage=f=>'../mad/'+window.nightMAD.path(f);
  const frame=n=>asset('stories/'+id+'-'+n+'.jpg');
  const cut=(f,n)=>asset('cuts/'+f+n+'.jpg');
  const movie=f=>asset(window.nightMAD.media(f));
  const pic=(src,alt='',cl='')=>`<img class="${cl}" src="${src}" alt="${alt}" loading="lazy">`;
  const stampKey='still-awake:passport:1', roomKey=stampKey+':'+id;
  let temporary=false, lang='zh', timer, controller;
  function read(key) {
    try {
      const v=JSON.parse(localStorage.getItem(key));
      if(v && typeof v==='object' && !Array.isArray(v))return v;
    } catch {temporary=true}
    return {};
  }
  function write(key,data) {
    try {localStorage.setItem(key,JSON.stringify(data))}catch{temporary=true}
    document.dispatchEvent(new CustomEvent('night-pass-write',{detail:{key,data}}));
  }
  function readBook(){
    const data=read(stampKey);
    const order=[...new Set(Array.isArray(data.order)?data.order.filter(i=>ids.includes(i)):[])];
    return {order,route:data.route==='reply'?'reply':'nazuna',line:/^[01]\.\d{6}$/.test(String(data.line))?String(data.line):''};
  }
  let pass=readBook(), state=read(roomKey);
  try {const saved=localStorage.getItem('night-lang');if(['zh','en','ja'].includes(saved))lang=saved}catch{}
  const t=(zh,en,ja)=>({zh,en,ja})[lang];
  const tr=arr=>t(...arr);
  const fmt=s=>[Math.floor(s/60),Math.floor(s%60)].map(x=>String(x).padStart(2,'0')).join(':');
  const unlocked=()=>pass.order.length===4;
  const localFilms=i=>Object.keys(films).filter(f=>films[f].owner===i);
  const playlist=()=>pass.order.flatMap(i=>i==='nazuna'?[pass.route,pass.route==='reply'?'nazuna':'reply']:[{kurisu:'summer',ichigo:'ichigo',cc:'cc'}[i]]);
  const nightTitle=()=>t('差一秒，八分钟','One Second Short of Eight Minutes','8分まで、あと1秒');
  const icons={
    star:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z',
    moon:'M20 15A9 9 0 0 1 9 3 9.5 9.5 0 1 0 20 15Z M17 3v6m-3-3h6',
    atom:'M2 12h5l3-9 4 18 3-9h5',
    blade:'M3 21l5-5m-4-4 8 8M7 15 18 4l4-2-2 5L10 17',
    seal:'m2 5 10 8L22 5 12 21Z M12 3v5m-2-2h4',
    film:'M3 4h18v16H3ZM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4',
    ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM15 5v2m0 4v2m0 4v2',
    close:'M5 5l14 14M5 19 19 5',play:'M7 4 20 12 7 20Z',
    heart:'M12 21 3.8 13C-2 7 6 0 12 6 18 0 26 7 20.2 13Z',
    art:'M2 4h20v16H2ZM2 17 9 10l5 5 3-3 5 5M16 8h.5',
    book:'M3 4q6-2 9 1 3-3 9-1v15q-6-2-9 1-3-3-9-1ZM12 5v15',
    check:'m4 12 5 5L20 6',lock:'M5 11h14v10H5Zm3 0V7a4 4 0 0 1 8 0v4m-4 4v2',
    expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5'
  };
  const icon=k=>`<svg class="si si-${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
  const close=()=>`<button data-close class="x" aria-label="${t('关闭','Close','閉じる')}">${icon('close')}</button>`;
  const nameplate=(i,cl='')=>`<a class="chip ${cl}" href="${page(i)}">${pic(asset(actor(i).images[actor(i).portrait||0]))}${who(i)}</a>`;
  const heading=(title,eyebrow='')=>`<div class="headrow">${icon('star')}<h2>${title}</h2>${eyebrow?'<span>'+eyebrow+'</span>':''}</div>`;

  function chrome(){
    document.documentElement.lang=t('zh-CN','en','ja');
    document.title=(person?who(id):nightTitle())+' · Still Awake?';
    document.documentElement.style.setProperty('--tone',person?.tone||'#ffb9de');
    top.innerHTML=`<div class="bar wrap">
      <a class="brand" href="../index.html#collection">${pic(asset('avatar.jpg'))} <span>${t('角色收藏','Favorites','推し')}</span></a>
      <nav aria-label="${t('切换角色','Characters','キャラクター')}">${ids.map(i=>`<a href="${page(i)}" ${id===i?'aria-current="page"':''}>${who(i)}</a>`).join('')}</nav>
      <div class="tools"><div class="languages">${['zh','en','ja'].map((l,i)=>`<button data-l="${l}" aria-pressed="${lang===l}" aria-label="${['中文','English','日本語'][i]}">${['中','EN','日'][i]}</button>`).join('')}</div>
      <button class="stamp-count" data-book></button></div></div>`;
    top.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{
      if (b.dataset.l===lang)return;
      lang=b.dataset.l;
      try {localStorage.setItem('night-lang',lang)}catch{}
      render();
    });
    end.innerHTML=`<div class="wrap"><a class="word" href="../index.html">Still Awake<span>?</span></a><span>by 往事却寻</span><a href="../copyright.html">${t('版权声明','Copyright','著作権について')}</a><a href="../index.html#mad">${t('MAD 放映室','MAD Theater','MAD シアター')}</a></div>`;
    updateProgress();
  }
  function updateProgress(){
    const count=$('.stamp-count');
    if(!count)return;
    count.innerHTML=icon('ticket')+`<span>${t('夜游护照','Passport','パスポート')}</span> ${pass.order.length}/4`;
    count.setAttribute('aria-label',t('夜游护照','Passport','パスポート')+' '+pass.order.length+'/4');
    count.classList.toggle('full',unlocked());
    const earned=$('#my-stamp');
    if(earned)earned.innerHTML=(pass.order.includes(id)?icon('check'):icon('ticket'))+tr(person.stamp)+' · '+
      (pass.order.includes(id)?t('已盖章','Stamped','取得済み'):t('获取提示','Show hint','ヒント'));
    if(book.open)passport();
  }
  function save(){write(roomKey,state)}
  function changeLine(value){
    if(!/^[01]\.\d{6}$/.test(String(value)))return;
    if(!temporary)pass=readBook();
    pass.line=String(value);write(stampKey,pass);
    const display=$('.hero-line');if(display)display.textContent=pass.line+' %';
  }
  function earn(first){
    save();
    if(!temporary)pass=readBook();
    if(pass.order.includes(id))return;
    if(id==='nazuna')pass.route=first==='reply'?'reply':'nazuna';
    pass.order.push(id);write(stampKey,pass);updateProgress();
    clearTimeout(timer);
    notice.hidden=false;
    notice.innerHTML=`<button data-book>${icon('ticket')} ${unlocked()?t('四枚印章集齐 · 打开夜场','All stamps collected · Open cinema','全スタンプ獲得 · 深夜上映へ'):tr(person.stamp)+t('印章已收集',' stamp collected','を獲得')+'　'+pass.order.length+'/4'}</button>`;
    timer=setTimeout(()=>notice.hidden=true,5500);
  }
  function passport(){
    const title=t('夜游护照','Night passport','夜のパスポート');
    book.setAttribute('aria-label',title);
    book.innerHTML=`<div class="modal-top">${heading(title)}${close()}</div>
      <div class="stamp-list">${ids.map(i=>`<a href="${page(i)}#explore" class="stamp ${pass.order.includes(i)?'signed':''}" style="--stamp:${people[i].tone}">
      <i>${icon(people[i].icon)}</i><div><strong>${who(i)} · ${tr(people[i].stamp)}</strong><small>${pass.order.includes(i)?t('已盖章','Stamped','取得済み'):tr(people[i].hint)}</small></div></a>`).join('')}</div>
      <div class="fine">${temporary?t('当前浏览器限制了存储，进度只保留到离开本页。','Storage is blocked. Progress lasts on this page only.','保存できないためこのページのみ有効です。'):t('进度只保存在这台设备的当前浏览器。','Progress stays in this browser on this device.','進行状況はこのブラウザにのみ保存されます。')}</div>
      <a class="solid" href="./midnight.html">${icon(unlocked()?'ticket':'lock')}${unlocked()?nightTitle():t('集齐四枚，解锁深夜场','Four stamps unlock the late show','4つ集めて深夜上映へ')}　${pass.order.length}/4</a>`;
    if(!book.open)book.showModal();
  }
  function bindDialog(box) {
    box.addEventListener('click',e=>{
      if(e.target===box){
        const r=box.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
      }
    });
    box.addEventListener('close',()=>{
      if(!box.open){stop(box);box.replaceChildren()}
    });
  }
  [book,view,screen].forEach(bindDialog);
  document.addEventListener('click',e=>{
    const a=e.target.closest('button,a');
    if(!a)return;
    if(a.hasAttribute('data-close'))a.closest('dialog').close();
    if(a.hasAttribute('data-book')){notice.hidden=true;passport()}
    if(a.dataset.movie)openFilm(a.dataset.movie,Number(a.dataset.sec)||0);
    if(a.dataset.art)photo(Number(a.dataset.art));
    if(a.closest('#passbook')&&a.tagName==='A')book.close();
  });
  document.addEventListener('night-reading',e=>{if(e.detail==='1.048596')changeLine(e.detail)});
  window.addEventListener('pageshow',e=>{if(e.persisted&&!temporary){pass=readBook();state=read(roomKey);prefs=read(albumKey);render()}});
  window.addEventListener('storage',e=>{
    if(e.key===albumKey&&person){prefs=read(albumKey);if(view.open)view.close();landmark()}
    if(e.key===stampKey){
      const hadAll=unlocked();pass=readBook();updateProgress();
      if(!person&&hadAll!==unlocked())render();
    }
    if(e.key===roomKey&&person){state=read(roomKey);if(!document.querySelector('dialog[open]'))content()}
  });

  // A chapter opens paused. Closing it also cancels any outstanding download.
  function stop(box){
    const player=box.querySelector('video');
    if(player){player.session?.destroy();player.pause();player.removeAttribute('src');player.load()}
  }
  function openFilm(f,sec=0){
    const data=films[f];if(!data)return;
    const title=tr(data.title),mark=sec?' · '+fmt(sec):'';
    const n=data.points.findIndex(([s])=>Math.abs(s-sec)<.05);
    const poster=n<0?asset('mad/'+f+'.jpg'):cut(f,n);
    stop(screen);screen.setAttribute('aria-label',title);
    screen.innerHTML=`<div class="modal-top"><h2>${title}${mark}</h2>${close()}</div>
      <video playsinline controls preload="metadata" poster="${poster}" aria-label="${title}"></video>
      <div class="subline"><span>by 往事却寻</span><a href="${filmPage(f)}">${t('独立播放页','Theater page','専用ページ')}</a></div>`;
    const player=screen.querySelector('video');
    if(sec)player.addEventListener('loadedmetadata',()=>{
      if(screen.open)player.currentTime=Math.min(sec,Math.max(0,player.duration-.1));
    },{once:true});
    player.addEventListener('error',()=>{
      if(screen.open&&player.hasAttribute('src'))screen.querySelector('.subline span').textContent=t('加载失败，请尝试独立播放页','Try the theater page instead','専用ページでお試しください');
    });
    if(!screen.open)screen.showModal();
    player.src=movie(f);
    player.session=window.nightPlayer.attach(player,{id:f,explicit:sec>0,lang,theater:false});
  }
  // The shared album stores pairs of stable IDs only. Never store user-provided URLs.
  const albumKey='still-awake:stills:1';
  let prefs=read(albumKey);
  const masked=(n,i=id)=>prefs.protect!==false&&window.atlas.secret(i,n);
  function saved(){
    const clean=new Map();
    for(const entry of Array.isArray(prefs.saved)?prefs.saved:[]){
      if(!Array.isArray(entry))continue;
      const [i,n]=entry;
      if(ids.includes(i)&&Number.isInteger(n)&&window.storyFrames[i][n-1])clean.set(i+'-'+n,[i,n]);
    }
    return [...clean.values()];
  }
  const isCollected=(n,i=id)=>saved().some(([owner,num])=>owner===i&&num===n);
  function collect(n,i=id){
    if(!ids.includes(i)||!Number.isInteger(n)||!window.storyFrames[i][n-1]||masked(n,i))return false;
    if(!temporary)prefs=read(albumKey);
    const stored=isCollected(n,i);
    prefs.saved=stored?saved().filter(([owner,num])=>owner!==i||num!==n):[[i,n],...saved()];
    write(albumKey,prefs);
    return !stored;
  }
  function hero(){
    const n=state.hero;
    return window.characterAtlas[id].looks.some(r=>r[0]===n)&&!masked(n)?n:window.atlas.home(id,prefs.protect!==false);
  }
  function chooseHero(n){
    state.hero=n;save();
    main.querySelector('.still').src=frame(hero());
    main.querySelector('.fullhero').dataset.art=hero();
  }
  function still(i,n){
    const r=window.storyFrames[i][n-1];
    return {n,i,src:asset('stories/'+i+'-'+n+'.jpg'),title:tr(r.title),note:r.source||tr(r.note)};
  }
  function images(){
    const gallery=actor(id).images.map((file,i)=>({
      title:who(id)+' · '+t('插画','Artwork','イラスト')+' '+(i+1),src:asset(file),cover:file
    }));
    // Preserve gaps in the original still IDs. map skips retired frames, and cover IDs follow the last still.
    return window.storyFrames[id].map((_,i)=>still(id,i+1)).concat(gallery);
  }
  function photo(n,subset){
    const all=images(), rows=subset?subset.map(i=>all[i-1]):all;
    const item=rows[n-1], list=rows.filter(r=>r&&(r.cover||!masked(r.n)));
    if(list.includes(item))openList(list,list.indexOf(item));
  }
  function openSaved(pairs,k){openList(pairs.map(([i,n])=>still(i,n)),k)}
  function openList(list,position){
    if(!list.length)return;
    view.innerHTML=`<div class="modal-top"><h2 aria-live="polite"></h2>${close()}</div>
      <img class="photo"><div class="photo-caption"></div><div class="subline">
      <button class="prev">${t('上一张','Previous','前の一枚')}</button><span></span><button class="next">${t('下一张','Next','次の一枚')}</button></div>`;
    const large=view.querySelector('.photo'),caption=view.querySelector('.photo-caption');
    function show(k){
      position=(k+list.length)%list.length;
      const item=list[position];
      view.setAttribute('aria-label',item.title);
      large.src=item.src;large.alt=item.title;
      view.querySelector('h2').textContent=item.title;
      view.querySelector('.subline span').textContent=(position+1)+' / '+list.length;
      if(item.cover){
        caption.innerHTML=`<a class="solid" href="../index.html?cover=${encodeURIComponent(item.cover)}#home">${t('设为首页封面','Use as home cover','ホームの表紙にする')}</a>`;
      }else{
        caption.innerHTML=`<p>${item.note}</p><button class="at-btn" data-collect></button>`;
        const btn=caption.querySelector('button');
        const mark=()=>{
          const yes=isCollected(item.n,item.i);
          btn.setAttribute('aria-pressed',yes);
          btn.innerHTML=icon('heart')+(yes?t('已收藏','Saved','保存済み'):t('收藏此帧','Save still','この場面を保存'));
        };
        mark();
        btn.onclick=()=>{collect(item.n,item.i);mark()};
      }
    }
    view.querySelector('.prev').onclick=()=>show(position-1);
    view.querySelector('.next').onclick=()=>show(position+1);
    view.querySelector('.subline').hidden=list.length<2;
    show(position);
    if(!view.open)view.showModal();
  }
  view.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();view.querySelector(e.key==='ArrowRight'?'.next':'.prev').click();
    }
  });
  function cuts(f){
    const film=films[f];
    return `<article class="cutblock"><div class="cutintro"><button class="posterplay" data-movie="${f}" aria-label="${t('播放','Watch ','再生 ')+tr(film.title)}">${pic(asset('mad/'+f+'.jpg'))}${icon('play')}</button>
      <div><span class="meta">${film.time}${film.bilingual?' · '+t('中日字幕','ZH / JA','日中字幕'):''}</span><h3>${tr(film.title)}</h3><small>by 往事却寻</small>
      <p>${tr(film.note)}</p><a class="subtle" href="${filmPage(f)}">${icon('film')} ${t('独立播放页','Theater page','専用ページ')}</a></div></div>
      <div class="filmstrip">${film.points.map(([sec,...labels],n)=>`<button data-movie="${f}" data-sec="${sec}">${pic(cut(f,n))}<span><time>${fmt(sec)}</time> ${tr(labels)}</span></button>`).join('')}</div></article>`;
  }
  let selectedFacet=0;
  function bio(){
    const [label,value]=person.detail;
    const alias=t(person.reading,person.original,id==='cc'?person.reading:person.name);
    const facts=[
      [t('身份','Role','肩書き'),tr(person.role)],
      [t('日语声优','Japanese voice','声優'),tr(person.voice)],
      [tr(label),tr(value)],
      [t('关联人物','Key characters','関連人物'),person.ties.map(tr).join('　·　')]
    ];
    const available=person.facets.filter(([n])=>!masked(n));
    if(!available[selectedFacet])selectedFacet=0;
    const [n,,story]=available[selectedFacet];
    const alt=tr(window.storyFrames[id][n-1].title);
    return `<div class="bio">
      <article class="bio-main">
        <div class="bio-id"><h3>${who(id)}</h3><span>${alias}</span></div>
        <p>${tr(person.about)}</p>
        <dl>${facts.map(([key,val])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>
        <div class="bio-links"><a class="solid" href="${series(id)}">${icon('book')}${t('在收藏馆看全系列','Full series on the shelf','全シリーズを見る')}</a>
        <a class="subtle" target="_blank" rel="noopener noreferrer" href="${person.source}">${t('官方资料','Official profiles','公式資料')}</a></div>
      </article>
      <section class="bio-scenes" aria-label="${t('角色侧写','Character sketches','人物スケッチ')}">
        <button class="bio-pic" data-art="${n}">${pic(frame(n),alt)}${icon('expand')}</button>
        <div class="bio-choices" role="group" aria-label="${t('切换片段','Choose a scene','場面を選ぶ')}">
        ${available.map(([,title],i)=>`<button type="button" aria-controls="bio-text" aria-pressed="${i===selectedFacet}">${tr(title)}</button>`).join('')}</div>
        <p id="bio-text" aria-live="polite" aria-atomic="true">${tr(story)}</p>
      </section>
    </div>`;
  }
  function bindBio(area){
    const image=area.querySelector('.bio-pic');
    const choices=area.querySelectorAll('.bio-choices button');
    choices.forEach((button,i)=>{
      button.onclick=()=>{
        if(selectedFacet===i)return;
        selectedFacet=i;
        const [n,,story]=person.facets.filter(([n])=>!masked(n))[i];
        image.dataset.art=n;
        image.querySelector('img').src=frame(n);
        image.querySelector('img').alt=tr(window.storyFrames[id][n-1].title);
        choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
        area.querySelector('#bio-text').textContent=tr(story);
      };
      button.onkeydown=e=>{
        const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(!step)return;
        e.preventDefault();
        const next=choices[(i+choices.length+step)%choices.length];
        next.focus({preventScroll:true});
        next.click();
      };
    });
  }
  function gallery(){
    const list=images(),count=window.storyFrames[id].length;
    const groups=[[0,count,t('动画原帧','Anime stills','アニメの場面')]];
    groups.push([count,list.length,t('首页插画','Cover art','表紙イラスト')]);
    return `<div class="at-row"><a href="#saved" class="at-btn">${icon('heart')}${t('我的收藏','My album','お気に入り')} · ${saved().length}</a>
      <span class="at-hidden">${t('点开原帧即可收藏','Open a still to save it','画像を開いて保存')}</span></div>`+
      groups.map(([a,b,title])=>`<section class="gallery-group"><h3>${title}</h3><div class="gallery">${list.slice(a,b).map((item,i)=>{
        if(!item.cover&&masked(item.n))return '';
        return `<button data-art="${a+i+1}">${pic(item.src,item.title)}${icon(!item.cover&&isCollected(item.n)?'heart':'expand')}</button>`;
      }).join('')}</div></section>`).join('');
  }
  function memories(){
    if([4,5,6].every(n=>masked(n)))return `<div class="at-empty">${icon('lock')}<p>${t('三段回忆涉及结局。关闭上方的剧透保护后可查看。','All three memories touch on the ending. Switch off the spoiler guard above to see them.','3つの思い出は結末に触れます。上のネタバレ防止をオフにして表示できます。')}</p><a class="at-btn" href="#gallery">${t('先看画廊','Browse the gallery','ギャラリーを見る')}</a></div>`;
    return `<div class="memories">${window.storyFrames[id].slice(3,6).map((m,n)=>masked(n+4)?`<article class="at-empty">${icon('lock')}<p>${t('关闭剧透保护后查看','Disable protection to view','ネタバレ防止をオフにして表示')}</p></article>`:`<article>
      <button data-art="${n+4}">${pic(frame(n+4),tr(m.title))}${icon('expand')}</button>
      <h3>${tr(m.title)}</h3><p>${tr(m.note)}</p></article>`).join('')}</div>`;
  }
  function tabNames(){
    return {journey:tr(window.characterAtlas[id].title),explore:tr(person.room),atlas:t('人物志','Character atlas','人物録'),profile:t('角色档案','Profile','プロフィール'),gallery:t('画廊','Gallery','ギャラリー'),
      memories:t('回忆','Memories','思い出'),mad:t('MAD 分镜','MAD cuts','MAD カット'),secrets:t('秘密','Secrets','秘密')};
  }
  function secrets(){
    const found=pass.order.includes(id);
    const more={
      nazuna:t('凌晨零点到五点，抬头找找「云上」。白天也可以预览。','Look above the map between midnight and 5 am, or preview it during the day.','午前0時から5時まで「雲の上」が開く。昼間もプレビューできる。'),
      kurisu:t('试试三封不同的 D-Mail。实验记录里还藏着一个熟悉的仪表。','Send all three messages. There is a familiar meter in the lab.','3種類のメールを送る。研究所には見覚えのあるメーターも。'),
      ichigo:t('在形态时间轴中收齐三把刀，就能打开最后的月牙天冲。','Collect three blades on the timeline to reveal the Final Getsuga Tensho.','年表で3本の刀を集めると、最後の月牙天衝が開く。'),
      cc:t('签下契约，再翻开三段记忆，看看最后的天空。','Seal the contract, then turn over three memories to reveal the sky.','契約を結び、3枚の記憶を裏返すと最後の空が開く。')
    };
    return `<div class="secret-box"><div class="seal-art">${icon(person.icon)}</div><div><h3>${tr(person.stamp)} · ${found?t('已盖章','Stamped','取得済み'):t('待收集','Not yet stamped','未取得')}</h3>
      <p>${tr(person.hint)} ${more[id]}</p><div class="bio-links"><a href="#explore" class="solid">${tr(person.room)}</a><button class="subtle" data-book>${icon('ticket')}${t('查看护照','Passport','パスポート')}</button></div></div></div>`;
  }
  function landmark(){
    const c=actor(id),[film,n]=person.feature,[sec,...moment]=films[film].points[n];
    const code=person.name===who(id)?c.ja[0]:person.name;
    main.innerHTML=`<section class="intro">
      <img class="still" src="${frame(hero())}" alt="" fetchpriority="high">
      <div class="wrap hero-wrap">
        <div class="hero-copy"><div class="overtitle">${icon('star')}${c[lang][1]}</div>
        <h1>${who(id)}</h1><div class="roman">${id==='cc'?'CODE GEASS':code}</div>
        <p>${tr(person.phrase)}</p>
        <div class="hero-actions"><a class="solid" href="#journey">${icon(person.icon)}${tr(window.characterAtlas[id].title)}</a>
        <a class="ghost" href="#profile">${icon('book')}${t('角色档案','Profile','プロフィール')}</a></div></div>
        <button class="favcut" data-movie="${film}" data-sec="${sec}">
          <span class="favimage">${pic(cut(film,n))}${icon('play')}</span>
          <span class="favtext"><strong>${icon('heart')}${t('偏爱的一帧','Favorite frame','好きな一瞬')}</strong>
          <span>${tr(moment)} · <time>${fmt(sec)}</time></span></span>
        </button>
        <button class="fullhero" data-art="${hero()}" aria-label="${t('查看原图','View still','画像を開く')}">${icon('expand')}</button>
      </div></section>
      <div class="wrap">
      <nav class="sections" aria-label="${t('角色页目录','Explore','ページ内メニュー')}">${Object.entries(tabNames()).map(([k,label])=>`<a href="#${k}">${label}</a>`).join('')}</nav>
      <section class="pane" aria-labelledby="pane-title"><div class="pane-head"><div class="headrow">${icon('star')}<h2 id="pane-title"></h2></div><div class="at-tools"><button id="protection"></button><button data-book id="my-stamp"></button></div></div>
      <div id="inside"></div></section>
      <div class="ribbon"><a href="${series(id)}">${icon('book')}${t('动漫收藏馆','Anime shelf','アニメ棚')} · ${c[lang][1]}</a>
      <button class="subtle" data-book>${icon('ticket')}${t('夜游护照','Night passport','夜のパスポート')} <span class="hero-line">${pass.line?pass.line+' %':''}</span></button></div>
      </div>`;
    const protect=$('#protection');
    protect.setAttribute('aria-pressed',String(prefs.protect!==false));
    protect.innerHTML=icon('lock')+t('剧透保护','Spoiler guard','ネタバレ防止')+' · '+(prefs.protect!==false?t('开','ON','オン'):t('关','OFF','オフ'));
    protect.onclick=()=>{
      if(!temporary)prefs=read(albumKey);
      prefs.protect=prefs.protect===false;
      write(albumKey,prefs);
      landmark();
      $('#protection').focus({preventScroll:true});
    };
    main.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      if(location.hash!==a.hash){history.pushState(null,'',a.hash);content()}
      $('.sections').scrollIntoView({block:'start'});
    });
    content();
  }
  function content(){
    controller?.abort();controller=new AbortController();
    const key=location.hash.slice(1);
    const names=tabNames(), which=window.atlas.sections.includes(key)?'atlas':Object.hasOwn(names,key)?key:'journey';
    const area=$('#inside');area.replaceChildren();
    document.querySelectorAll('.sections a').forEach(a=>{
      if(a.hash==='#'+which)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
    });
    $('#pane-title').textContent=names[which];updateProgress();
    const draw={profile:bio,gallery,memories,mad:()=>localFilms(id).map(cuts).join(''),secrets};
    const spoilerFree=prefs.protect!==false;
    const ctx={area,id,t,lang,state,save,frame,photo,signal:controller.signal,spoilerFree,collect,isCollected,changeLine};
    if(which==='journey'){
      window.journeys[id](ctx);
      // A modal can change the album while a choice is still pending. Keep that choice intact.
      view.addEventListener('close',()=>{
        for(const button of area.querySelectorAll('[data-scene]')){
          const yes=isCollected(Number(button.dataset.scene));
          button.setAttribute('aria-pressed',String(yes));
          const label=button.querySelector('[data-scene-label]');
          if(label)label.textContent=yes?t('已收藏','Saved','保存済み'):
            id==='nazuna'?t('收藏剧照','Save still','場面を保存'):t('收藏这帧','Save still','この一枚を保存');
        }
      },{signal:controller.signal});
    }else if(which==='atlas'){
      window.atlas.render({...ctx,section:key,who,people,icon,saved,openSaved,masked,chooseHero,hero});
    }else if(spoilerFree&&which==='explore'&&['cc','ichigo'].includes(id)){
      area.innerHTML=`<div class="at-empty">${icon('lock')}<h3>${tr(person.room)}</h3><p>${t('这个章节包含后期剧情。关闭上方的剧透保护即可进入。','Later story moments appear here. Switch off the spoiler guard above to enter.','物語の後半に触れます。上のネタバレ防止をオフにして開いてください。')}</p><a class="at-btn" href="#journey">${names.journey}</a></div>`;
    }else if(which==='explore'){
      window.rooms[id]({area,t,lang,state,save,earn,frame,photo,openFilm,signal:controller.signal,
        worldline:()=>window.openWorldline(),setLine:changeLine});
    }else{
      area.innerHTML=draw[which]();
      if(which==='profile'){
        bindBio(area);
        area.querySelector('.bio-links').insertAdjacentHTML('beforeend',`<a class="at-btn" href="#atlas">${names.atlas}</a>`);
      }
      if(which==='gallery')view.addEventListener('close',()=>area.innerHTML=gallery(),{signal:controller.signal});
    }
  }
  window.addEventListener('hashchange',()=>{
    if(!person)return;
    content();
    if(location.hash&&location.hash!=='#worldline')$('.sections').scrollIntoView({block:'start'});
  });

  function cinema(){
    stop(main);
    if(!unlocked()){
      main.innerHTML=`<section class="wrap cinema locked">
        <div class="overtitle">${icon('lock')}${t('隐藏放映室','Secret cinema','秘密の上映室')}</div>
        <h1>${nightTitle()}</h1>
        <p>${t('从四个角色页各带回一枚印章，今晚的放映顺序就由你决定。','Collect a stamp on each page. The order you choose sets tonight’s program.','4人のページでスタンプを集めよう。巡った順番が今夜の上映順になる。')}</p>
        <div class="locked-links">${ids.map(i=>nameplate(i,pass.order.includes(i)?'lit':'')).join('')}</div>
        <button class="solid" data-book>${icon('ticket')}${t('查看护照','Open passport','パスポート')}　${pass.order.length}/4</button></section>`;
      return;
    }
    const order=playlist();
    main.innerHTML=`<section class="wrap cinema">
      <div class="overtitle">${icon('ticket')}${t('深夜特别场','Late screening','深夜特別上映')}　/　07:59</div>
      <h1>${nightTitle()}</h1>
      <div class="program"><div><video id="reel" controls playsinline preload="none"></video>
        <div class="subline"><strong id="playing"></strong><label><input id="continuous" type="checkbox" checked> ${t('连播','Play next','連続再生')}</label></div></div>
        <div class="queue">${order.map((f,i)=>`<button data-play="${i}">${pic(asset('mad/'+f+'.jpg'))}<span>${tr(films[f].title)}<small>${who(films[f].owner)}</small></span><time>${films[f].time}</time></button>`).join('')}</div></div>
      <div class="paper"><div><div class="serial">STILL AWAKE?　/　${pass.order.map(i=>ids.indexOf(i)+1).join('')}${pass.route==='reply'?'B':'A'}　/　${pass.line||'1.048596'}%</div>
      <h2>${nightTitle()}</h2>
      <div class="ticket-route">${pass.order.map(i=>`<a href="${page(i)}">${icon(people[i].icon)}${who(i)}</a>`).join('')}</div>
      <div class="serial">${order.map(f=>tr(films[f].title)).join('　/　')}</div></div>
      <div class="tear"><div class="barcode"></div>07:59　·　hym.H&amp;h
      <button id="print">${t('打印票根','Print ticket','印刷')}</button></div></div>
      </section>`;
    const video=$('#reel'),queue=Array.from(document.querySelectorAll('.queue button'));
    let active=0;
    function queueFilm(n,play){
      active=n;
      const f=order[n],title=tr(films[f].title);
      queue.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      video.session?.destroy();
      video.poster=asset('mad/'+f+'.jpg');video.src=movie(f);
      video.session=window.nightPlayer.attach(video,{id:f,lang,theater:false});
      video.setAttribute('aria-label',title);
      $('#playing').innerHTML=`<a href="${filmPage(f)}">${title}</a> · <a href="${series(films[f].owner)}">${actor(films[f].owner)[lang][1]}</a>`;
      if(play)video.play().catch(()=>{});
    }
    queue.forEach((b,i)=>b.onclick=()=>queueFilm(i,true));
    video.addEventListener('ended',()=>{
      if($('#continuous').checked&&active<order.length-1)queueFilm(active+1,true)
    });
    $('#print').onclick=()=>window.print();
    queueFilm(0,false);
  }
  function render(){
    chrome();
    if(person)landmark();else cinema();
  }
  window.addEventListener('pagehide',()=>{
    if(screen.open){stop(screen);screen.close()}
    $('#reel')?.pause();
  });
  render();
  if(person&&location.hash&&location.hash!=='#worldline')$('.sections').scrollIntoView({block:'start'});
})();
