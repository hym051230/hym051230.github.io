// Still Awake? · MAD 放映室
(() => {
  const root = document.getElementById('mad-theater');
  const base = './assets/';
  const films = Object.entries(window.nightMAD.films).map(([id,f]) => {
    const labels = i => [f.title[i], f.subject[i], f.edition[i]];
    return {id, kind:f.kind, series:f.series, duration:f.time, bilingual:f.bilingual,
      character:f.owner === 'ichigo' ? 'mugetsu' : f.owner,
      zh:labels(0), en:labels(1), ja:labels(2)};
  });
  let session;
  const author = '往事却寻';
  const byCharacter = id => films.filter(f => f.character === id);
  const filmURL = f => new URL('./mad/' + window.nightMAD.path(f.id), location.href);
  let film = films.find(f => f.id === root.dataset.film) || films[0];
  let character = cast.find(c => c.id === film.character);
  let language = document.documentElement.lang.split('-')[0];
  const tr = (zh, en, ja) => ({zh, en, ja})[language];
  const get = selector => root.querySelector(selector);
  const theaterLink = document.querySelector('#mad .mad-link');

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
    theaterLink.href = filmURL(film || films[0]).href;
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
        const info = b.querySelector('small');
        info.textContent = f.duration;
        if (f.kind === 'montage') {
          const tag = document.createElement('span');
          tag.className = 'mad-kind';
          tag.textContent = tr('混剪', 'Montage', 'ミックス');
          info.append(tag);
          b.setAttribute('aria-label', name + ' · ' + tag.textContent);
        }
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
    session?.destroy();
    session = null;
    video.pause();
    video.hidden = now.hidden = true;
    video.removeAttribute('src');
    video.replaceChildren();
    video.load();
    cover.hidden = false;
  }
  function choose(c, next) {
    closePlayer();
    character = c;
    film = next;
    poster.src = base + (film ? 'mad/' + film.id + '.jpg' : c.images[0]);
    render();
  }
  start.addEventListener('click', () => {
    video.poster = poster.src;
    video.src = base + window.nightMAD.media(film.id);
    session = window.nightPlayer.attach(video, {id:film.id, lang:language, theater:false});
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
  document.addEventListener('night-language', () => {
    language = document.documentElement.lang.split('-')[0];
    render();
  });
  // Prevent overlapping audio with the R6 player.
  document.addEventListener('play', e => {
    if (e.target === video) document.getElementById('player')?.pause();
    else if (e.target instanceof HTMLVideoElement) video.pause();
  }, true);
  choose(character, film);
})();
