// Still Awake? · Cover selection, language, image viewer and navigation
const $ = selector => document.querySelector(selector);
const hero = $('#home');
const viewer = $('#viewer');

// 第一张是默认封面，后面的图片由「换一张」依次显示。
const cast = [
  { id:'nazuna', zh:['七草荠','彻夜之歌'], en:['Nazuna Nanakusa','Call of the Night'], ja:['七草ナズナ','よふかしのうた'],
    images:['nazuna-alt2.jpg','midnight.png','avatar.jpg','nazuna-alt.jpg'], portrait:2 },
  { id:'kurisu', zh:['牧濑红莉栖','命运石之门'], en:['Kurisu Makise','Steins;Gate'], ja:['牧瀬紅莉栖','STEINS;GATE'],
    images:['kurisu.png','kurisu-alt.jpg'] },
  { id:'mugetsu', zh:['黑崎一护','BLEACH · 无月'], en:['Ichigo Kurosaki','BLEACH · Mugetsu'], ja:['黒崎一護','BLEACH · 無月'],
    images:['mugetsu.png','ichigo-alt.jpg'] },
  { id:'cc', theme:'nazuna', zh:['C.C.','反叛的鲁路修'], en:['C.C.','Code Geass'], ja:['C.C.','コードギアス'],
    images:['cc-stars.jpg','cc-revival.jpg','cc-hope.jpg','cc-shield.jpg'] }
];
let lang = 'zh';
try {
  const saved = localStorage.getItem('night-lang');
  if (['zh','en','ja'].includes(saved)) lang = saved;
} catch {}
const t = (zh,en,ja) => ({zh,en,ja})[lang];
const path = file => './assets/' + file;
let current = cast.find(scene => scene.id === hero.dataset.scene) || cast[0];
let index = 0;
let selected, selectedIndex, focusBack;
const tabs = [], portraits = [];

const localTime = new Intl.DateTimeFormat('zh-CN', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});
function tick() { $('#clock').textContent = localTime.format(new Date()); }
tick();
setInterval(tick, 1000);

for (const scene of cast) {
  const button = document.createElement('button');
  button.className = 'thumb ' + scene.id;
  const img = document.createElement('img');
  img.src = path(scene.images[0]);
  img.alt = '';
  img.draggable = false;
  button.append(img);
  button.addEventListener('click', () => setScene(scene));
  tabs.push(button);
  $('.thumbs').append(button);

  const portrait = document.createElement('button');
  portrait.className = 'portrait ' + scene.id;
  const still = img.cloneNode();
  still.src = path(scene.images[scene.portrait || 0]);
  const label = document.createElement('span');
  label.append(document.createElement('strong'),document.createElement('small'));
  portrait.append(still, label, $('.scene-label svg').cloneNode(true));
  portrait.addEventListener('click', () => openArt(scene,scene.portrait || 0));
  portraits.push(portrait);
  $('#portraits').append(portrait);
}

// Wait for the next still to decode, then crossfade entire compositions.
// Each layer keeps its own framing while the next image loads.
let changeToken = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
async function reveal(scene,file) {
  const token = ++changeToken;
  const active = hero.querySelector('.backdrop:not(.leaving)');
  const source = path(file);
  if (active.querySelector('img').getAttribute('src') === source) return;
  const image = new Image();
  image.alt = '';
  image.className = 'wall';
  image.src = source;
  try { await image.decode(); } catch {
    if (!image.naturalWidth) return;
  }
  if (token !== changeToken) return;
  const layer = active.cloneNode(true);
  layer.dataset.scene = scene.id;
  layer.dataset.image = file.split('.')[0];
  layer.querySelector('img').replaceWith(image);
  active.classList.add('leaving');
  active.after(layer);
  document.documentElement.dataset.theme = scene.theme || scene.id;
  if (!reduced.matches && layer.animate) {
    const fade = layer.animate([{opacity:0},{opacity:1}],{
      duration:620, easing:'cubic-bezier(.27,.04,.2,1)'
    });
    await fade.finished.catch(()=>{});
  }
  active.remove();
}

function setScene(scene, position=0) {
  current = scene;
  index = position;
  hero.dataset.scene = scene.id;
  hero.dataset.variant = String(index);
  const file = scene.images[index];
  hero.dataset.image = file.split('.')[0];
  reveal(scene,file);
  const [name, work] = scene[lang];
  $('#sceneName').textContent = name;
  $('#sceneWork').textContent = work;
  $('#artworkBtn').setAttribute('aria-label', t('查看'+name+'完整封面','View full image of '+name,name+'の画像を開く'));
  $('#artworkBtn').title = t('查看完整封面','View full image','画像を開く');
  $('#cycle').hidden = scene.images.length < 2;
  $('#position').textContent = (index+1) + ' / ' + scene.images.length;
  tabs.forEach((tab,i) => tab.setAttribute('aria-pressed',String(cast[i] === scene)));
}

function translate() {
  document.documentElement.lang = t('zh-CN','en','ja');
  $('meta[name="description"]').content = t('往事却寻的个人主页','hym.H&h · Player Profile','hym.H&h · プレイヤープロフィール') + ' — Apex Legends S30 Split 1 Predator #505 · Rainbow Six Siege Y7–Y11 Champion · Ghostrunner · Genshin Impact';
  for (const a of document.querySelectorAll('[data-en]')) {
    a.dataset.zh ??= a.textContent;
    a.textContent = a.dataset[lang];
  }
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed',String(b.lang.startsWith(lang))));
  $('.identity').setAttribute('aria-label',t('查看往事却寻的头像','View profile picture','プロフィール画像を表示'));
  $('nav').setAttribute('aria-label',t('站内导航','Navigation','ナビゲーション'));
  $('.highlights').setAttribute('aria-label',t('竞技段位','Ranked highlights','ランク実績'));
  $('#clock').setAttribute('aria-label',t('本地时间','Local time','現地時刻'));
  $('#discordBtn').title = t('复制 Discord 用户名','Copy Discord username','Discordのユーザー名をコピー');
  $('#discordBtn').setAttribute('aria-label',$('#discordBtn').title+' hym.h');
  $('#uid').title = t('复制 UID','Copy UID','UIDをコピー');
  $('#uid').setAttribute('aria-label',$('#uid').title+' '+$('#uid span').textContent);
  $('.uid-status').textContent = '';
  $('.feedback').textContent = '';
  $('.thumbs').setAttribute('aria-label',t('切换首页角色插画','Choose a character','キャラクターを選択'));
  $('.close').setAttribute('aria-label',t('关闭大图','Close image','画像を閉じる'));
  for (const badge of document.querySelectorAll('.badge')) {
    const account = $('.game.' + badge.dataset.profile + ' a');
    const handle = account.textContent.trim();
    const game = badge.dataset.profile === 'apex' ? 'Apex Legends' : 'Rainbow Six Siege';
    badge.href = account.href;
    badge.target = '_blank';
    badge.rel = 'noopener noreferrer';
    const title = t('打开 '+handle+' 的战绩页','View '+handle+' on '+account.nextElementSibling.textContent,handle+'の戦績を見る');
    badge.title = account.title = title;
    account.setAttribute('aria-label',title);
    badge.setAttribute('aria-label',[game,badge.querySelector('strong').textContent,badge.querySelector('em').textContent,title].join(' · '));
  }
  cast.forEach((scene,i) => {
    const [name,work] = scene[lang];
    tabs[i].title = name + ' · ' + work;
    tabs[i].setAttribute('aria-label',t('切换至'+name,'Show '+name,name+'に切り替え'));
    portraits[i].setAttribute('aria-label',t('查看'+name+'原图','View '+name,name+'の画像を表示')+' · '+work);
    portraits[i].querySelector('strong').textContent = name;
    portraits[i].querySelector('small').textContent = work;
  });
  setScene(current,index);
  syncNav();
  document.dispatchEvent(new Event('night-language'));
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  lang = b.lang.split('-')[0];
  try { localStorage.setItem('night-lang',lang); } catch {}
  translate();
}));

function refreshViewer() {
  const [name,work] = selected.labels ? selected.labels[selectedIndex][lang] : selected[lang];
  $('#fullArt').src = path(selected.images[selectedIndex]);
  $('#fullArt').alt = [name, work].filter(Boolean).join(' · ');
  $('#fullTitle').textContent = name;
  $('#fullWork').textContent = work || '';
  $('#fullWork').hidden = !work;
  $('#cycleFull').hidden = selected.images.length < 2;
  $('#cycleFull b').textContent = (selectedIndex+1)+' / '+selected.images.length;
  $('#setScene').hidden = !cast.includes(selected) || (selected === current && selectedIndex === index);
  $('#openShot').hidden = cast.includes(selected);
  $('#openShot').href = path(selected.images[selectedIndex]);
  viewer.dataset.scene = selected.id;
}
function openArt(scene,i) {
  focusBack = document.activeElement;
  selected = scene;
  selectedIndex = i;
  refreshViewer();
  viewer.showModal();
}
$('.identity').addEventListener('click', () => openArt(cast[0],cast[0].portrait));
$('#showcase').addEventListener('click', () => openArt({
  id:'account', zh:['原神 · 角色展柜','往事却寻'], en:['Genshin Impact','Character showcase'], ja:['原神 · キャラ展示','往事却寻'],
  images:['genshin-profile.png']
},0));
$('#artworkBtn').addEventListener('click', () => openArt(current,index));
$('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => focusBack?.focus({preventScroll:true}));
$('#setScene').addEventListener('click', () => {
  setScene(selected, selectedIndex);
  focusBack = tabs[cast.indexOf(selected)];
  viewer.close();
  try { history.replaceState(null,'','#home'); } catch { location.hash = 'home'; }
  window.scrollTo({top:0,behavior:'instant'});
});
$('#cycle').addEventListener('click', () => setScene(current, (index+1)%current.images.length));
function rotateFull(step=1) {
  selectedIndex = (selectedIndex + step + selected.images.length) % selected.images.length;
  if (selected.onView) selected.onView(selectedIndex);
  refreshViewer();
}
$('#cycleFull').addEventListener('click', () => rotateFull());
document.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
  const step = event.key === 'ArrowLeft' ? -1 : 1;
  if (viewer.open) { event.preventDefault(); rotateFull(step); return; }
  if (document.querySelector('dialog[open]') || event.target.closest('video, input, select, #night-choice') ||
      hero.getBoundingClientRect().bottom < innerHeight / 2) return;
  event.preventDefault();
  setScene(cast[(cast.indexOf(current) + step + cast.length) % cast.length]);
  if (tabs.includes(event.target)) tabs[cast.indexOf(current)].focus({preventScroll:true});
});

async function copyValue(button,feedback) {
  const source = button.querySelector('span');
  const handle = source.textContent;
  let copied = false;
  try {
    await navigator.clipboard.writeText(handle);
    copied = true;
  } catch {
    const text = document.createElement('textarea');
    text.value = handle;
    text.style.cssText = 'position:fixed;left:0;bottom:0;opacity:0';
    document.body.append(text);
    text.select();
    try { copied = document.execCommand('copy'); } catch {}
    text.remove();
    button.focus({preventScroll:true});
  }
  if (!copied) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(source);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  feedback.textContent = (copied ? t('已复制 ','Copied ','コピーしました　') : t('请手动复制 ','Copy manually ','手動でコピー　')) + handle;
  clearTimeout(feedback.timer);
  feedback.timer = setTimeout(() => { feedback.textContent = ''; }, 2600);
}
$('#discordBtn').addEventListener('click', () => copyValue($('#discordBtn'),$('.feedback')));
$('#uid').addEventListener('click', () => copyValue($('#uid'),$('.uid-status')));

const links = Array.from(document.querySelectorAll('nav a'));
function syncNav() {
  $('.top').classList.toggle('scrolled',scrollY > 32);
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  let active = 0;
  links.forEach((link,i) => {
    if (atEnd || $(link.hash).getBoundingClientRect().top <= Math.min(innerHeight * .38,280)) active = i;
  });
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
translate();
window.addEventListener('scroll',syncNav,{passive:true});
window.addEventListener('resize',syncNav);
