const dados=JSON.parse(document.querySelector('#galeria-dados').textContent);
const galeria=document.querySelector('#galeria');
const trilho=galeria.querySelector('.galeria-trilho');
const anterior=document.querySelector('#anterior');
const proxima=document.querySelector('#proxima');
const contador=document.querySelector('#contador');
let total=0;
let atual=0;
let origem;
function atualizar(i){
  atual=Math.max(0,Math.min(total-1,i));
  contador.textContent=(atual+1)+' de '+total;
  anterior.disabled=atual===0;
  proxima.disabled=atual===total-1;
}
function ir(i){
  atualizar(i);
  const reduzido=matchMedia('(prefers-reduced-motion: reduce)').matches;
  trilho.scrollTo({left:atual*trilho.clientWidth,behavior:reduzido?'instant':'smooth'});
}
document.querySelectorAll('[data-gallery]').forEach(botao=>{
  botao.addEventListener('click',()=>{
    origem=botao;
    const item=dados[Number(botao.dataset.gallery)];
    total=item.images.length;
    document.querySelector('#galeria-titulo').textContent=item.title;
    trilho.replaceChildren(...item.images.map(([nome,legenda])=>{
      const figura=document.createElement('figure');
      const imagem=new Image(1448,1086);
      imagem.src='img/'+nome+'.webp';
      imagem.alt=legenda;
      const texto=document.createElement('figcaption');
      texto.textContent=legenda;
      figura.append(imagem,texto);
      return figura;
    }));
    galeria.showModal();
    trilho.scrollLeft=0;
    atualizar(0);
    document.querySelector('#fechar').focus();
  });
});
anterior.addEventListener('click',()=>ir(atual-1));
proxima.addEventListener('click',()=>ir(atual+1));
trilho.addEventListener('scroll',()=>{
  if(trilho.clientWidth) atualizar(Math.round(trilho.scrollLeft/trilho.clientWidth));
},{passive:true});
document.addEventListener('keydown',evento=>{
  if(galeria.open&&(evento.key==='ArrowLeft'||evento.key==='ArrowRight')){
    evento.preventDefault();
    ir(atual+(evento.key==='ArrowRight'?1:-1));
  }
});
document.querySelector('#fechar').addEventListener('click',()=>galeria.close());
galeria.addEventListener('close',()=>origem?.focus());

