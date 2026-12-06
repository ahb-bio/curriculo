document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('mobile-menu');
  const nav = document.getElementById('main-menu');
  const settings = document.getElementById('settings-btn');
  const dropdown = document.getElementById('settings-dropdown');
  const theme = document.getElementById('theme-toggle');
  const isCompact = matchMedia('(max-width: 840px)');
  const lang = document.documentElement.lang.split('-')[0];
  const labels = {pt:['Claro','Escuro'],en:['Light','Dark'],es:['Claro','Oscuro'],fr:['Clair','Sombre'],de:['Hell','Dunkel']}[lang] || ['Light','Dark'];
  const setMenu = (open) => {
    nav?.classList.toggle('active',open);
    menu?.setAttribute('aria-expanded',String(open));
  };
  const setSettings = (open) => {
    dropdown?.classList.toggle('show',open);
    settings?.setAttribute('aria-expanded',String(open));
  };
  const setTheme = (dark,persist=false) => {
    document.body.classList.toggle('dark-mode',dark);
    if (theme) {theme.textContent=labels[dark?0:1];theme.setAttribute('aria-pressed',String(dark));}
    if (persist) try {localStorage.setItem('theme',dark?'dark':'light');} catch {}
  };
  try {setTheme(localStorage.getItem('theme')==='dark');} catch {setTheme(false);}
  theme?.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark-mode'),true));
  menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  settings?.addEventListener('click',()=>setSettings(settings.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('click',e=>{
    if (!dropdown?.contains(e.target) && !settings?.contains(e.target)) setSettings(false);
    if (isCompact.matches && !nav?.contains(e.target) && !menu?.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if (e.key!=='Escape') return;
    if (dropdown?.classList.contains('show')) {setSettings(false);settings?.focus();}
    else if (nav?.classList.contains('active')) {setMenu(false);menu?.focus();}
  });
  isCompact.addEventListener('change',()=>{setMenu(false);setSettings(false);});
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  links.forEach(l=>l.addEventListener('click',()=>{
    setMenu(false);setSettings(false);
    if(isCompact.matches){
      const target=document.getElementById(l.hash.slice(1));
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
    }
  }));
  const items = links.map(l=>[l,document.getElementById(l.hash.slice(1))]).filter(([,el])=>el);
  function active(){
    let selected=items[0]?.[0];
    for(const [link,el] of items) if(el.getBoundingClientRect().top<=135) selected=link;
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4) selected=items.at(-1)?.[0];
    for(const l of links){
      l.classList.toggle('active',l===selected);
      if (l===selected) l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll',active,{passive:true});
  active();

  let toRestore=[];
  const showAuthors=()=>{toRestore=[...document.querySelectorAll('.author-disclosure:not([open])')];toRestore.forEach(d=>d.open=true);};
  const restoreAuthors=()=>{toRestore.forEach(d=>d.open=false);toRestore=[];};
  window.addEventListener('beforeprint',showAuthors);
  window.addEventListener('afterprint',restoreAuthors);
});
