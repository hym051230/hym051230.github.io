// Still Awake? · D-Mail and Zangetsu. All choices stay on this device.
(() => {
  'use strict';

  const pad = value => String(value).padStart(2, '0');
  const icon = path => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`;
  const play = icon('M7 4 20 12 7 20Z');
  const expand = icon('M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15');
  const lock = icon('M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17');
  const tick = icon('M4 12 9 17 20 6');
  const distinct = (items, keys) => Array.from(new Set(Array.isArray(items) ? items.filter(k => keys.includes(k)) : []));

  window.rooms.kurisu = ctx => {
    const {area, state, t} = ctx;
    // The readings and timecodes are from PARALLAX / ECHO. The D-Mails are prompts for visitors.
    const entries = [
      {
        mail: t('路过实验室时，停一停。', 'Stop by the lab on your way back.', '帰りにラボに寄って。'),
        value: '1.130205', photo: 2, color: '#ffb477',
        label: t('屏幕里的天台', 'A rooftop inside a screen', '画面の中の屋上'),
        observation: t('实验室的显示器里藏着一部红色手机。镜头先退进显示器，再从手机里穿出来，音乐也跟着从窄变宽。',
          'Inside the lab monitor is a red phone. As the shot pulls into the monitor and out through the phone, the stereo field narrows and opens up again.',
          'ラボのモニターの中に赤い携帯。カメラがモニターに引き込まれ、携帯を抜けると、いったん狭まった音の広がりも戻る。'),
        cue: 11.67, clock: '00:11.67'
      },
      {
        mail: t('别挂电话，再等一秒。', 'Stay on the line one second longer.', 'あと一秒、電話を切らないで。'),
        value: '0.571015', photo: 4, color: '#ff9b9c',
        label: t('没说完的那句话', 'The unfinished sentence', '言いかけた言葉'),
        observation: t('红莉栖开口时，冈部的眼睛出现在画面两侧。先听断线后的余音，再看 40 秒整切入的落日。',
          'As Kurisu speaks, Okabe’s eyes appear on both sides. Listen for the echo of the dropped call just before the cut to sunset at 00:40.',
          '紅莉栖が話し始めると、画面の両側に岡部の目が浮かぶ。通話が切れた余韻のあと、ちょうど40秒で夕景に変わる。'),
        cue: 38.75, clock: '00:38.75'
      },
      {
        mail: t('再看一眼她的眼睛。', 'Look into her eyes one more time.', 'もう一度、彼女の目を見て。'),
        value: '1.048596', photo: 6, color: '#b3d7ff',
        label: t('瞳孔里的两次倒影', 'Two reflections', '瞳に映る二つの記憶'),
        observation: t('片头的 39 帧，瞳孔里倒映着一串数字。到了这里，剪辑跟着虹膜的亮点移动，把实验室和路灯下的两次吻叠在一起。',
          'The first 39 frames reflect numbers in her eye. Here the edit tracks a glint in the iris to match two kisses, one in the lab and one under a streetlight.',
          '冒頭の39フレーム、瞳に映るのは数字。ここでは虹彩の光を追って、ラボと街灯の下での二度のキスを重ねている。'),
        cue: 71.83, clock: '01:11.83'
      }
    ];
    const values = entries.map(entry => entry.value);
    state.lines = distinct(state.lines, values);
    let current = entries.find(entry => entry.value === state.dmail && state.lines.includes(entry.value));
    let choice = entries.find(entry => !state.lines.includes(entry.value)) || current || entries[0];
    const q = selector => area.querySelector(selector);
    area.innerHTML = `
      <div class="rx-area">
        <div class="rx-grid">
          <div class="rx-meter">
            <img alt="" class="rx-still" loading="lazy">
            <div class="rx-top">
              <span class="rx-label">${t('世界线变动率','Divergence','世界線変動率')}</span>
              <button type="button" class="rx-icon" aria-label="${t('查看画面','Open still','画像を開く')}">${expand}</button>
            </div>
            <div class="rx-display">
              <div class="rx-tubes" aria-hidden="true"></div>
              <div class="rx-meterrow">
                <output aria-live="polite"></output>
                <button class="rx-link rx-wl" type="button">${t('打开辉光仪表','Open meter','メーターを開く')} ↗</button>
              </div>
            </div>
          </div>
          <form class="rx-write">
            <fieldset>
              <legend>D-Mail</legend>
              <p>${t('选一条短信寄给过去的自己。只在此页模拟。','Choose a message for your past self. This stays on the page.','過去の自分に送る一通を選ぶ。ページ内だけのシミュレーション。')}</p>
              ${entries.map((entry,i) => `<label class="rx-choice">
                <input type="radio" name="rx-mail" value="${i}" ${entry === choice ? 'checked' : ''}>
                <span>${entry.mail}</span><small></small>
              </label>`).join('')}
            </fieldset>
            <button class="rx-send" type="submit">${icon('M3 11 21 3 14 21 11 13ZM11 13 21 3')}${t('发送 D-Mail','Send D-Mail','Dメールを送る')}</button>
          </form>
        </div>
        <div class="rx-record">
          <div class="rx-tray">
            <span class="rx-label rx-count"></span>
            <div class="rx-lines" role="group" aria-label="${t('已观测的世界线','Observed world lines','観測した世界線')}">
              ${entries.map(() => '<button type="button"></button>').join('')}
            </div>
          </div>
          <div class="rx-observation" aria-live="polite" aria-atomic="true" hidden>
            <div><h4></h4><p></p></div>
            <button type="button" class="rx-cue"></button>
          </div>
          <div class="rx-locked"></div>
          <details class="rx-secret" hidden>
            <summary>${t('隐藏实验记录 · 把片尾接回片头','Hidden log · Closing the loop','隠し実験記録 · 終わりを冒頭へ')}</summary>
            <p>${t('《在你消失的夏天》里，开场的 1.130205 映在眼中。最后不到一秒，1.048596 随继电器的响声缩成一道余光。接回片头，数字又落回同一双眼睛。',
              'The Summer You Disappeared opens with 1.130205 reflected in her eye. In the last second a relay clicks as 1.048596 shrinks to an afterglow. Cut back to the opening and the numbers are in her eye again.',
              '『君が消えた夏』の冒頭、瞳に映るのは1.130205。最後の1秒で、リレーの音とともに1.048596が残光に変わる。冒頭に戻ると、再びその瞳に数字が宿る。')}</p>
            <div class="rx-jumps">
              <button class="rx-cue rx-tail" type="button">${play} 01:30.29</button>
              <span aria-hidden="true">⟶</span>
              <button class="rx-cue rx-start" type="button">${play} 00:00.00</button>
            </div>
          </details>
        </div>
      </div>`;
    const found = t('已观测', 'Logged', '観測済');
    function render() {
      const count = state.lines.length;
      const value = current?.value || '0.000000';
      q('.rx-area').style.setProperty('--rx-glow', current?.color || entries[0].color);
      q('.rx-still').src = ctx.frame(current?.photo || 2);
      q('.rx-tubes').innerHTML = Array.from(value, digit => `<span>${digit}</span>`).join('');
      q('output').textContent = current ? found + ' · ' + value + '%' : t('等待来信','Awaiting D-Mail','受信待機中');
      q('.rx-count').textContent = t('世界线','World lines','世界線') + '　' + count + ' / 3';
      area.querySelectorAll('.rx-lines button').forEach((btn, i) => {
        const entry = entries[i];
        const seen = state.lines.includes(entry.value);
        btn.disabled = !seen;
        btn.setAttribute('aria-pressed', String(current === entry));
        btn.textContent = seen ? entry.value : '?.??????';
        btn.setAttribute('aria-label', seen ? found + ' ' + entry.value : t('未观测','Not logged','未観測') + ' ' + (i+1));
      });
      area.querySelectorAll('.rx-choice small').forEach((mark,i) => {
        mark.textContent = state.lines.includes(entries[i].value) ? '✓ ' + found : '';
      });
      q('.rx-observation').hidden = !current;
      if (current) {
        q('.rx-observation h4').textContent = current.label;
        q('.rx-observation p').textContent = current.observation;
        const cue = q('.rx-observation .rx-cue');
        cue.innerHTML = play + current.clock;
        cue.setAttribute('aria-label', t('查看 MAD 分镜','View MAD scene','MADのシーンを開く') + ' ' + current.clock);
      }
      q('.rx-locked').hidden = count === 3;
      q('.rx-secret').hidden = count !== 3;
      q('.rx-locked').innerHTML = lock + t('三封短信都寄出后，解锁隐藏实验记录。','Send all three messages to unlock the hidden log.','3通すべて送ると、隠し実験記録が開く。');
    }
    function observe(entry) {
      const first = !state.lines.length;
      const wasLocked = state.lines.length < 3;
      current = entry;
      state.dmail = entry.value;
      if (!state.lines.includes(entry.value)) state.lines.push(entry.value);
      ctx.save();
      ctx.setLine(entry.value);
      if (wasLocked && state.lines.length === 3) q('.rx-secret').open = true;
      render();
      if (first) ctx.earn();
    }
    q('.rx-icon').onclick = () => ctx.photo(current?.photo || 2);
    q('.rx-wl').onclick = () => ctx.worldline();
    q('.rx-write').onsubmit = e => {
      e.preventDefault();
      const index = Number(q('input:checked').value);
      observe(entries[index]);
    };
    area.querySelectorAll('.rx-lines button').forEach((btn, i) => {
      btn.onclick = () => {
        area.querySelectorAll('.rx-choice input')[i].checked = true;
        observe(entries[i]);
      };
    });
    q('.rx-observation .rx-cue').onclick = () => ctx.openFilm('summer', current.cue);
    q('.rx-tail').onclick = () => ctx.openFilm('summer', 90.29);
    q('.rx-start').onclick = () => ctx.openFilm('summer', 0);
    render();
  };

  window.rooms.ichigo = ctx => {
    const {t, state, area} = ctx;
    const source = {
      training: 'https://www.tv-tokyo.co.jp/anime/bleach_2012/episodes/episodes02/index.html',
      duels: 'https://www.tv-tokyo.co.jp/anime/bleach_bestbout/episodes/',
      final: 'https://www.tv-tokyo.co.jp/anime/bleach_2012/episodes/episodes26/index.html',
      reforged: 'https://bleach-anime.com/story/?id=13'
    };
    // Timecodes reference the 30 fps chAngE cut sheet, not the source episodes.
    const chapters = [
      {
        title:t('始解','Shikai','始解'), ep:'TV 020', url:source.training,
        name:t('斩月','Zangetsu','斬月'), blade:'shikai', photos:[7,8], frameEp:'TV 058',
        note:t('在浦原的特训中，一护听清了刀的名字。第一次喊出「斩月」，巨大的刀身便有了轮廓。',
          'During Urahara’s training, Ichigo finally hears his sword’s name. He calls out “Zangetsu” and the broad blade takes shape.',
          '浦原との特訓でようやく聞き取れた刀の名。「斬月」と叫ぶと、大きな刃が姿を現す。')
      },
      {
        title:t('卍解','Bankai','卍解'), ep:'TV 058', url:source.duels,
        name:t('天锁斩月','Tensa Zangetsu','天鎖斬月'), blade:'bankai', photos:[9,10],
        note:t('面对白哉的千本樱景严，一护使出了卍解。宽大的斩月缩成一柄纤细的黑刀，一护的速度也随之改变。',
          'Against Byakuya’s Senbonzakura Kageyoshi, Ichigo releases his Bankai. The broad blade slims to a black sword and Ichigo moves faster.',
          '白哉の千本桜景厳を前に、一護が卍解する。大きな斬月は細い黒刀へ。そこから一護の速さが変わる。')
      },
      {
        title:t('虚化','Hollowfication','虚化'), ep:'TV 166', url:source.duels, photos:[3,11],
        name:t('面具之下','Behind the mask','仮面の下'), cue:21.6,
        note:t('葛力姆乔的虚闪袭向织姬。一护戴上面具挡在她身前，想保护的人却被他的模样吓住了。',
          'When Grimmjow’s Cero threatens Orihime, Ichigo puts on his mask to shield her. The sight of him terrifies the very person he came to protect.',
          'グリムジョーの虚閃から織姫を護るため、一護は仮面を着ける。その姿を見て、護ろうとした織姫が怯えてしまう。')
      },
      {
        title:t('无月','Mugetsu','無月'), ep:'TV 309', url:source.final, photos:[1,12],
        name:t('最后的月牙天冲','The Final Getsuga Tenshō','最後の月牙天衝'), cue:34.3,
        note:t('黑焰从手心映进眼睛。一护自己成为月牙，斩出无月。画面从黑暗切回白色，力量也随之散去。',
          'Black flames pass from hand to eye. Ichigo becomes Getsuga itself and unleashes Mugetsu. The darkness cuts to white as his power slips away.',
          '掌の黒い炎が瞳に映る。一護は自ら月牙となり、無月を放つ。暗転から白へ。力もまた消えていく。')
      },
      {
        title:t('双刀','Twin blades','二刀'), ep:'TYBW 013', url:source.reforged,
        name:t('重铸的斩月','Zangetsu reforged','打ち直された斬月'), blade:'twin', cue:60.15, photos:[6,13],
        note:t('一护得知自己的身世，回到了凤凰殿。画面里的一道斜缝在副歌处打开，长短两柄斩月终于同框。',
          'After learning his origins, Ichigo returns to the Hōōden. On the chorus, a diagonal slit opens to frame both blades of Zangetsu, one long and one short.',
          '自らの出生を知り、鳳凰殿に戻る一護。サビとともに斜めの隙間が開き、長短二振りの斬月が一つの画面に収まる。')
      }
    ];
    const cues = [
      [25.5, '00:25', t('月牙','Crescent','三日月')],
      [50.12, '00:50', t('炉火','Forge','炉の火')],
      [92.57, '01:32', t('挥刀','The cut','一閃')]
    ];
    const q = selector => area.querySelector(selector);
    const blades = chapters.filter(item => item.blade);
    state.blades = distinct(state.blades, blades.map(item => item.blade));
    const unlocked = () => state.blades.length === blades.length;
    const remembered = chapters.findIndex(item => item.ep === state.stage);
    let active = remembered < 0 || (remembered === 3 && !unlocked()) ? 0 : remembered;
    const position = Number.isFinite(state.slash) ? Math.min(100, Math.max(0, state.slash)) : 50;
    const label = t('拖动刀光，对比漫画与 MAD','Drag the blade to compare manga and MAD','刃を動かして漫画とMADを見比べる');
    area.innerHTML = `
      <div class="zs-area">
        <div class="zs-grid">
          <div class="zs-compare">
            <div class="zs-split">
              <img class="zs-color" loading="lazy" src="../assets/mad/ichigo.jpg" alt="${t('花瓣间挥刀','Ichigo swings through falling petals','花びらの中で刀を振る一護')}">
              <img class="zs-ink" loading="lazy" src="../assets/mugetsu.png" alt="${t('无月漫画图','Mugetsu manga panel','無月の原作画')}">
              <div class="zs-cut" aria-hidden="true"><span>‹　›</span></div>
              <input aria-label="${label}" type="range" min="0" max="100" value="${position}">
            </div>
            <div class="zs-actions"><span>${label}</span>
              <button type="button" class="rx-link zs-flip"></button>
            </div>
          </div>
          <div class="zs-shots">
            <span class="rx-label">${t('MAD 分镜','Storyboard','MADのカット')}</span>
            <h4>chAngE</h4>
            ${cues.map(([sec,clock,caption]) => `<button type="button" data-start="${sec}">
              <time>${clock}</time> <span>${caption}</span> ${play}</button>`).join('')}
          </div>
        </div>
        <div class="zs-timeline">
          <div class="zs-header">
            <h4>${t('一护的形态','Ichigo’s forms','一護の姿')}</h4>
            <span class="rx-label zs-count" aria-live="polite"></span>
          </div>
          <div class="zs-ticks" role="group" aria-label="${t('形态时间轴','Timeline','変遷')}">
            ${chapters.map((step,i) => `<button type="button" data-step="${i}"><small></small><strong></strong></button>`).join('')}
          </div>
          <div class="zs-focus">
            <div class="zs-stills"></div>
            <div class="zs-note" aria-live="polite" aria-atomic="true">
              <div class="zs-title"><h4></h4><a target="_blank" href="#" rel="noopener noreferrer"></a></div>
              <p></p>
              <div class="rx-jumps">
                <button type="button" class="zs-collect"></button>
                <button type="button" class="rx-cue zs-cue"></button>
              </div>
            </div>
          </div>
          <div class="zs-hint" role="status"></div>
        </div>
      </div>`;
    const split = q('.zs-split');
    const range = q('.zs-split input');
    const flip = q('.zs-flip');
    function showSplit() {
      const x = range.valueAsNumber;
      // Flatten the angle near either edge so each original can be viewed in full.
      const delta = Math.min(9, x, 100 - x);
      split.style.setProperty('--zs-x', x+'%');
      split.style.setProperty('--zs-skew', Math.atan(2 * delta / (100 * 9 / 16))+'rad');
      q('.zs-ink').style.clipPath = `polygon(0 0, ${x+delta}% 0, ${x-delta}% 100%, 0 100%)`;
      flip.textContent = x === 100 ? t('查看彩色','Show color','カラーを見る')
        : x === 0 ? t('恢复对比','Compare','比較に戻る') : t('查看漫画','Show manga','漫画を見る');
      range.setAttribute('aria-valuetext', t('漫画 ','Manga ','漫画 ') + x + '%, MAD ' + (100-x) + '%');
    }
    function stamp() {
      state.slash = range.valueAsNumber;
      ctx.save();
      ctx.earn();
    }
    range.oninput = showSplit;
    range.onchange = stamp;
    flip.onclick = () => {
      const x = range.valueAsNumber;
      range.value = x === 100 ? 0 : x === 0 ? 50 : 100;
      showSplit();
      stamp();
    };
    area.querySelectorAll('.zs-shots button').forEach(btn => {
      btn.onclick = () => ctx.openFilm('ichigo', Number(btn.dataset.start));
    });
    const collect = q('.zs-collect');
    const peek = q('.zs-cue');
    const hint = q('.zs-hint');
    const steps = area.querySelectorAll('.zs-ticks button');
    function paint() {
      const ready = unlocked();
      const stage = chapters[active];
      const collected = state.blades.includes(stage.blade);
      q('.zs-count').textContent = t('斩魄刀收藏','Zanpakutō collected','斬魄刀コレクション') + '　' + state.blades.length + ' / ' + blades.length;
      steps.forEach((btn,i) => {
        const item = chapters[i], sealed = i === 3 && !ready;
        const acquired = state.blades.includes(item.blade);
        btn.disabled = sealed;
        btn.setAttribute('aria-pressed', String(i===active));
        btn.querySelector('small').innerHTML = (acquired ? tick : '') + item.ep;
        btn.querySelector('strong').innerHTML = sealed ? lock + ' ???' : item.title;
      });
      const stills = q('.zs-stills');
      stills.replaceChildren(...stage.photos.map((n,i) => {
        const shot = document.createElement('button');
        shot.type = 'button';
        shot.className = 'zs-plaque';
        shot.dataset.frame = n;
        const label = t(...window.storyFrames.ichigo[n-1].title);
        shot.setAttribute('aria-label',t('查看原图','View still','画像を開く')+' · '+label);
        shot.innerHTML = `<img alt="" src="${ctx.frame(n)}">
          ${!i && stage.frameEp ? '<small>'+t('画面','Still','場面')+' · '+stage.frameEp+'</small>' : ''}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>`;
        shot.onclick = () => ctx.photo(i+1,stage.photos);
        return shot;
      }));
      q('.zs-note h4').textContent = stage.name;
      const link = q('.zs-title a');
      link.href = stage.url;
      link.textContent = stage.ep+' ↗';
      link.setAttribute('aria-label', t('官方剧情简介 ','Official synopsis ','公式あらすじ ')+stage.ep);
      q('.zs-note p').textContent = stage.note;
      collect.hidden = !stage.blade;
      collect.disabled = collected;
      collect.innerHTML = collected ? tick + t('已收录','Collected','収集済み') : '+ ' + t('收录这把刀','Collect blade','刀を収集');
      peek.hidden = !stage.cue;
      if (stage.cue) peek.innerHTML = play + 'chAngE · ' + pad(Math.floor(stage.cue / 60))+':'+pad(Math.floor(stage.cue%60));
      if (ready) {
        hint.innerHTML = tick + t('三种斩月已集齐。','All three blades collected.','斬月が三種揃った。')+
          (active === 3 ? '' : `<button type="button" class="rx-link">${t('打开无月','Reveal Mugetsu','無月を開く')} ↗</button>`);
        const secret = hint.querySelector('button');
        if (secret) secret.onclick = () => { select(3);steps[3].focus({preventScroll:true}); };
      } else {
        hint.innerHTML = lock + t('在始解、卍解和双刀中收录斩月，解锁第四段。','Collect the Shikai, Bankai and twin blades to reveal the fourth chapter.','始解・卍解・二刀の斬月を集めると、第四章が開く。');
      }
    }
    function select(i) {
      active = i;
      state.stage = chapters[i].ep;
      ctx.save();
      paint();
    }
    steps.forEach((btn,i)=>{btn.onclick = () => select(i);});
    peek.onclick = () => ctx.openFilm('ichigo',chapters[active].cue);
    collect.onclick = () => {
      const blade = chapters[active].blade;
      if (!blade || state.blades.includes(blade)) return;
      state.blades.push(blade);
      ctx.save();
      paint();
      if (unlocked()) hint.querySelector('button')?.focus({preventScroll:true});
      else steps[active].focus({preventScroll:true});
    };
    showSplit();
    paint();
  };
})();
