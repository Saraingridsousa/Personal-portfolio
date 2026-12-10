const menu=document.querySelector('.menu');const nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}));
{
 const area=document.querySelector('#projetos');
 const filtros=[...area.querySelectorAll('.filter')], cards=[...area.querySelectorAll('.project')];
 const controles=area.querySelector('#projects-control'), botao=area.querySelector('#projects-more');
 const contagem=area.querySelector('#projects-count'), anuncio=area.querySelector('#projects-status');
 let filtro='all', expandido=false;
 function renderizar(anunciar=false){
  const permitidos=cards.filter(card=>filtro==='all'||card.dataset.category===filtro);
  const limite=permitidos[0]?.classList.contains('featured-project')?3:4;
  const visiveis=expandido?permitidos:permitidos.slice(0,limite);
  cards.forEach(card=>{card.hidden=!visiveis.includes(card);});
  filtros.forEach(b=>{
   const ativo=b.dataset.filter===filtro;
   b.classList.toggle('active',ativo); b.setAttribute('aria-pressed',String(ativo));
  });
  controles.hidden=permitidos.length<=limite;
  contagem.textContent=visiveis.length+' de '+permitidos.length+' projetos';
  botao.setAttribute('aria-expanded',String(expandido));
  botao.firstChild.textContent=expandido?'Ver menos projetos ':'Ver mais projetos ';
  botao.querySelector('span').textContent=expandido?'↑':'↓';
  if(anunciar)anuncio.textContent=visiveis.length===1?'1 projeto exibido.':visiveis.length+' projetos exibidos.';
  return {permitidos,limite};
 }
 filtros.forEach(b=>b.addEventListener('click',()=>{
  filtro=b.dataset.filter;expandido=false;renderizar(true);
 }));
 botao.addEventListener('click',e=>{
  expandido=!expandido;
  const {permitidos,limite}=renderizar(true);
  if(expandido&&e.detail===0)permitidos[limite]?.querySelector('a')?.focus();
  if(!expandido)botao.scrollIntoView({block:'nearest'});
 });
 function mostrarAncora(){
  const alvo=cards.find(el=>el.id && '#'+el.id===location.hash);
  if(!alvo)return false;
  filtro='all';expandido=true;renderizar();
  requestAnimationFrame(()=>alvo.scrollIntoView({block:'start'}));
  return true;
 }
 if(!mostrarAncora())renderizar();
 window.addEventListener('hashchange',mostrarAncora);
}
const dialog=document.querySelector('#certificate');if(dialog){document.querySelector('#certificate-btn')?.addEventListener('click',()=>dialog.showModal());document.querySelector('#close-certificate')?.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.section-head,.feature-story,.about-art,.awards,.contact').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}