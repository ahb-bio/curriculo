document.addEventListener('DOMContentLoaded',()=>{
  const root=document.documentElement;
  const lang=root.lang.split('-')[0];
  const labels={
    pt:['Animações','ligadas','desligadas'],
    en:['Motion','on','off'],
    es:['Animaciones','activadas','desactivadas'],
    fr:['Animations','activées','désactivées'],
    de:['Animationen','an','aus']
  }[lang]||['Motion','on','off'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 650px)');
  const hero=document.querySelector('.cv-hero');
  const scene=document.querySelector('.work-strip');
  const sceneSticky=scene?.querySelector('.scene-sticky');
  const journey=document.querySelector('#academic-formation .formation-highlight-grid');
  const button=document.createElement('button');
  button.type='button';button.className='motion-toggle print-hide';
  button.setAttribute('aria-label',labels[0]);
  document.querySelector('#settings-dropdown .theme-switch')?.append(button);
  let selected=true;
  try{selected=localStorage.getItem('cv-motion')!=='off';}catch{}
  let animation=null, watching=null;
  const marks=document.querySelectorAll('.science-head');
  const targets=[...document.querySelectorAll('.profile-bio,.affiliation,#academic-formation .formation-card,#citations h2,#citations .citation-card,#publications h2,.publication-item,#projects h2,.project-tabs,.tabbed-projects,#activities h2,#activities .grid-item')];
  const nearby=new Set(), last=new WeakMap();
  let journeyFill=null;
  if(journey){
    journeyFill=document.createElement('span');
    journeyFill.className='journey-progress';journeyFill.setAttribute('aria-hidden','true');
    journey.prepend(journeyFill);
  }
  const clamp=x=>Math.max(0,Math.min(1,x));
  const fmt=v=>v.toFixed(3);
  const active=()=>selected&&!reduced.matches;
  function frame(){
    animation=null;
    if(!active())return;
    const h=innerHeight, y=hero?.getBoundingClientRect(), s=scene?.getBoundingClientRect(), j=journey?.getBoundingClientRect();
    const heroAt=y?clamp((Math.min(y.height,h*.82)-y.bottom)/Math.min(y.height,h*.7)):0;
    const stickyTravel=s&&sceneSticky?Math.max(0,s.height-sceneSticky.offsetHeight):0;
    const sceneAt=s?clamp((h*.90-s.top)/Math.max(h*.56,h*.74+stickyTravel*.85)):0;
    const journeyAt=j?clamp((h*.62-j.top)/Math.max(1,j.height)):0;
    const glyphUpdates=[];
    for(const mark of marks){
      const top=mark.getBoundingClientRect().top;
      if(top>-h*.4&&top<h*1.25)glyphUpdates.push([mark,clamp((h-top)/(h*.86))]);
    }
    const updates=[];
    const rise=compact.matches?12:24;
    for(const el of nearby){
      if(!el.getClientRects().length)continue;
      const r=el.getBoundingClientRect();
      // Subtract the prior visual offset to measure the element’s normal position.
      const prior=last.get(el)??1;
      const top=r.top-(1-prior)*rise;
      const p=clamp((h*.98-top)/Math.min(250,h*.37));
      const eased=1-(1-p)*(1-p);
      updates.push([el,eased]);
    }
    hero?.style.setProperty('--hero-scroll',fmt(heroAt));
    scene?.style.setProperty('--scene',fmt(sceneAt));
    journeyFill?.style.setProperty('--journey',fmt(journeyAt));
    for(const [mark,p] of glyphUpdates)mark.style.setProperty('--glyph',fmt(p));
    for(const [el,p] of updates){
      last.set(el,p);el.style.setProperty('--in-view',fmt(p));
    }
  }
  function schedule(){if(active()&&animation===null)animation=requestAnimationFrame(frame);}
  function toggle(){
    const enabled=active();
    root.classList.toggle('motion-live',enabled);
    root.classList.toggle('motion-off',!enabled);
    button.setAttribute('aria-pressed',String(enabled));
    button.textContent=labels[0]+': '+labels[enabled?1:2];
    button.disabled=reduced.matches;
    if(watching){watching.disconnect();watching=null;}
    nearby.clear();
    for(const el of targets){
      if(enabled)el.setAttribute('data-motion-reveal','');
      else{el.removeAttribute('data-motion-reveal');el.style.removeProperty('--in-view');last.delete(el);}
    }
    if(!enabled)return;
    if('IntersectionObserver' in window){
      watching=new IntersectionObserver(entries=>{
        for(const e of entries){
          if(e.isIntersecting)nearby.add(e.target);else nearby.delete(e.target);
        }
        schedule();
      },{rootMargin:'300px 0px'});
      for(const el of targets)watching.observe(el);
    }else for(const el of targets)nearby.add(el);
    schedule();
  }
  button.addEventListener('click',()=>{
    selected=!selected;
    try{localStorage.setItem('cv-motion',selected?'on':'off');}catch{}
    toggle();
  });
  reduced.addEventListener('change',toggle);
  compact.addEventListener('change',schedule);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  document.addEventListener('input',schedule);
  document.addEventListener('toggle',schedule,true);
  document.addEventListener('click',schedule);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
  toggle();
});
