// Still Awake? · Game sections, media controls and settings
// Extra sections use the same language, image viewer and theme as the cover.
(() => {
  const root = document.documentElement;
  const all = selector => [...document.querySelectorAll(selector)];
  const setLabel = (button, label) => {
    button.setAttribute('aria-label',label);
    button.title = label;
  };
  const pressed = (key, value) => all('[data-'+key+']').forEach(b => {
    b.setAttribute('aria-pressed',String(b.dataset[key] === value));
  });
  const pad = number => String(number).padStart(2,'0');
  const safe = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const expand = '<svg aria-hidden="true"><use href="#expand"/></svg>';

  let mode = 'auto';
  try {
    const pref = localStorage.getItem('night-mode');
    if (['auto','night','day'].includes(pref)) mode = pref;
  } catch {}
  function lighting() {
    const hour = new Date().getHours();
    const enabled = mode === 'night' || (mode === 'auto' && (hour >= 22 || hour < 6));
    root.dataset.night = enabled ? 'on' : 'off';
    setLabel($('#moonBtn'),t('深夜模式','Midnight mode','深夜モード')+' · '+
      (enabled ? t('开启','On','オン') : t('关闭','Off','オフ')));
    pressed('mode',mode);
  }
  setInterval(lighting,30000);
  document.addEventListener('visibilitychange',lighting);
  const menu = $('#navBtn'), moon = $('#moonBtn');
  function popover(toggle) {
    $('#night-choice').hidden = toggle !== moon;
    $('#navigation').classList.toggle('is-open',toggle === menu);
    for (const b of [menu,moon]) b.setAttribute('aria-expanded',String(toggle === b));
  }
  for (const b of [moon,menu]) b.addEventListener('click', () => popover(b.ariaExpanded === 'true' ? null : b));
  document.addEventListener('click',e => {
    if (!e.target.closest('.day-controls,#navBtn')) popover(null);
  });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape') {
      const b = [moon,menu].find(b => b.ariaExpanded === 'true');
      if (b) { popover(null); b.focus(); }
    }
  });
  window.addEventListener('resize',() => {
    if (getComputedStyle(menu).display === 'none' && menu.ariaExpanded === 'true') popover(null);
  });
  all('[data-mode]').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    try {localStorage.setItem('night-mode',mode);} catch {}
    lighting();
  }));
  $('.clock').addEventListener('click', () => { popover(null); window.openWorldline(); });

  // Photos are historical snapshots. The home badges keep their season labels.
  function album(id, items) {
    return {
      id, images:items.map(row => 'shots/'+row[0]),
      labels:items.map(([,zh,en,ja]) => ({zh,en,ja}))
    };
  }
  const apex = album('apex',[
    ['apex-543.webp',['S29 Split 1 · 第一次摸猎 #543','探路者 · 16,414 RP'],
      ['S29 Split 1 · First Predator #543','Pathfinder · 16,414 RP'],['S29 スプリット1 · 初プレデター #543','パスファインダー · 16,414 RP']],
    ['apex-367.jpg',['S30 最高排名 · 猎杀者 #367','NEEW-TYPE · 44,125 RP'],
      ['S30 peak · Predator #367','NEEW-TYPE · 44,125 RP'],['S30 最高順位 · プレデター #367','NEEW-TYPE · 44,125 RP']],
    ['apex-505.jpg',['S30 Split 1 保猎结算 · 猎杀者 #505','396 场 · 80 胜 · 1,220 击杀 · K/D 2.84'],
      ['S30 Split 1 final rank · Predator #505','396 games · 80 wins · 1,220 kills · 2.84 K/D'],
      ['S30 スプリット1 最終順位 · プレデター #505','396試合 · 80勝 · 1,220キル · K/D 2.84']],
    ['apex-573.webp',['S31 Split 2 · 摸猎 #573'],
      ['S31 Split 2 · Predator #573'],['S31 スプリット2 · プレデター #573']]
  ]);
  function rankPhotos(parent, group, tags, note, seasons=[]) {
    const el = $(parent);
    el.innerHTML = '<p>'+note+'</p><div>'+group.images.map((file,i) =>
      '<button aria-haspopup="dialog"><img loading="lazy" src="'+path(file)+'" alt="">'+(seasons[i]?'<small>'+seasons[i]+'</small>':'')+(tags[i]?'<span>'+tags[i]+'</span>':'')+expand+'</button>'
    ).join('')+'</div>';
    el.querySelectorAll('button').forEach((b,i) => {
      if (seasons[i]) b.setAttribute('aria-label',seasons[i]+' · '+t('查看排名','View rank','順位を見る'));
      else setLabel(b,group.labels[i][lang].join(' · '));
      b.addEventListener('click',() => openArt(group,i));
    });
  }
  function renderRank() {
    rankPhotos('#apexShots',apex,[],'S30 · '+t('396 场 · 80 胜 · 1,220 击杀','396 games · 80 wins · 1,220 kills','396試合 · 80勝 · 1,220キル')+' · K/D 2.84',['S29 · SP1','S30','S30 · SP1','S31 · SP2']);
    const siege = album('siege',[
      ['r6-original.png',['Y9S3 Twin Shells · Champion #5488','56 胜 5 负 · 胜率 92% · K/D 2.0'],
       ['Y9S3 Twin Shells · Champion #5488','56W 5L · 92% win rate · 2.0 K/D'],
       ['Y9S3 Twin Shells · Champion #5488','56勝5敗 · 勝率 92% · K/D 2.0']]
    ]);
    rankPhotos('#siegeShots',siege,['Y9S3 · #5488'],siege.labels[0][lang][1]);
  }

  const cinema = $('#cinema'), video = $('#player');
  let activeFilm = 0;
  function playFilm(i) {
    activeFilm = i;
    const clip = clips[i];
    const name = clip.operator + ' · ' + clip.map;
    $('#filmName').textContent = name;
    video.poster = path('clips/'+clip.poster);
    video.src = path('clips/'+clip.video);
    video.setAttribute('aria-label',name);
    if (!cinema.open) cinema.showModal();
    video.play().catch(() => {}); // Native controls stay available if playback is blocked.
  }
  $('#stopFilm').onclick = () => cinema.close();
  $('#nextFilm').onclick = () => playFilm((activeFilm+1)%clips.length);
  cinema.addEventListener('click',e => { if (e.target === cinema) cinema.close(); });
  cinema.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
  function renderClips() {
    $('#clips').innerHTML = clips.map(clip =>
      '<button aria-haspopup="dialog"><span class="frame"><img loading="lazy" src="'+path('clips/'+clip.poster)+'" alt="">'+
      '<span class="play-icon"><svg viewBox="0 0 24 24"><path d="M7 4L20 12L7 20Z" fill="currentColor" stroke="none"/></svg></span>'+
      '<small>'+clip.tag+'</small><time>0:'+pad(Math.round(clip.duration))+'</time></span>'+
      '<span class="film-map">'+clip.operator+' · '+clip.map+'</span></button>'
    ).join('');
    all('#clips button').forEach((b,i) => b.onclick = () => playFilm(i));
  }

  const equipment = album('runner',[
    ['ghostrunner.webp',['幽灵行者','hym.H&h'],['Ghostrunner','hym.H&h'],['ゴーストランナー','hym.H&h']],
    ['swords.webp',['长剑','36 / 36'],['Swords','36 / 36'],['刀','36 / 36']],
    ['gloves.webp',['手套','18 / 18'],['Gloves','18 / 18'],['グローブ','18 / 18']],
    ['relics.webp',['遗物与音频日志','35 / 35 · 7 / 7'],['Artifacts & logs','35 / 35 · 7 / 7'],['遺物・音声ログ','35 / 35 · 7 / 7']],
    ['upgrades.webp',['升级方案','能量 +3'],['Upgrades','Energy +3'],['アップグレード','エネルギー +3']]
  ]);
  const recordBtn = $('.record-toggle');
  let campaign = 'normal';
  recordBtn.onclick = () => {
    const ledger = $('#ledger');
    ledger.hidden = !ledger.hidden;
    recordBtn.setAttribute('aria-expanded',String(!ledger.hidden));
  };
  function renderRecords() {
    pressed('run',campaign);
    $('#ledger tbody').innerHTML = runs[campaign].map(([zh,en,ja,time,deaths],i) =>
      '<tr><td>'+pad(i+1)+'</td><th scope="row">'+t(zh,en,ja)+'</th><td>'+time+'</td><td class="'+(deaths===0?'flawless':'')+'">'+deaths+'</td></tr>'
    ).join('');
  }
  all('[data-run]').forEach(b => b.onclick = () => {campaign = b.dataset.run; renderRecords();});
  $('#run-art').onclick = () => openArt(equipment,0);
  function renderArmory() {
    setLabel($('#run-art'),equipment.labels[0][lang][0]);
    $('#armory').innerHTML = equipment.images.slice(1).map((file,i) => {
      const [title,count] = equipment.labels[i+1][lang];
      return '<button><span><img loading="lazy" src="'+path(file)+'" alt="">'+expand+'</span><strong>'+title+'</strong><small>'+count+'</small></button>';
    }).join('');
    all('#armory button').forEach((b,i) => b.onclick = () => openArt(equipment,i+1));
  }

  const six = (file,zh,en,ja) => [file+'.webp',[zh,'命之座 · 6 / 6'],[en,'Constellation · 6 / 6'],[ja,'命ノ星座 · 6 / 6']];
  const teyvat = album('teyvat',[
    ['vesna-r5.webp',['薇斯纳 · 蝶变','精炼 5 阶 · Lv.90 · 暴击伤害 44.1%'],['Vesna · Signature sword','R5 · Lv.90 · 44.1% CRIT DMG'],['ヴェスナ · 片手剣','精錬ランク5 · Lv.90 · 会心ダメージ 44.1%']],
    ['team.webp',['璃月暮色 · 我的队伍','奥黛塔、安娜斯塔夏、沃雅妮莎与薇斯纳'],['Sunset in Liyue','My party · Lv.90 / 90 / 90 / 100'],['璃月の夕暮れ','パーティ編成 · Lv.90 / 90 / 90 / 100']],
    ['december.webp',['幽境危战 · 95 秒','2026.12 · 难度 VI · 36 + 42 + 17 秒'],['Stygian Onslaught · 95 s','2026.12 · Difficulty VI · 36 + 42 + 17 s'],['幽境の激戦 · 95秒','2026.12 · 難易度 VI · 36 + 42 + 17秒']],
    ['vesna-stats.webp',['薇斯纳 · Lv.100','攻击力 2,848 · 元素精通 163 · 好感度 10'],['Vesna · Lv.100','2,848 ATK · 163 EM · Friendship 10'],['ヴェスナ · Lv.100','攻撃力 2,848 · 元素熟知 163 · 好感度 10']],
    six('vesna-c6','薇斯纳','Vesna','ヴェスナ'),
    six('columbina','哥伦比娅','Columbina','コロンビーナ'),
    six('nicole','尼可','Nicole','ニコ'),
    six('citlali','茜特菈莉','Citlali','シトラリ'),
    six('nefer','奈芙尔','Nefer','ネフェル')
  ]);
  const shotStage = $('#shotStage');
  let slide = 0;
  function showShot(n) {
    slide = n;
    const [title,note] = teyvat.labels[n][lang];
    $('#shotTitle').textContent = title;
    $('#shotNote').textContent = note;
    $('#shotNumber').textContent = pad(n+1)+' / '+pad(teyvat.images.length);
    const image = $('#shotStage img');
    image.src = path(teyvat.images[n]);
    image.alt = title;
    setLabel(shotStage,t('放大','Enlarge','拡大')+' · '+title);
    all('#shotStrip button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===n)));
  }
  teyvat.onView = showShot;
  shotStage.onclick = () => openArt(teyvat,slide);
  function renderShots() {
    $('#shotStrip').innerHTML = teyvat.images.map(file =>
      '<button><img loading="lazy" src="'+path(file)+'" alt=""></button>'
    ).join('');
    all('#shotStrip button').forEach((b,i) => {
      setLabel(b,teyvat.labels[i][lang][0]);
      b.onclick = () => showShot(i);
    });
    showShot(slide);
  }

  let sort = 'picks', expanded = false, seriesIndex = 0;
  const catalog = $('#seriesViewer');
  const shelfOrder = () => sort === 'year' ? [...picks].sort((a,b) => b.year-a.year) : picks;
  const workCount = n => t(n+' 部作品',n+(n===1?' title':' titles'),n+'作品');
  const mediaLabels = {
    tv:['TV 动画','TV series','TVアニメ'], film:['剧场版','Film','劇場版'],
    ova:['OVA','OVA','OVA'], oad:['OAD','OAD','OAD'], special:['特别篇','Special','特別編'],
    recap:['总集篇','Compilation','総集編'], spin:['外传','Related','外伝'],
    next:['制作中','Announced','制作決定']
  };
  function entryCard(entry) {
    const label = t(...mediaLabels[entry.kind]);
    const name = safe(entry[lang]);
    const date = entry.year || t('未定','TBA','未定');
    const src = path('anime/'+entry.file);
    const art = '<img loading="lazy" src="'+src+'" alt="">';
    const external = entry.link.includes('bgm.tv/') ? 'Bangumi' :
      entry.link.includes('www.b-ch.com/') ? 'Bandai Channel' : t('官网','Official site','公式サイト');
    return '<a target="_blank" rel="noopener noreferrer" href="'+safe(entry.link)+'" '+
        'title="'+name+' · '+external+'" aria-label="'+name+' · '+label+' · '+date+' · '+external+'">'+
      '<span class="entry-poster'+(entry.alignLeft?' left-half':entry.wide?' landscape':'')+'">'+
      (entry.wide ? '<img class="backdrop" loading="lazy" src="'+src+'" aria-hidden="true" alt="">' : '')+art+
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg></span>'+
      '<strong>'+name+'</strong><small>'+label+'<em>'+date+'</em></small></a>';
  }
  function seriesSection(title,entries) {
    if (!entries.length) return '';
    return '<section><h3>'+title+'</h3><div class="entries">'+entries.map(entryCard).join('')+'</div></section>';
  }
  function showSeries(n) {
    const order = shelfOrder();
    seriesIndex = (n+order.length)%order.length;
    const item = order[seriesIndex];
    const list = $('#seriesList');
    const groups = {main:[],extra:[],related:[]};
    for (const entry of item.entries) {
      const group = entry.group || (['tv','film','next'].includes(entry.kind) ? 'main' : 'extra');
      groups[group].push(entry);
    }
    catalog.dataset.columns = Math.min(5,Math.max(2,...Object.values(groups).map(group=>group.length)));
    $('#seriesTotal').textContent = t('动漫收藏馆','Anime shelf','アニメコレクション')+'   /   '+workCount(item.entries.length);
    $('#seriesTitle').textContent = item.seriesName?.[lang] || item[lang];
    $('#seriesPosition').textContent = pad(seriesIndex+1)+' / '+pad(order.length);
    list.innerHTML = seriesSection(t('动画与剧场版','Series & films','アニメ・劇場版'),groups.main)+
      seriesSection(t('特别篇与关联作品','Specials & related titles','特別編・関連作品'),groups.extra)+
      seriesSection('Fate/stay night',groups.related);
    if (!catalog.open) catalog.showModal();
    document.dispatchEvent(new CustomEvent('night-series-open',{detail:{key:item.key}}));
    list.scrollTop = 0;
  }
  const linkedSeries = new URLSearchParams(location.search).get('series');
  if (linkedSeries) {
    const n = shelfOrder().findIndex(series => series.key === linkedSeries);
    if (n >= 0) {
      window.addEventListener('DOMContentLoaded', () => showSeries(n), {once:true});
      catalog.addEventListener('close', () => {
        const clean = new URL(location.href);
        clean.searchParams.delete('series');
        try { history.replaceState(null,'',clean); } catch {}
      },{once:true});
    }
  }
  $('#closeSeries').onclick = () => catalog.close();
  $('#backSeries').onclick = () => showSeries(seriesIndex-1);
  $('#forwardSeries').onclick = () => showSeries(seriesIndex+1);
  catalog.addEventListener('click',e => { if(e.target === catalog) catalog.close(); });
  catalog.addEventListener('keydown',e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    if ($('#seriesList').contains(e.target)) $('#seriesList').focus({preventScroll:true});
    showSeries(seriesIndex+(e.key==='ArrowLeft'?-1:1));
  });
  function renderShelf() {
    pressed('sort',sort);
    setLabel($('#closeSeries'),t('关闭系列','Close series','シリーズを閉じる'));
    const order = shelfOrder();
    const total = picks.reduce((sum,item)=>sum+item.entries.length,0);
    $('#shelfCount').textContent = t(picks.length+' 个系列',picks.length+' series',picks.length+'シリーズ')+' · '+workCount(total);
    $('#shelf').innerHTML = order.slice(0,expanded ? order.length : 6).map(item =>
      '<button type="button" aria-haspopup="dialog" aria-controls="seriesViewer" aria-label="'+
        safe(item[lang])+' · '+t('查看全系列','View series','全シリーズを見る')+'">'+
      '<span class="poster"><img loading="lazy" src="'+path('anime/'+item.file)+'" alt=""></span>'+
      '<strong>'+safe(item[lang])+'</strong><small>'+item.year+
      '<span>'+workCount(item.entries.length)+'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span></small></button>'
    ).join('');
    all('#shelf button').forEach((button,i) => button.onclick = () => showSeries(i));
    const more = $('#expandShelf');
    more.setAttribute('aria-expanded',String(expanded));
    more.textContent = expanded ? t('收起','Show less','閉じる') :
      t('展开全部 '+picks.length+' 个系列','Show all '+picks.length+' series','全'+picks.length+'シリーズを表示');
  }
  $('#expandShelf').onclick = () => {
    expanded = !expanded;
    renderShelf();
    if (!expanded) $('#anime').scrollIntoView({block:'start'});
  };
  all('[data-sort]').forEach(b => b.onclick = () => { sort = b.dataset.sort; renderShelf(); });

  const setup = [
    ['viper.webp','Razer Viper V4 Pro · White','鼠标','Mouse','マウス'],
    ['miku.webp','WALLHACK SP-005 · Miku OS','鼠标垫','Mousepad','マウスパッド'],
    ['huntsman.webp','Razer Huntsman V3 Pro TKL · White','键盘','Keyboard','キーボード'],
    ['aorus.webp','AORUS FO27Q3 · 1440p / 360 Hz','显示器','Monitor','モニター'],
    ['blessing.jpg','MOONDROP Blessing 3','耳机','IEMs','イヤホン']
  ];
  function optics(labels,values) {
    return values.map((v,i) => '<div><span>'+labels[i]+'</span><b>'+v+'</b></div>').join('');
  }
  function renderSetup() {
    $('#peripherals').innerHTML = setup.map(([file,name,zh,en,ja]) =>
      '<article><div><img loading="lazy" src="'+path('gear/'+file)+'" alt=""></div><small>'+t(zh,en,ja)+'</small><strong>'+name+'</strong></article>'
    ).join('');
    // Match the rounded values in the in-game settings panel.
    const zoom = t('光学缩放','Zoom','スコープ');
    const sight = t('1x 光学缩放 / 瞄具','1x Zoom / Iron Sights','1倍スコープ / アイアンサイト');
    const passive = t('希尔被动','Seer Passive','シアのパッシブ');
    const sensitivity = [[sight,1.2],[2,1.3],[3,1.4],[4,1.5],[6,1.6],[8,1.7],[10,1.8],[passive,1.4]];
    $('#apexAds').innerHTML = sensitivity.map(([optic,value]) => {
      const name = typeof optic === 'number' ? optic+t('x ','x ','倍')+zoom : optic;
      const position = (value / 10 * 100).toFixed(1);
      return '<div><span>'+name+'</span><i aria-hidden="true" style="--fill:'+position+'%"></i><b>'+value.toFixed(1)+'</b></div>';
    }).join('');
    $('#siegeAds').innerHTML = optics(['1×','1.5×','2×','2.5×','3×','4×','5×','8×','12×'],[150,50,50,150,50,150,124,124,124]);
  }
  function render() {
    lighting();
    setLabel(menu,t('导航菜单','Navigation menu','メニュー'));
    setLabel($('.clock'),t('切换世界线 · 本地时间','Shift world line · Local time','世界線を移動 · 現地時刻'));
    setLabel($('#stopFilm'),t('关闭视频','Close video','動画を閉じる'));
    renderRank();
    renderClips();
    renderRecords();
    renderArmory();
    renderShots();
    renderShelf();
    renderSetup();
    syncNav();
  }
  document.addEventListener('night-language',render);
  render();
})();
