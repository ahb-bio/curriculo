document.addEventListener('DOMContentLoaded',()=>{
  const lang=document.documentElement.lang.split('-')[0];
  const content={
    pt:['Explorar publicações','Buscar por título, autor ou DOI','Tipo de publicação','Todas','Artigos','Capítulos','Ano','Todos os anos','Nenhuma publicação encontrada.','publicações encontradas','Limpar filtros','Linhas de pesquisa'],
    en:['Explore publications','Search by title, author or DOI','Publication type','All','Articles','Chapters','Year','All years','No publications found.','publications found','Clear filters','Research areas'],
    es:['Explorar publicaciones','Buscar por título, autor o DOI','Tipo de publicación','Todas','Artículos','Capítulos','Año','Todos los años','No se encontraron publicaciones.','publicaciones encontradas','Borrar filtros','Líneas de investigación'],
    fr:['Explorer les publications','Rechercher par titre, auteur ou DOI','Type de publication','Toutes','Articles','Chapitres','Année','Toutes les années','Aucune publication trouvée.','publications trouvées','Effacer les filtres','Axes de recherche'],
    de:['Publikationen entdecken','Nach Titel, Autor oder DOI suchen','Publikationstyp','Alle','Artikel','Kapitel','Jahr','Alle Jahre','Keine Publikationen gefunden.','Publikationen gefunden','Filter zurücksetzen','Forschungsschwerpunkte'],
  };
  const l=content[lang]||content.en;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const mk=(tag,attrs={},label='')=>{
    const el=document.createElement(tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
    if(label)el.textContent=label;
    return el;
  };
  const publication=document.querySelector('#publications');
  if(publication){
    const lists=[...publication.querySelectorAll('.publication-list')];
    const entries=lists.flatMap((list,type)=>[...list.querySelectorAll('.publication-item')].map(el=>{
      const info=el.querySelector('.details')?.textContent||'';
      const years=info.match(/\b(?:19|20)\d{2}\b/g);
      return {el,type,list,year:years?.at(-1)||'',full:clean(el.textContent+' '+(el.querySelector('a')?.href||''))};
    }));
    function clean(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
    const form=mk('form',{class:'paper-tools print-hide','aria-label':l[0]});
    const top=mk('div',{class:'paper-controls'});
    const search=mk('input',{id:'paper-search',type:'search',autocomplete:'off',placeholder:l[1]});
    const year=mk('select',{id:'paper-year'});
    year.append(mk('option',{value:''},l[7]));
    [...new Set(entries.map(x=>x.year).filter(Boolean))].sort((a,b)=>b-a).forEach(y=>year.append(mk('option',{value:y},y)));
    const qwrap=mk('label',{class:'paper-search',for:'paper-search'});
    qwrap.append(mk('span',{},l[1]),search);
    const ywrap=mk('label',{class:'paper-year',for:'paper-year'});
    ywrap.append(mk('span',{},l[6]),year);
    top.append(qwrap,ywrap);
    const bottom=mk('div',{class:'paper-meta'});
    const filters=mk('div',{class:'paper-filters',role:'group','aria-label':l[2]});
    const labels=[l[3],l[4],l[5]];
    let type=-1;
    const buttons=labels.map((label,i)=>mk('button',{type:'button','aria-pressed':String(i===0)},label));
    buttons.forEach((button,i)=>button.addEventListener('click',()=>{type=i-1;update();}));
    filters.append(...buttons);
    const singular={pt:'1 publicação encontrada',en:'1 publication found',es:'1 publicación encontrada',fr:'1 publication trouvée',de:'1 Publikation gefunden'};
    const status=mk('span',{role:'status','aria-live':'polite',class:'paper-count'});
    const reset=mk('button',{type:'button',class:'paper-reset'},l[10]);
    reset.addEventListener('click',()=>{type=-1;year.value='';search.value='';update();search.focus();});
    bottom.append(filters,status,reset);
    form.append(top,bottom);
    const heading=publication.querySelector('h2');
    (heading.closest('.science-head')||heading).after(form);
    const empty=mk('p',{class:'paper-empty print-hide'},l[8]);
    form.after(empty);
    form.addEventListener('submit',e=>e.preventDefault());
    search.addEventListener('input',update);year.addEventListener('change',update);
    function update(){
      const tokens=clean(search.value.trim()).split(/\s+/).filter(Boolean);
      let count=0;
      const visible=new Set();
      for(const rec of entries){
        const hit=(type<0||type===rec.type)&&(!year.value||year.value===rec.year)&&tokens.every(t=>rec.full.includes(t));
        rec.el.hidden=!hit;
        if(hit){count++;visible.add(rec.list);}
      }
      lists.forEach(list=>{
        const show=visible.has(list);
        list.hidden=!show;
        if(list.previousElementSibling?.tagName==='H3')list.previousElementSibling.hidden=!show;
      });
      status.textContent=count===1 ? (singular[lang]||singular.en) : count ? count+' '+l[9] : l[8];
      empty.hidden=count!==0;
      reset.hidden=!tokens.length&&!year.value&&type<0;
      buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===type+1)));
    }
    update();
  }

  // The same keyboard interaction works for each section. Without JS,
  // the original panels remain visible in their original reading order.
  function setupTabs(grid, captions, prefix, label, className){
    const panels=grid?[...grid.querySelectorAll(':scope > .grid-item')]:[];
    if(!grid||panels.length<2||captions.length!==panels.length||captions.some(v=>!v))return;
    const n=panels.length;
    const tabList=mk('div',{class:'project-tabs print-hide',role:'tablist','aria-label':label});
    const tabs=panels.map((p,i)=>{
      const t=mk('button',{type:'button',role:'tab',id:prefix+'-tab-'+i,'aria-controls':prefix+'-panel-'+i},captions[i]);
      p.id=prefix+'-panel-'+i;
      p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',t.id);p.tabIndex=0;
      t.addEventListener('click',()=>choose(i,true));
      t.addEventListener('keydown',e=>{
        const dir=getComputedStyle(tabList).direction==='rtl'?-1:1;
        const next={ArrowLeft:(i-dir+n)%n,ArrowRight:(i+dir+n)%n,Home:0,End:n-1}[e.key];
        if(next===undefined)return;
        e.preventDefault();choose(next,true);tabs[next].focus();
      });
      tabList.append(t);return t;
    });
    let selected;
    function choose(which,animate=false){
      if(which===selected)return;
      selected=which;
      panels.forEach((p,i)=>p.hidden=i!==which);
      tabs.forEach((t,i)=>{t.tabIndex=i===which?0:-1;t.setAttribute('aria-selected',String(i===which));});
      const panel=panels[which];
      if(animate&&!reduce.matches&&!document.documentElement.classList.contains('motion-off')&&panel.animate)
        panel.animate([{opacity:.68,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    }
    grid.before(tabList);grid.classList.add(className);choose(0);
  }
  const projectNames=['Melipona rufiventris','Melipona scutellaris','Riparinas'];
  if(lang==='en'||lang==='fr')projectNames[2]='Riparins';
  if(lang==='de')projectNames[2]='Riparine';
  setupTabs(document.querySelector('#projects .professional-grid'),projectNames,'research',l[11],'tabbed-projects');
  const activitySection=document.querySelector('#activities');
  const activityGrid=activitySection?.querySelector('.professional-grid');
  const activityNames=[...activityGrid?.querySelectorAll(':scope > .grid-item > h3')||[]].map(h=>h.textContent.trim());
  setupTabs(activityGrid,activityNames,'academic',activitySection?.querySelector('h2')?.textContent.trim()||'Activities','tabbed-activities');

  const meter=document.querySelector('.reading-meter');
  let raf=null;
  function redraw(){
    raf=null;
    const max=document.documentElement.scrollHeight-innerHeight;
    meter?.style.setProperty('--scroll-progress',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0));
  }
  const queue=()=>{if(raf===null)raf=requestAnimationFrame(redraw);};
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
  document.addEventListener('click',queue);document.addEventListener('input',queue);
  window.addEventListener('load',queue,{once:true});queue();

  // Motion is brief, one-time and never used to hide essential content.
  if(!reduce.matches&&'IntersectionObserver'in window){
    const observer=new IntersectionObserver((entries)=>{
      for(const e of entries)if(e.isIntersecting){
        e.target.classList.add('section-arrived');observer.unobserve(e.target);
      }
    },{threshold:.12});
    document.querySelectorAll('main section:not(#about),.profile-panel').forEach(el=>observer.observe(el));
  }
});
