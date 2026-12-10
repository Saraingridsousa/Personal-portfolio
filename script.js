const menu=document.querySelector('.menu');const nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}));
const catalog=document.querySelector('[data-catalog]');
if(catalog){
 const buttons=[...catalog.querySelectorAll('.filter')];
 const cards=[...catalog.querySelectorAll('.project')];
 const norm=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
 const search=catalog.querySelector('#catalog-search');
 const indexed=cards.map(card=>[card,norm(card.querySelector('.project-info').textContent)]);
 const count=catalog.querySelector('.catalog-count');
 const empty=catalog.querySelector('.catalog-empty');
 let filter='all';
 function render(){
  const terms=norm(search.value).split(/\s+/).filter(Boolean);
  let total=0;
  for(const [card,text] of indexed){
   const visible=(filter==='all'||card.dataset.category===filter)&&terms.every(term=>text.includes(term));
   card.hidden=!visible;
   if(visible)total++;
  }
  empty.hidden=total!==0;
  count.textContent=total===1?'1 projeto':total+' projetos';
  for(const button of buttons){const active=button.dataset.filter===filter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}
 }
 function revealLinkedCard(){
  if(!cards.some(card=>'#'+card.id===location.hash&&card.hidden))return;
  search.value='';filter='all';render();
  requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
 }
 for(const button of buttons)button.addEventListener('click',()=>{filter=button.dataset.filter;render();});
 search.addEventListener('input',render);
 window.addEventListener('hashchange',revealLinkedCard);
 catalog.querySelector('.catalog-tools').hidden=false;
 render();
}else{
 const migrateOldProjectLink=()=>{
  if(location.hash==='#projeto-cacapop')location.replace('projetos/'+location.hash);
 };
 migrateOldProjectLink();
 window.addEventListener('hashchange',migrateOldProjectLink);
}
const dialog=document.querySelector('#certificate');if(dialog){document.querySelector('#certificate-btn')?.addEventListener('click',()=>dialog.showModal());document.querySelector('#close-certificate')?.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.section-head:not(#projetos .section-head),.feature-story,.about-art,.awards,.contact').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}