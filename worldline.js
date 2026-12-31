// Still Awake? · World line readings, clues and shared links
(() => {
  'use strict';

  const words = {
    zh: ['世界线变动率', '切换世界线', '正在测量', '世界线已稳定', '命运石之门', '关闭仪表'],
    en: ['World line divergence', 'Shift world line', 'Measuring', 'World line stable', 'Steins Gate', 'Close meter'],
    ja: ['世界線変動率', '世界線を移動', '計測中', '世界線が安定しました', 'シュタインズ・ゲート', 'メーターを閉じる']
  };

  const hints = {
    zh: ['等读数稳定后再切换。', '再切换两次，寻找隐藏的世界线。', '信号出现了，再切换一次。', '你找到了隐藏的世界线。'],
    en: ['Wait for the reading to settle.', 'Shift twice more to find the hidden world line.', 'One more shift. You’re almost there.', 'You found the hidden world line.'],
    ja: ['数値が安定するまで待とう。', 'あと2回移動して、隠れた世界線を探そう。', 'もう一度、世界線を移動しよう。', '隠れた世界線にたどり着いた。']
  };
  const trigger = document.querySelector('.clock');
  try {
    if (trigger && sessionStorage.getItem('worldline-found')) trigger.dataset.found = 'true';
  } catch {}

  // Each bent wire is drawn inside one 98 × 210 tube. Even the point has its own cathode.
  const cathodes = {
    '0': 'M49 52C18 52 18 136 49 136S80 52 49 52Z',
    '1': 'M31 70L51 52V136M32 136H70',
    '2': 'M26 72C27 46 70 44 71 73C72 93 39 107 26 136H73',
    '3': 'M27 53H70L40 89C84 82 79 138 48 136Q32 136 25 121',
    '4': 'M63 136V52L23 111H76',
    '5': 'M70 53H32L28 91C50 78 73 87 72 112C71 139 39 144 25 122',
    '6': 'M67 53C44 59 26 81 26 109C26 146 73 144 72 111C71 82 39 78 26 103',
    '7': 'M26 64V53H73Q47 95 42 136',
    '8': 'M49 91C16 82 26 52 49 52C72 52 82 82 49 91C10 103 25 136 49 136C73 136 88 103 49 91Z',
    '9': 'M30 135C57 127 72 103 72 78C72 43 26 43 26 78C26 108 61 108 71 86',
    '.': 'M49 128a4 4 0 1 1 0 8a4 4 0 1 1 0-8Z'
  };

  const gate = '1.048596';
  const slots = Array.from(gate, (_, i) => i * 98);
  const layer = id => slots.map(x => `<use href="#wl-${id}" x="${x}"/>`).join('');
  const rack = `
    <svg class="wl-rack" viewBox="0 0 784 210" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wl-bakelite" x2="1" y2="0">
          <stop stop-color="#09080a"/><stop offset=".09" stop-color="#3c3735"/>
          <stop offset=".2" stop-color="#171517"/><stop offset=".65" stop-color="#080709"/>
          <stop offset=".88" stop-color="#302a29"/><stop offset="1" stop-color="#080809"/>
        </linearGradient>
        <linearGradient id="wl-metal" x2="1" y2="0">
          <stop stop-color="#30251f"/><stop offset=".24" stop-color="#a07e64"/>
          <stop offset=".4" stop-color="#4b3931"/><stop offset=".71" stop-color="#382823"/>
          <stop offset=".93" stop-color="#886851"/><stop offset="1" stop-color="#423531"/>
        </linearGradient>
        <linearGradient id="wl-glass" x2="1" y2="0">
          <stop stop-color="#6c6059"/><stop offset=".055" stop-color="#2d2524"/>
          <stop offset=".17" stop-color="#151317"/><stop offset=".5" stop-color="#0c090c"/>
          <stop offset=".85" stop-color="#151013"/><stop offset=".96" stop-color="#362925"/>
          <stop offset="1" stop-color="#4d4542"/>
        </linearGradient>
        <linearGradient id="wl-glint" x2=".04" y2="1">
          <stop stop-color="#fff" stop-opacity=".62"/><stop offset=".43" stop-color="#d6e8ff" stop-opacity=".04"/>
          <stop offset=".78" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#ffc186" stop-opacity=".49"/>
        </linearGradient>
        <radialGradient id="wl-heat">
          <stop stop-color="#fc6110" stop-opacity=".5"/><stop offset=".6" stop-color="#ff4b09" stop-opacity=".18"/>
          <stop offset="1" stop-color="#d7310e" stop-opacity="0"/>
        </radialGradient>
        <pattern id="wl-hive" width="10" height="17.32" patternUnits="userSpaceOnUse">
          <path d="M0 2.89L5 0L10 2.89V8.66L5 11.55L0 8.66ZM5 11.55V17.32" stroke="#ffc18c" stroke-width=".8"/>
        </pattern>
        <g id="wl-socket">
          <ellipse cx="49" cy="193" rx="48" ry="12" fill="#030203"/>
          <rect x="7" y="175" width="84" height="22" rx="8" fill="url(#wl-bakelite)" stroke="#4e413a"/>
          <rect x="6" y="183" width="86" height="4" rx="2" fill="url(#wl-metal)"/>
          <ellipse cx="49" cy="173" rx="43" ry="11" fill="#0b080a" stroke="#4d3c31" stroke-width="2"/>
          <path d="M8 152V54Q8 20 39 16Q45 15 46 10Q49 1 52 10Q53 15 59 16Q90 20 90 54V152C90 188 8 188 8 152Z"
            fill="url(#wl-glass)" stroke="#a2948c" stroke-opacity=".68" stroke-width="1.3"/>
          <ellipse cx="49" cy="97" rx="43" ry="86" fill="url(#wl-heat)" opacity=".63"/>
          <path d="M29 151V174M39 151V177M49 151V177M59 151V177M69 151V174" stroke="#977463" stroke-width="2"/>
          <rect x="17" y="41" width="64" height="108" rx="11" fill="#120d0e" opacity=".65"/>
          <path d="M20 42V153M78 42V153" stroke="#665044" stroke-width="2"/>
          <path d="${Object.values(cathodes).join(' ')}" stroke="#b5937a" stroke-width="1.1" opacity=".17"/>
          <rect x="17" y="41" width="64" height="108" rx="10" fill="url(#wl-hive)" opacity=".16"/>
          <rect x="16" y="38" width="66" height="6" rx="3" fill="url(#wl-metal)"/>
          <rect x="16" y="148" width="66" height="7" rx="3" fill="url(#wl-metal)"/>
          <ellipse cx="49" cy="164" rx="37" ry="13" fill="url(#wl-heat)"/>
          <path d="M37 160L42 166L46 161L52 166L56 161L61 164" stroke="#ff9951" stroke-width="1.4"/>
        </g>
        <g id="wl-shine">
          <path d="M14 144V52C14 35 24 25 34 23L31 28C22 37 19 44 19 64V146Z" fill="url(#wl-glint)"/>
          <path d="M84 148V57Q84 36 76 32M27 26Q48 13 69 26" stroke="url(#wl-glint)" stroke-width="2"/>
          <path d="M9 147Q10 178 49 175Q86 176 89 147" stroke="#ffd2ab" stroke-opacity=".4"/>
          <ellipse cx="38" cy="28" rx="13" ry="3.2" transform="rotate(-16 38 28)" fill="#fff7ed" opacity=".25"/>
          <path d="M12 97V52Q12 39 19 32" stroke="#f6eaff" stroke-opacity=".36" stroke-width="1.5"/>
          <rect x="19" y="43" width="61" height="105" rx="9" fill="url(#wl-hive)" opacity=".09"/>
        </g>
        <g id="wl-wires">${slots.map(x => `<path transform="translate(${x} 0)"/>`).join('')}</g>
        <filter id="wl-bloom" x="-20%" y="-65%" width="140%" height="230%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="10"/>
        </filter>
        <filter id="wl-aura" x="-10%" y="-25%" width="120%" height="150%" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="3.1"/>
        </filter>
      </defs>
      ${layer('socket')}
      <g stroke-linejoin="round" stroke-linecap="round">
        <use href="#wl-wires" stroke="#ff4007" stroke-width="13" filter="url(#wl-bloom)"/>
        <use href="#wl-wires" stroke="#ff660e" stroke-width="7.8" filter="url(#wl-aura)"/>
        <use href="#wl-wires" stroke="#ff7321" stroke-width="5.8"/>
        <use href="#wl-wires" stroke="#fff4c2" stroke-width="2.85"/>
      </g>
      ${layer('shine')}
    </svg>`;

  let meter, wires, retry, state, caption, live, labels, task;
  let count = 0, previous = '';
  let guide, message, steps, tips;

  function createMeter() {
    meter = document.createElement('dialog');
    meter.className = 'wl-meter';
    meter.setAttribute('aria-labelledby', 'wl-title');
    meter.innerHTML = `
      <div class="wl-panel">
        <i class="wl-screws" aria-hidden="true"></i>
        <div class="wl-top">
          <div class="wl-heading">
            <div class="wl-mark" aria-hidden="true">hym.H&amp;h <span></span> 505</div>
            <h2 id="wl-title"></h2>
          </div>
          <div class="wl-vents" aria-hidden="true"></div>
          <button type="button" class="wl-close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>
          </button>
        </div>
        <div class="wl-chamber">${rack}</div>
        <div class="wl-actions">
          <div class="wl-status" aria-hidden="true">
            <span class="wl-lamp"></span>
            <div><strong></strong><span class="wl-caption"></span></div>
          </div>
          <div class="wl-live" role="status" aria-atomic="true"></div>
          <button type="button" class="wl-shift" autofocus>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H7L10 3L14 21L17 12H22"/></svg>
            <span></span>
          </button>
        </div>
        <div class="wl-guide" aria-hidden="true">
          <span class="wl-guide-steps" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="wl-message"></span>
        </div>
        <i class="wl-screws wl-lower" aria-hidden="true"></i>
      </div>`;
    const find = s => meter.querySelector(s);
    wires = meter.querySelectorAll('#wl-wires path');
    state = find('.wl-status strong');
    caption = find('.wl-caption');
    live = find('.wl-live');
    guide = find('.wl-guide');
    steps = guide.querySelectorAll('i');
    message = find('.wl-message');
    retry = find('.wl-shift');
    retry.addEventListener('click', shift);
    find('.wl-close').addEventListener('click', () => meter.close());
    meter.addEventListener('click', event => { if (event.target === meter) meter.close(); });
    // Preserve native keyboard behavior without turning the cover behind the instrument.
    meter.addEventListener('keydown', event => event.stopPropagation());
    meter.addEventListener('close', () => {
      if (meter.open) return;
      clearTimeout(task);
      if (location.hash === '#worldline') {
        try { history.replaceState(history.state, '', location.pathname + location.search); } catch {}
      }
    });
    document.body.append(meter);
  }

  function guideReading(scanning) {
    // The opening scan counts as the first reading. Leave later free play uncluttered.
    guide.hidden = count > 3;
    if (guide.hidden) return;
    const progress = count - Number(scanning);
    steps.forEach((step,i) => step.classList.toggle('lit', i < progress));
    message.textContent = tips[scanning ? 0 : count];
    if (progress === 3) {
      if (trigger) trigger.dataset.found = 'true';
      try { sessionStorage.setItem('worldline-found', '1'); } catch {}
    }
  }

  function showDigits(reading) {
    wires.forEach((wire, i) => wire.setAttribute('d', cathodes[reading[i]]));
  }

  function nextReading() {
    if (count % 7 === 3) return gate;
    let number = Math.floor(Math.random() * 2000000);
    const format = n => (n / 1000000).toFixed(6);
    while (format(number) === previous || format(number) === gate) number = (number + 1) % 2000000;
    return format(number);
  }

  function shift() {
    if (!meter.open || meter.dataset.phase === 'scan') return;
    count++;
    const target = nextReading();
    const special = target === gate;
    meter.dataset.phase = 'scan';
    retry.setAttribute('aria-disabled', 'true');
    state.textContent = labels[2];
    caption.textContent = '···';
    guideReading(true);
    live.textContent = guide.hidden ? labels[2] : labels[2] + ' ' + message.textContent;
    let frame = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 12 : 0;
    function roll() {
      if (!meter.open) return;
      if (frame < 12) {
        showDigits(Array.from(target, (digit, i) =>
          i === 1 || frame >= i + 4 ? digit : String(Math.floor(Math.random() * 10))
        ).join(''));
        frame++;
        task = setTimeout(roll, 82);
        return;
      }
      previous = target;
      document.dispatchEvent(new CustomEvent('night-reading', {detail:target}));
      showDigits(target);
      state.textContent = special ? labels[4] : labels[3];
      caption.textContent = special ? 'El Psy Kongroo' : target + ' %';
      guideReading(false);
      live.textContent = [state.textContent, target + '%', special ? 'El Psy Kongroo' : '', guide.hidden ? '' : message.textContent].filter(Boolean).join(' ');
      meter.dataset.phase = special ? 'gate' : 'stable';
      retry.removeAttribute('aria-disabled');
    }
    roll();
  }

  window.openWorldline = function () {
    if (!meter) createMeter();
    if (meter.open) return;
    clearTimeout(task);
    count = 0;
    meter.dataset.phase = 'ready';
    const lang = document.documentElement.lang.toLowerCase().split('-')[0];
    labels = words[lang] || words.zh;
    tips = hints[lang] || hints.zh;
    meter.querySelector('#wl-title').textContent = labels[0];
    meter.querySelector('.wl-close').setAttribute('aria-label', labels[5]);
    retry.querySelector('span').textContent = labels[1];
    meter.showModal();
    shift();
  };

  // Shared links should use the visitor’s saved language, just like the clock.
  const followLink = () => {
    if (location.hash === '#worldline') window.openWorldline();
  };
  document.addEventListener('DOMContentLoaded', followLink, { once: true });
  window.addEventListener('hashchange', followLink);
})();
