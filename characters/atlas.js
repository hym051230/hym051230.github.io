// Character pages share an album and a spoiler preference, never a visitor account.
window.journeys = {};
window.atlas = (() => {
  'use strict';
  const sections=['atlas','ties','lines','looks','saved'];
  const sensitive={nazuna:[],kurisu:[4,5,6],ichigo:[1,2,5,6,12,13],cc:[4,6,8]};
  const secret=(id,n)=>sensitive[id].includes(n)||!!window.storyFrames[id][n-1]?.spoiler;
  const home=(id,safe)=>safe&&id==='ichigo'?7:1;
  function render(ctx){
    const {id,area,section,t,who,frame,people,collect,isCollected,saved,openSaved,masked,spoilerFree,chooseHero,hero,signal,icon}=ctx;
    const data=window.characterAtlas[id],tr=a=>t(...a);
    const links=[t('成长轨迹','Timeline','歩み'),t('人物关系','Connections','相関図'),t('台词','Quotes','セリフ'),t('形象切换','Looks','衣装'),t('我的收藏','My album','お気に入り')];
    const no=t('剧透保护中','Spoilers hidden','ネタバレ防止中');
    const visible=row=>!masked(row[0]);
    const entries=data.events.filter(visible), quotes=data.quotes.filter(visible),looks=data.looks.filter(visible);
    let timeline=0,edge=0,line=0,jp=ctx.lang==='ja',look=Math.max(0,looks.findIndex(a=>a[0]===hero())),filter='';
    const num=i=>String(i+1).padStart(2,'0');
    const frameTitle=n=>tr(window.storyFrames[id][n-1].title);
    const scene=n=>`<button class="at-shot" data-art="${n}"><img src="${frame(n)}" alt="${frameTitle(n)}"><span>${icon('expand')}</span></button>`;
    const saveButton=n=>`<button class="at-btn" data-keep="${n}" aria-pressed="${isCollected(n)}">${icon('heart')}${isCollected(n)?t('已收藏','Saved','保存済み'):t('收藏此帧','Save still','この場面を保存')}</button>`;
    const missing=(a,b)=>a.length===b.length?'':`<span class="at-hidden">${icon('lock')}${no} · ${b.length-a.length}</span>`;
    const option=(k,i,now,s)=>`<button data-at="${k}" data-idx="${i}" aria-pressed="${i===now}">${s}</button>`;
    function time(){
      const [n,ref,title,note,path]=entries[timeline];
      return `<div class="at-track">${entries.map((r,i)=>option('time',i,timeline,`<small>${r[1]}</small>${tr(r[2])}`)).join('')}</div>
        <div class="at-spread">${scene(n)}<div class="at-copy"><small>${ref}　/　${num(timeline)} · ${num(entries.length-1)}</small>
        <h3>${tr(title)}</h3><p>${tr(note)}</p><div class="at-row">${saveButton(n)}${path?`<a class="at-btn" href="#${path}">${t('观测 β 线','Visit β','β を観測')}</a>`:''}${missing(entries,data.events)}</div></div></div>`;
    }
    function ties(){
      const friends=people[id].ties.concat(data.others);
      const coords=[[23,20],[77,20],[23,80],[77,80]];
      return `<div class="at-links"><div class="at-graph"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${coords.map(([x,y],i)=>`<path class="${i===edge?'lit':''}" d="M50 50L${x} ${y}"/>`).join('')}</svg>
       <div class="at-center"><img alt="${who(id)}" src="${frame(home(id,spoilerFree))}"></div>
       ${friends.map((name,i)=>option('edge',i,edge,tr(name))).join('')}</div>
       <article class="at-copy"><small>${who(id)}　/　${num(edge)}</small><h3>${tr(friends[edge])}</h3><p>${tr(data.edges[edge])}</p>
       <a class="at-btn" href="#profile">${icon('book')}${t('查看角色档案','Open profile','プロフィールへ')}</a></article></div>`;
    }
    function lines(){
      const [n,zh,ja,ref]=quotes[line];
      return `<div class="at-quote"><img alt="" src="${frame(n)}"><div class="at-copy">
        <div class="at-row"><small>${who(id)} · ${ref||t('台词选录','Selected lines','セリフ集')}</small>
        <button class="at-btn" data-at="lang" lang="${jp?'zh':'ja'}">${jp?'切换至中文':'日本語に切替'}</button></div>
        <blockquote lang="${jp?'ja':'zh'}">「${jp?ja:zh}」</blockquote>
        <div class="at-row">${quotes.map((q,i)=>option('line',i,line,num(i))).join('')}${missing(quotes,data.quotes)}</div>
      </div></div>`;
    }
    function wardrobe(){
      const [n,...title]=looks[look];
      return `<div class="at-spread">${scene(n)}<article class="at-copy"><small>${who(id)}　/　${num(look)}</small>
       <h3>${tr(title)}</h3><p>${frameTitle(n)}</p>
       <div class="at-row"><button class="at-btn" data-at="cover" aria-pressed="${hero()===n}">${icon(hero()===n?'check':'art')}${hero()===n?t('当前页首图','Current hero','現在の表紙'):t('设为角色页首图','Set page cover','このページの表紙にする')}</button>${saveButton(n)}</div></article></div>
       <div class="at-roll">${looks.map(([n,...name],i)=>option('look',i,look,`<img alt="" src="${frame(n)}"><span>${tr(name)}</span>`)).join('')}</div>${missing(looks,data.looks)}`;
    }
    function album(){
      const all=saved(),open=all.filter(([i,n])=>!masked(n,i)), shown=open.filter(([i])=>!filter||i===filter);
      const filters=['',...Object.keys(people)];
      return `<div class="at-row">${filters.map((i,k)=>option('filter',k,filters.indexOf(filter),(i?who(i):t('全部','All','すべて'))+' · '+open.filter(([person])=>!i||person===i).length)).join('')}${missing(open,all)}</div>
        ${shown.length?`<div class="at-album">${shown.map(([i,n],k)=>`<figure>
          <button data-at="preview" data-idx="${k}"><img src="../assets/stories/${i}-${n}.jpg" alt="${tr(window.storyFrames[i][n-1].title)}" loading="lazy"></button>
          <figcaption><a href="./${i}.html#gallery">${who(i)}</a><button class="at-btn" data-at="remove" data-idx="${k}" aria-label="${t('取消收藏','Remove','解除')} · ${tr(window.storyFrames[i][n-1].title)}">${icon('heart')}</button></figcaption>
        </figure>`).join('')}</div>`:`<div class="at-empty">${icon('heart')}<p>${t('打开原番画面，点爱心就能收进这里。','Open an anime still and tap the heart to keep it here.','アニメの場面を開き、ハートを押して保存。')}</p>
        <a class="at-btn" href="./${filter||id}.html#gallery">${t('去画廊','Browse gallery','ギャラリーへ')}</a></div>`}`;
    }
    const panels={atlas:time,ties,lines,looks:wardrobe,saved:album};
    function draw(){
      area.innerHTML=`<div class="atlas"><nav class="at-tabs" aria-label="${t('人物志目录','Atlas','人物録')}">${sections.map((s,i)=>`<a href="#${s}" ${section===s?'aria-current="location"':''}>${links[i]}${s==='saved'?' · '+saved().length:''}</a>`).join('')}</nav>
      <div class="at-panel" aria-live="polite">${panels[section]()}</div></div>`;
    }
    area.addEventListener('click',e=>{
      const b=e.target.closest('[data-at],[data-keep]');if(!b)return;
      const k=Number(b.dataset.idx), action=b.dataset.at;
      const list=()=>saved().filter(([i,n])=>!masked(n,i)&&(!filter||i===filter));
      if(b.dataset.keep)collect(+b.dataset.keep);
      else if(action==='time')timeline=k;
      else if(action==='edge')edge=k;
      else if(action==='line')line=k;
      else if(action==='lang')jp=!jp;
      else if(action==='look')look=k;
      else if(action==='cover')chooseHero(looks[look][0]);
      else if(action==='filter')filter=['',...Object.keys(people)][k];
      else if(action==='remove'){const [i,n]=list()[k];collect(n,i)}
      else if(action==='preview')return openSaved(list(),k);
      draw();
      const selector=b.dataset.keep?'[data-keep]':`[data-at="${action}"]`+(Number.isInteger(k)?`[data-idx="${k}"]`:'');
      area.querySelector(selector)?.focus({preventScroll:true});
    },{signal});
    document.querySelector('#view').addEventListener('close',draw,{signal});
    draw();
  }
  return {sections,secret,home,render};
})();
