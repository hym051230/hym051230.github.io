// Still Awake? · one playback history for the theater, home and character pages
(() => {
  'use strict';
  const cuts = new URL('assets/cuts/', document.currentScript.src);
  const sessions = new WeakMap();
  const fallback = new Map();
  const key = (id, version = 'main') => `night-film:v1:${id}:${version}`;
  const clock = sec => [Math.floor(sec / 60), Math.floor(sec % 60)]
    .map(n => String(n).padStart(2, '0')).join(':');
  const emit = (type, detail) => document.dispatchEvent(new CustomEvent(type, {detail}));

  function read(k) {
    if (fallback.has(k)) return fallback.get(k);
    try { return JSON.parse(localStorage.getItem(k)) || {}; }
    catch { return {}; }
  }

  function progress(id, version) {
    const data = read(key(id, version));
    return {
      position: Number.isFinite(data.position) ? data.position : 0,
      duration: Number.isFinite(data.duration) ? data.duration : 0,
      completed: data.completed === true
    };
  }

  // played excludes skipped sections. Union with earlier sessions so a replay
  // of the same opening minute never counts towards the missing last minute.
  function merge(previous, played, duration) {
    const all = Array.isArray(previous) ? previous.slice() : [];
    for (let i = 0; i < played.length; ++i) all.push([played.start(i), played.end(i)]);
    const ranges = [];
    for (const item of all.filter(Array.isArray).sort((a,b) => a[0] - b[0])) {
      const [start, end] = item;
      if (!(Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start && start < duration)) continue;
      const last = ranges[ranges.length - 1];
      if (last && start <= last[1]) last[1] = Math.min(duration, Math.max(last[1], end));
      else ranges.push([start, Math.min(duration, end)]);
    }
    return ranges;
  }

  function attach(video, {id, version = 'main', explicit = false, host, lang = 'zh', theater = true, temporary = false}) {
    sessions.get(video)?.destroy();
    const src = video.src;
    const k = key(id, version);
    const controller = new AbortController();
    const {signal} = controller;
    const listen = (name, fn) => video.addEventListener(name, fn, {signal, capture:true});
    const valid = () => !signal.aborted && video.src === src &&
      (!video.currentSrc || video.currentSrc === src) && video.duration > 0 && Number.isFinite(video.duration);
    let lastSave = 0, lastTime = -1, initialized = false;
    let pending = null;
    const ui = theater && host ? controls(video, host, id, lang, seek, signal, temporary) : null;

    function seek(sec) {
      if (!valid()) {
        pending = sec;
        if (video.paused && video.preload === 'none') {
          video.preload = 'metadata';
          if (video.networkState !== video.NETWORK_LOADING) video.load();
        }
        return;
      }
      video.currentTime = Math.max(0, Math.min(sec, video.duration));
      ui?.update();
    }

    function init() {
      if (initialized || !valid()) return;
      initialized = true;
      const saved = temporary ? 0 : progress(id, version).position;
      if (pending !== null) seek(pending);
      else if (!explicit && !video.currentTime && saved >= 1 && saved < video.duration - 1) seek(saved);
      lastTime = video.currentTime;
      ui?.update();
    }

    function save(ended = false) {
      if (temporary || !initialized || !valid() || video.seeking) return;
      const {currentTime, duration} = video;
      if (!ended && lastTime === currentTime) return;
      lastTime = currentTime;
      lastSave = performance.now();
      // Re-read on every write to include coverage from other tabs.
      const prev = read(k);
      const ranges = prev.completed ? [] : merge(prev.ranges, video.played, duration);
      const covered = ranges.reduce((sum, [a,b]) => sum + b - a, 0);
      const completed = prev.completed === true || (ended && covered >= .9 * duration);
      const position = ended || currentTime >= duration - 1 ? 0 : currentTime;
      const data = {position, duration, completed, ranges:completed ? [] : ranges};
      try {
        localStorage.setItem(k, JSON.stringify(data));
        fallback.delete(k);
      } catch { fallback.set(k, data); }
      if (completed && !prev.completed) emit('night-film-complete', {id});
      emit('night-film-progress', {id, version, position, duration, completed});
    }

    listen('loadedmetadata', init);
    listen('durationchange', () => { if (video.readyState >= 1) init(); });
    listen('timeupdate', () => {
      ui?.update();
      if (performance.now() - lastSave > 2500) save();
    });
    listen('seeked', () => { ui?.update(); save(); });
    listen('pause', () => save());
    listen('ended', () => save(true));
    window.addEventListener('pagehide', () => save(), {signal});
    document.addEventListener('visibilitychange', () => { if (document.hidden) save(); }, {signal});
    const session = {
      get wide() { return ui?.wide || false; },
      setLang(value) { if (!signal.aborted) ui?.setLang(value); },
      setWide(value) { if (!signal.aborted) ui?.setWide(Boolean(value)); },
      destroy() {
        if (signal.aborted) return;
        save();
        controller.abort();
        ui?.destroy();
        sessions.delete(video);
      }
    };
    sessions.set(video, session);
    if (video.readyState >= 1) init();
    return session;
  }

  // Two low-resolution light samples, only on timeupdate while in cinema mode.
  // A static palette works for reduced motion and cross-origin video alike.
  function ambient(video, stage) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let ctx, blocked = false, next = 0;
    return () => {
      if (blocked || reduced.matches || document.hidden || video.readyState < 2 || performance.now() < next) return;
      next = performance.now() + 350;
      try {
        if (!ctx) {
          const canvas = document.createElement('canvas');
          canvas.width = 8;
          canvas.height = 4;
          ctx = canvas.getContext('2d', {willReadFrequently:true});
        }
        ctx.drawImage(video, 0, 0, 8, 4);
        const pixels = ctx.getImageData(0, 0, 8, 4).data;
        for (const [index, side] of ['left','right'].entries()) {
          const sums = [0,0,0];
          for (let i = index * 16; i < pixels.length; i += 32) {
            for (let p = i; p < i + 16; p++) if (p % 4 < 3) sums[p % 4] += pixels[p];
          }
          stage.style.setProperty('--np-' + side, `rgb(${sums.map(c => Math.round(c / 16)).join(' ')})`);
        }
      } catch { blocked = true; }
    };
  }

  function controls(video, host, id, lang, seek, signal, temporary) {
    const stage = video.parentElement;
    const film = window.nightMAD.films[id];
    const points = temporary ? [] : film.points;
    const tr = (zh, en, ja) => ({zh, en, ja})[lang] || zh;
    const mode = () => wide ? tr('退出影院','Exit cinema','閉じる') : tr('影院模式','Cinema','シアター');
    const time = film.time.split(':').reduce((a,b) => a * 60 + Number(b), 0);
    const select = s => host.querySelector(s);
    host.classList.add('np-controls');
    host.innerHTML = `
      <div class="np-bar">
        <strong></strong>
        <span class="np-clock"><b>00:00</b> / <span>${film.time}</span></span>
        <button type="button" class="np-restart">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8"/></svg>
          <span></span>
        </button>
        <button type="button" class="np-toggle" aria-pressed="false">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 4H3v5m13-5h5v5M8 20H3v-5m13 5h5v-5"/></svg>
          <span></span>
        </button>
      </div>
      <div class="np-track">
        <input type="range" min="0" max="${time}" step="0.01" value="0">
        ${points.map(() => '<i aria-hidden="true"></i>').join('')}
      </div>
      <div class="np-cuts">${points.map(([sec], i) => `
        <button type="button">
          <img alt="" src="${new URL(id + i + '.jpg',cuts)}">
          <span><time>${clock(sec)}</time><b></b></span>
        </button>`).join('')}
      </div>`;
    const restart = select('.np-restart'), toggle = select('.np-toggle');
    const input = select('input'), track = select('.np-track');
    const elapsed = select('.np-clock b'), total = select('.np-clock span');
    const markers = Array.from(host.querySelectorAll('.np-track i'));
    const cards = Array.from(host.querySelectorAll('.np-cuts button'));
    const lights = ambient(video, stage);
    let wide = false, lastDuration, lastScene, unlock;
    const activate = i => seek(points[i][0]);
    restart.addEventListener('click', () => seek(0), {signal});
    input.addEventListener('input', () => seek(Number(input.value)), {signal});
    input.addEventListener('keydown', event => {
      const direction = {ArrowLeft:-1, ArrowDown:-1, ArrowRight:1, ArrowUp:1}[event.key];
      if (!direction) return;
      event.preventDefault();
      seek(Number(input.value) + direction * (event.shiftKey ? 5 : 1));
    }, {signal});
    cards.forEach((card,i) => {
      card.addEventListener('click', () => activate(i), {signal});
      markers[i].addEventListener('click', () => activate(i), {signal});
      for (const el of [card, markers[i]]) {
        el.addEventListener('pointerenter', () => {
          markers[i].classList.add('np-over');
          card.classList.add('np-over');
        }, {signal});
        el.addEventListener('pointerleave', () => {
          markers[i].classList.remove('np-over');
          card.classList.remove('np-over');
        }, {signal});
      }
    });

    function setLang(value) {
      lang = value;
      select('.np-bar strong').textContent = temporary ? tr('对照','Compare','比較') : tr('分镜','Scenes','シーン');
      select('.np-restart span').textContent = tr('从头看','Restart','最初から');
      select('.np-toggle span').textContent = mode();
      input.setAttribute('aria-label', tr('播放进度','Playback position','再生位置'));
      cards.forEach((card,i) => card.querySelector('b').textContent = tr(...points[i].slice(1)));
    }

    function update() {
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : time;
      const sec = Math.min(video.currentTime || 0, duration);
      if (lastDuration !== duration) {
        input.max = duration;
        total.textContent = clock(Math.round(duration));
        markers.forEach((m,i) => m.style.left = Math.min(points[i][0] / duration * 100,100) + '%');
        lastDuration = duration;
      }
      input.value = sec;
      track.style.setProperty('--np-at', sec / duration * 100 + '%');
      const current = clock(video.ended ? Math.round(duration) : sec);
      if (elapsed.textContent !== current || !input.hasAttribute('aria-valuetext')) {
        elapsed.textContent = current;
        input.setAttribute('aria-valuetext', current + ' / ' + total.textContent);
      }
      const active = points.filter(([start]) => sec >= start).length - 1;
      if (active !== lastScene) {
        cards.forEach((card,i) => {
          card.setAttribute('aria-current', i === active ? 'time' : 'false');
          markers[i].classList.toggle('np-active', i === active);
        });
        lastScene = active;
      }
      if (wide) lights();
    }

    function setWide(on) {
      if (on === wide) return;
      wide = on;
      if (on) {
        const scroll = window.scrollY;
        const siblings = [];
        for (let el = stage; el?.parentElement && el !== document.body; el = el.parentElement) {
          for (const sibling of el.parentElement.children) {
            if (sibling !== el && !sibling.inert) {
              sibling.inert = true;
              siblings.push(sibling);
            }
          }
        }
        unlock = () => {
          siblings.forEach(el => el.inert = false);
          window.scrollTo({top:scroll,behavior:'instant'});
        };
      }
      stage.classList.toggle('np-wide', wide);
      document.documentElement.classList.toggle('np-open', wide);
      toggle.setAttribute('aria-pressed', String(wide));
      select('.np-toggle span').textContent = mode();
      if (wide) lights();
      else unlock();
      if (!signal.aborted) toggle.focus({preventScroll:true});
    }

    toggle.addEventListener('click', () => setWide(!wide), {signal});
    document.addEventListener('keydown', event => {
      if (!wide || event.key !== 'Escape' || document.fullscreenElement) return;
      event.preventDefault();
      event.stopPropagation();
      setWide(false);
    }, {signal, capture:true});
    setLang(lang);
    update();
    return {
      get wide() { return wide; },
      setWide,
      setLang,
      update,
      destroy() {
        setWide(false);
        stage.style.removeProperty('--np-left');
        stage.style.removeProperty('--np-right');
        host.replaceChildren();
        host.classList.remove('np-controls');
      }
    };
  }

  window.nightPlayer = {attach, progress};
})();
