// Still Awake? · MAD screening room
(() => {
  'use strict';
  const {films, path, media} = window.nightMAD;
  const ids = Object.keys(films);
  const $ = s => document.querySelector(s);
  const room = $('#mad-theater');
  const initial = () => ids.find(id => '#' + id === location.hash) || room.dataset.film;
  const player = window.nightPlayer;
  const actor = f => cast.find(c => c.id === (f.owner === 'ichigo' ? 'mugetsu' : f.owner));
  const names = {portrait:['人物向','Portrait','人物'], story:['剧情向','Story','物語'], action:['战斗向','Action','バトル'], montage:['混剪','Montage','ミックス']};
  const requestedKind = new URL(location.href).searchParams.get('kind');
  let kind = ids.some(key => films[key].kind === requestedKind) ? requestedKind : '';
  const modes = {single:['单片播放','Single film','1本のみ'],series:['同系列连播','Same series','同シリーズ'],queue:['列表连播','Play queue','リスト連続']};
  const order = {pick:['精选顺序','Featured','おすすめ'],new:['最新在前','Newest first','新しい順'],old:['最早在前','Oldest first','古い順']};
  const t = (zh,en,ja) => ({zh,en,ja})[lang];
  const tr = a => t(...a);
  const svg = d => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const linkIcon = svg('m10 14 4-4m-2 7-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 6-1m0-1 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-6 1');
  const compareIcon = svg('M9 5H3v14h6m6 0h6V5h-6m-3-3v20');
  let lang = 'zh', id = initial(), session, localURL, comparing = false, copied, pendingSeek;
  try {
    const saved = localStorage.getItem('night-lang');
    if (['zh','en','ja'].includes(saved)) lang = saved;
    const mode = localStorage.getItem('night-mode') || 'auto', hour = new Date().getHours();
    if (mode === 'night' || (mode === 'auto' && (hour >= 22 || hour < 6))) document.documentElement.dataset.night = 'on';
  } catch {}

  room.innerHTML = `
    <div class="screening">
      <div class="stage"><video playsinline controls preload="metadata"></video><div id="controls"></div></div>
      <p id="film-warning" role="status" hidden></p>
      <section class="credits">
        <div class="eyeline"></div>
        <div class="caption"><h1></h1><button id="share">${linkIcon}<span role="status"></span></button></div>
        <div class="byline"><b lang="zh-CN"><i lang="en">by</i> 往事却寻</b><span></span></div>
        <details id="compare">
          <summary>${compareIcon}<span></span></summary>
          <p></p>
          <input type="file" id="choose-file" accept="video/*" hidden>
          <div class="cutswitch">
            <button id="main-cut"></button><button id="local-cut"></button>
            <button id="pick-file"></button><button id="unload"></button>
          </div>
        </details>
        <section class="dossier"><h2></h2><p></p><dl></dl></section>
      </section>
    </div>
    <aside class="shelf" aria-labelledby="shelf-title">
      <div class="shelf-heading"><h2 id="shelf-title"></h2><span id="count" role="status"></span><select id="order"></select></div>
      <div id="kind" role="group"></div>
      <div class="filters"><select id="actor"></select><select id="series"></select><select id="month"></select></div>
      <div class="chain">
        ${svg('M3 5h13M3 11h8m-8 6h6m5-6 7 4.5-7 4.5z')}
        <label for="mode"></label><select id="mode"></select>
      </div>
      <div id="queue"></div>
      <button id="clear"></button>
    </aside>`;
  const video = $('.stage video'), list = $('#queue'), file = $('#choose-file');
  const share = $('#share'), mainCut = $('#main-cut'), localCut = $('#local-cut');
  const filters = ['actor','series','month'];
  const field = (f,key) => ({actor:f.owner,series:f.series,month:f.date.slice(0,7)})[key];

  function options(key, label, pairs, placeholder) {
    const el = $('#'+key), value = el.value;
    el.setAttribute('aria-label',label);
    el.replaceChildren();
    if (placeholder) el.add(new Option(placeholder,''));
    for (const [v,text] of pairs) el.add(new Option(text,v));
    if ([...el.options].some(o => o.value === value)) el.value = value;
  }
  function labels() {
    const html = document.documentElement;
    html.lang = t('zh-CN','en','ja');
    $('.brand').setAttribute('aria-label',t('返回首页','Home','ホームへ'));
    $('.room-name').textContent = t('MAD 放映室','MAD Theater','MAD シアター');
    $('.theater-end a').textContent = t('版权声明','Copyright','著作権について');
    $('.prize-label').textContent = t('成就','Awards','実績');
    $('.prize').setAttribute('aria-label',t('夜游成就','Night awards','夜の実績'));
    document.querySelectorAll('.dial button').forEach(b => b.setAttribute('aria-pressed',b.lang.startsWith(lang)));
    $('#shelf-title').textContent = t('作品库','Library','作品一覧');
    $('.chain label').textContent = t('播放方式','Playback','再生設定');
    $('#clear').textContent = t('清除筛选','Clear filters','絞り込みを解除');
    const translate = obj => Object.entries(obj).map(([k,v]) => [k,tr(v)]);
    options('order',t('排序','Order','並び順'),translate(order));
    options('mode',$('.chain label').textContent,translate(modes));
    function values(key,label,fmt,short=label) {
      const pairs = new Map(ids.map(i => [field(films[i],key),fmt(films[i])]));
      options(key,label,pairs,short);
    }
    values('actor',t('全部角色','All characters','全キャラ'),f=>actor(f)[lang][0],t('全部角色','Cast','全キャラ'));
    values('series',t('全部系列','All series','全シリーズ'),f=>f.series==='BLEACH'?'BLEACH':actor(f)[lang][1],t('全部系列','Series','シリーズ'));
    const types = $('#kind');
    types.setAttribute('aria-label',t('作品类型','Film type','ジャンル'));
    types.replaceChildren();
    for (const [key,label] of [['',t('全部','All','すべて')], ...translate(names)]) {
      if (key && !ids.some(i=>films[i].kind===key)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.value = key;
      button.setAttribute('aria-controls','queue');
      button.textContent = label;
      button.onclick = () => setKind(key);
      types.append(button);
    }
    values('month',t('全部月份','All months','全期間'),f=>field(f,'month').replace('-','.'),t('全部月份','Month','全期間'));
    $('#compare p').textContent = t('打开本机视频，在同一时间点切换对照。文件只在当前标签页中使用，不会上传或计入观看进度。','Pick a video on this device to compare at the same timecode. It stays in this tab, with no upload or viewing history.','端末の動画を同じ再生位置で比較できます。このタブだけで使用し、アップロードや視聴記録は行いません。');
    mainCut.textContent = t('成片','Published','公開版');
    localCut.textContent = t('本地版','Local cut','ローカル版');
    $('#unload').textContent = t('移除对照','Remove','解除');
    session?.setLang(lang);
    renderFilm();
    renderList();
  }
  function selected() {
    const result = ids.filter(i => (!kind || films[i].kind===kind) && filters.every(k => {
      const v = $('#'+k).value;
      return !v || field(films[i],k) === v;
    }));
    const sort = $('#order').value;
    if (sort !== 'pick') result.sort((a,b) => films[a].date.localeCompare(films[b].date) * (sort==='new'?-1:1));
    return result;
  }
  function progress(i) {
    const button = document.getElementById('work-'+i);
    if (!button) return;
    const {position,duration,completed} = player.progress(i);
    const mark = button.querySelector('small');
    const resume = position >= 1 ? [Math.floor(position/60),Math.floor(position%60)].map(n=>String(n).padStart(2,'0')).join(':') : '';
    const status = resume ? t('续播 ','Resume ','続き ')+resume : completed ? t('已看完','Watched','視聴済み') : '';
    mark.textContent = [actor(films[i])[lang][0],status].filter(Boolean).join(' · ');
    button.style.setProperty('--seen',(duration ? position/duration*100 : 0)+'%');
  }
  function renderList() {
    const queue = selected();
    $('#count').textContent = queue.length + ' / ' + ids.length;
    for (const button of document.querySelectorAll('#kind button')) {
      button.setAttribute('aria-pressed', String(button.value===kind));
    }
    $('#clear').hidden = !kind && filters.every(k=>!$('#'+k).value);
    list.replaceChildren();
    for (const key of queue) {
      const f = films[key], b = document.createElement('button');
      b.id = 'work-'+key;
      b.setAttribute('aria-current',key===id);
      b.innerHTML = `<span class="still"><img src="../assets/mad/${key}.jpg" alt=""><time>${f.time}</time></span>
        <span class="spine"><strong></strong><small></small></span>`;
      b.querySelector('strong').textContent = tr(f.title);
      b.onclick = () => {
        if (id !== key) select(key);
        else if (comparing) toggleCut(false);
        if (matchMedia('(max-width: 920px)').matches) room.scrollIntoView({block:'start'});
        video.focus({preventScroll:true});
      };
      list.append(b);
      progress(key);
    }
    if (!queue.length) list.textContent = t('暂无符合条件的作品','No films match these filters.','該当する作品はありません。');
  }
  function renderFilm() {
    const f = films[id];
    const title = tr(f.title);
    document.title = title + ' by 往事却寻 · ' + $('.room-name').textContent + ' | Still Awake?';
    $('h1').textContent = title;
    $('.eyeline').textContent = f.series + '   /   ' + tr(names[f.kind]);
    $('.byline span').textContent = tr(f.edition);
    $('.dossier h2').textContent = t('制作档案','Edit notes','制作ノート');
    $('.dossier p').textContent = tr(f.craft);
    const dl = $('.dossier dl');
    dl.replaceChildren();
    for (const [label,value] of [
      [t('成片导出','Exported','書き出し'),f.date],
      [t('剪辑工具','Tools','ツール'),f.tools.join(' · ')],
      [t('素材来源','Sources','素材'),tr(f.sources)]
    ]) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      dl.append(dt,dd);
    }
    clearTimeout(copied);
    share.setAttribute('aria-label',t('复制成片链接','Copy published link','公開版のリンクをコピー'));
    $('#share span').textContent = t('复制链接','Copy link','リンクをコピー');
    renderCompare();
  }

  function renderCompare() {
    $('#compare summary span').textContent = t('版本对比','Compare cuts','バージョン比較') +
      (localURL ? ' · '+(comparing ? localCut.textContent : mainCut.textContent) : '');
    video.setAttribute('aria-label',tr(films[id].title)+(comparing?' · '+localCut.textContent:''));
    mainCut.hidden = localCut.hidden = $('#unload').hidden = !localURL;
    mainCut.setAttribute('aria-pressed',!comparing);
    localCut.setAttribute('aria-pressed',comparing);
    $('#pick-file').textContent = localURL ? t('更换文件','Replace file','ファイル変更') : t('选择本机视频','Choose local video','端末の動画を選ぶ');
  }
  function revoke() {
    if (localURL) URL.revokeObjectURL(localURL);
    localURL = null;
    file.value = '';
  }
  function load(at, play=false) {
    const wide = session?.wide;
    session?.destroy();
    video.pause();
    $('#film-warning').hidden = true;
    pendingSeek = at;
    if (comparing) video.removeAttribute('poster');
    else video.poster = '../assets/mad/'+id+'.jpg';
    video.src = comparing ? localURL : '../assets/'+media(id);
    session = player.attach(video,{id,host:$('#controls'),lang,explicit:at!=null,temporary:comparing});
    if (wide) session.setWide(true);
    if (play) video.play().catch(()=>{}); // Native controls remain available.
  }
  video.addEventListener('loadedmetadata',()=>{
    if (pendingSeek != null && Number.isFinite(video.duration)) {
      video.currentTime = Math.min(pendingSeek, Math.max(0,video.duration-.1));
      pendingSeek = undefined;
    }
  });
  video.addEventListener('error',()=>{
    const status = $('#film-warning');
    session?.setWide(false);
    status.hidden = false;
    status.textContent = comparing
      ? t('无法播放这个文件，请换一个视频或切回成片。','This file cannot play here. Choose another file or return to the published cut.','再生できません。別のファイルを選ぶか、公開版に戻ってください。')
      : t('影片暂时无法加载，请刷新重试。','Could not load the film. Please refresh to try again.','動画の読み込みに失敗しました。再読み込みしてください。');
  });
  function toggleCut(local) {
    if (local && !localURL) return;
    const at = pendingSeek ?? (video.readyState ? video.currentTime : player.progress(id).position);
    const playing = !video.paused;
    comparing = local;
    load(at,playing);
    renderCompare();
  }
  $('#pick-file').onclick = () => file.click();
  file.onchange = () => {
    const chosen = file.files[0];
    if (!chosen) return;
    const oldURL = localURL;
    localURL = URL.createObjectURL(chosen);
    file.value = '';
    toggleCut(true);
    if (oldURL) URL.revokeObjectURL(oldURL);
    localCut.focus({preventScroll:true});
  };
  mainCut.onclick = () => { if (comparing) toggleCut(false); };
  localCut.onclick = () => { if (!comparing) toggleCut(true); };
  $('#unload').onclick = () => {
    if (comparing) toggleCut(false);
    revoke();
    renderCompare();
    $('#pick-file').focus({preventScroll:true});
  };
  function select(next, play=false) {
    id = next;
    comparing = false;
    load(undefined,play);
    revoke();
    $('#compare').open = false;
    renderFilm();
    renderList();
    updateURL(location.protocol==='file:' ? '#'+id : path(id));
  }
  video.addEventListener('ended',()=>{
    const mode = $('#mode').value;
    if (comparing || mode==='single') return;
    const queue = selected().filter(key=>mode!=='series' || films[key].series===films[id].series);
    const index = queue.indexOf(id);
    if (index>=0 && queue[index+1]) select(queue[index+1],true);
  });
  share.onclick = async () => {
    const url = new URL(path(id),location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      clearTimeout(copied);
      $('#share span').textContent = t('已复制','Copied','コピーしました');
      copied = setTimeout(()=>$('#share span').textContent=t('复制链接','Copy link','リンクをコピー'),1800);
    } catch {
      window.prompt(t('复制成片链接','Copy film link','公開版のリンクをコピー'),url);
    }
  };
  function updateURL(target) {
    const url = new URL(target,location.href);
    if (kind && url.protocol!=='file:') url.searchParams.set('kind',kind);
    else url.searchParams.delete('kind');
    history.replaceState(null,'',url);
  }
  function setKind(value) {
    kind = value;
    if (location.protocol!=='file:') updateURL(location.href);
    renderList();
  }
  for (const key of [...filters,'order']) $('#'+key).onchange = renderList;
  $('#clear').onclick = () => {
    for (const key of filters) $('#'+key).value='';
    setKind('');
    $('#actor').focus();
  };
  document.querySelectorAll('.dial button').forEach(b=>b.onclick=()=>{
    lang = b.lang.split('-')[0];
    try { localStorage.setItem('night-lang',lang); } catch {}
    labels();
    document.dispatchEvent(new CustomEvent('night-language',{detail:{lang}}));
  });
  document.addEventListener('night-film-progress',event=>progress(event.detail.id));
  window.addEventListener('hashchange',()=>{ if (initial()!==id) select(initial()); });
  window.addEventListener('pagehide',event=>{
    video.pause();
    if (!event.persisted) {
      session?.destroy();
      revoke();
    }
  });
  labels();
  load();
})();
