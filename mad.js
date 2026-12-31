// Still Awake? · MAD 放映室
(() => {
  const root = document.getElementById('mad-theater');
  const single = document.body.classList.contains('mad-page');
  const base = single ? '../assets/' : './assets/';
  // Each id points to assets/mad/<id>.mp4, its JPG poster and optional VTT.
  const films = [
    {
      id: 'nazuna', character: 'nazuna', series: 'CALL OF THE NIGHT', duration: '01:07',
      bilingual: true, version: 'bilingual',
      zh: ['夜里见·七草荠', '彻夜之歌'],
      en: ['See You After Dark', 'Nazuna Nanakusa'],
      ja: ['また、夜に。', '七草ナズナ']
    },
    {
      id: 'reply', character: 'nazuna', series: 'CALL OF THE NIGHT', duration: '02:04', bilingual: true,
      zh: ['收到请回答·七草荠', '彻夜之歌', '精修版'],
      en: ['Please Respond', 'Nazuna Nanakusa', 'Final cut'],
      ja: ['聞こえたら、応えて', '七草ナズナ', 'ブラッシュアップ版']
    },
    {
      id: 'summer', character: 'kurisu', series: 'STEINS;GATE', duration: '01:31',
      bilingual: true, version: 'loop-sfx',
      zh: ['在你消失的夏天', '冈部 × 红莉栖', '回环声效版'],
      en: ['The Summer You Disappeared', 'Okabe × Kurisu', 'Time-loop sound edit'],
      ja: ['君が消えた夏', '岡部 × 紅莉栖', 'ループ音響版']
    },
    {
      id: 'ichigo', character: 'mugetsu', series: 'BLEACH', duration: '01:39', bilingual: true,
      zh: ['chAngE', '黑崎一护'],
      en: ['chAngE', 'Ichigo Kurosaki'],
      ja: ['chAngE', '黒崎一護']
    },
    {
      id: 'cc', character: 'cc', series: 'CODE GEASS', duration: '01:38', bilingual: true,
      zh: ['共犯', 'C.C. × 鲁路修', '蓝天结尾'],
      en: ['Accomplices', 'C.C. × Lelouch', 'Blue-sky ending'],
      ja: ['共犯', 'C.C. × ルルーシュ', '青空エンディング']
    }
  ];
  const author = '往事却寻';
  const byCharacter = id => films.filter(f => f.character === id);
  // Give each shared film its own preview. Existing /mad/ and #summer links stay valid.
  const filmDirectory = new URL(single ? './' : './mad/', location.href);
  const filmURL = f => new URL(f.id === 'summer' ? 'index.html#summer' : f.id + '.html', filmDirectory);
  const target = () => {
    const id = (single && location.hash.slice(1)) || root.dataset.film;
    return films.find(f => f.id === id) || films.find(f => f.id === root.dataset.film) || films[0];
  };
  let film = target();
  let character = cast.find(c => c.id === film.character);
  let language = document.documentElement.lang.split('-')[0];
  const tr = (zh, en, ja) => ({zh, en, ja})[language];
  const get = selector => root.querySelector(selector);
  const share = document.getElementById('mad-share');
  const theaterLink = document.querySelector('#mad .mad-link');
  let feedback;
  if (single) {
    try {
      const saved = localStorage.getItem('night-lang');
      if (['zh','en','ja'].includes(saved)) language = saved;
      const mode = localStorage.getItem('night-mode') || 'auto';
      const hour = new Date().getHours();
      if (mode === 'night' || (mode === 'auto' && (hour >= 22 || hour < 6))) {
        document.documentElement.dataset.night = 'on';
      }
    } catch {}
  }

  root.innerHTML = `
    <div class="mad-screen">
      <div class="mad-cover">
        <img class="mad-poster" alt="">
        <div class="mad-type">
          <span class="mad-series" lang="en"></span>
          <h3></h3>
          <div class="mad-meta"><span class="mad-by" lang="zh-CN"><em lang="en">by</em> ${author}</span><span class="mad-credit"></span></div>
          <button class="mad-start">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1 15 8 3 15Z" fill="currentColor" stroke="none"/></svg>
            <span></span>
          </button>
        </div>
        <span class="mad-duration"></span>
      </div>
      <video controls playsinline preload="none" hidden></video>
      <div class="mad-now" hidden>
        <div><span></span> <span class="mad-by" lang="zh-CN"><em lang="en">by</em> ${author}</span></div><button></button>
      </div>
      <div class="mad-works" role="group" hidden></div>
    </div>
    <div class="mad-people" role="group"></div>`;
  const video = get('video'), start = get('.mad-start'), cover = get('.mad-cover');
  const poster = get('.mad-poster'), now = get('.mad-now'), works = get('.mad-works');
  const people = get('.mad-people');
  const buttons = cast.map(c => {
    const button = document.createElement('button');
    button.className = 'mad-person';
    button.dataset.actor = c.id;
    button.innerHTML = '<span class="mad-avatar"><img alt=""></span><span><strong></strong><small></small></span><i aria-hidden="true"></i>';
    button.querySelector('img').src = base + c.images[c.portrait || 0];
    button.addEventListener('click', () => {
      if (character !== c) choose(c, byCharacter(c.id)[0]);
    });
    people.append(button);
    return button;
  });

  function render() {
    if (single) {
      document.documentElement.lang = tr('zh-CN', 'en', 'ja');
      document.querySelectorAll('.mad-langs button').forEach(b =>
        b.setAttribute('aria-pressed', String(b.lang.startsWith(language))));
      document.getElementById('mad-back').textContent = tr('返回首页', 'Back home', 'ホームへ');
      const title = tr('MAD 放映室', 'MAD Theater', 'MAD シアター');
      document.getElementById('mad-title').textContent = title;
      document.title = (film ? film[language][0] + ' by ' + author : character[language][0]) + ' · ' + title + ' | Still Awake?';
      share.hidden = !film;
      resetShare();
    } else {
      theaterLink.href = filmURL(film || films[0]).href;
    }
    people.setAttribute('aria-label', tr('按角色选片', 'Choose a character', 'キャラクターで選ぶ'));
    buttons.forEach((button, i) => {
      const c = cast[i], n = byCharacter(c.id).length;
      button.setAttribute('aria-pressed', String(c === character));
      button.querySelector('strong').textContent = c[language][0];
      button.querySelector('small').textContent = n
        ? tr(n + ' 部作品', n + (n === 1 ? ' edit' : ' edits'), n + ' 作品')
        : tr('暂无作品', 'No edits yet', '未公開');
    });
    const [name, series] = character[language];
    const [title, subject, cut] = film ? film[language] : [name];
    cover.dataset.actor = character.id;
    get('.mad-series').textContent = film ? film.series : series;
    get('h3').textContent = title;
    get('.mad-type .mad-by').hidden = !film;
    get('.mad-credit').textContent = film ? [subject, cut].filter(Boolean).join(' · ') :
      tr('还没有发布 MAD', 'No edits published yet', 'まだ作品はありません');
    const label = film?.bilingual ? tr('中日字幕', 'ZH / JA', '日中字幕') + ' · ' : '';
    get('.mad-duration').textContent = label + (film?.duration || '');
    start.hidden = !film;
    if (film) {
      start.querySelector('span').textContent = tr('播放影片', 'Play', '再生する');
      start.setAttribute('aria-label', tr('播放', 'Play ', '再生　') + title);
      video.setAttribute('aria-label', title + ' · ' + subject);
      now.querySelector('span').textContent = title + ' · ' + (cut || subject);
      now.querySelector('button').textContent = tr('返回封面', 'Back to poster', '表紙に戻る');
    }
    const list = byCharacter(character.id);
    works.hidden = list.length < 2;
    works.replaceChildren();
    if (!works.hidden) {
      works.setAttribute('aria-label', name + ' MAD');
      list.forEach(f => {
        const b = document.createElement('button');
        const name = f[language][0];
        b.setAttribute('aria-label', name);
        b.innerHTML = '<img alt=""><span><strong></strong><small></small></span>';
        b.querySelector('img').src = base + 'mad/' + f.id + '.jpg';
        b.querySelector('strong').textContent = name.split('·')[0];
        b.querySelector('small').textContent = f.duration;
        b.setAttribute('aria-pressed', String(f === film));
        b.onclick = () => {
          if (film === f) return;
          choose(character, f);
          works.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
        };
        works.append(b);
      });
    }
  }

  function closePlayer() {
    if (video.hidden) return;
    video.pause();
    video.hidden = now.hidden = true;
    video.removeAttribute('src');
    video.replaceChildren();
    video.load();
    cover.hidden = false;
  }
  function choose(c, next, updateURL = true) {
    closePlayer();
    character = c;
    film = next;
    poster.src = base + (film ? 'mad/' + film.id + '.jpg' : c.images[0]);
    if (single && film && updateURL) {
      // Local files cannot always change paths with replaceState.
      const url = location.protocol === 'file:' ? '#' + film.id : filmURL(film).href;
      history.replaceState(null, '', url);
    }
    render();
  }
  start.addEventListener('click', () => {
    const url = base + 'mad/' + film.id;
    video.poster = poster.src;
    if (film.subtitles) {
      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.label = '简体中文';
      track.srclang = film.subtitles;
      track.default = true;
      track.src = url + '.vtt';
      video.append(track);
    }
    video.src = url + '.mp4' + (film.version ? '?v=' + film.version : '');
    cover.hidden = true;
    video.hidden = now.hidden = false;
    video.focus({preventScroll:true});
    video.play().catch(() => {}); // Native controls remain usable when autoplay is blocked.
  });
  video.addEventListener('error', () => {
    if (!video.hidden) now.querySelector('span').textContent =
      tr('加载失败，请返回封面重试', 'Unable to load. Return to the poster to retry.', '読み込みに失敗しました。表紙に戻ってください。');
  });
  now.querySelector('button').onclick = () => {
    closePlayer();
    start.focus({preventScroll:true});
  };
  function resetShare() {
    clearTimeout(feedback);
    const label = tr('复制链接', 'Copy link', 'リンクをコピー');
    share.setAttribute('aria-label', label);
    share.querySelector('span').textContent = label;
  }
  if (single) {
    document.querySelectorAll('.mad-langs button').forEach(b => b.onclick = () => {
      language = b.lang.split('-')[0];
      try { localStorage.setItem('night-lang', language); } catch {}
      render();
    });
    share.onclick = async () => {
      try {
        await navigator.clipboard.writeText(filmURL(film).href);
        resetShare();
        share.querySelector('span').textContent = tr('已复制', 'Copied', 'コピーしました');
        feedback = setTimeout(resetShare, 2200);
      } catch {
        window.prompt(tr('复制影片链接', 'Copy video link', 'リンクをコピー'), filmURL(film).href);
      }
    };
    window.addEventListener('hashchange', () => {
      const next = target();
      choose(cast.find(c => c.id === next.character), next);
    });
  } else {
    document.addEventListener('night-language', () => {
      language = document.documentElement.lang.split('-')[0];
      render();
    });
    // Prevent overlapping audio with the R6 player.
    document.addEventListener('play', e => {
      if (e.target === video) document.getElementById('player')?.pause();
      else if (e.target instanceof HTMLVideoElement) video.pause();
    }, true);
  }
  choose(character, film, false);
})();
