// Nasconde da soli gli eventi passati e gli avvisi di pausa scaduti, senza ripubblicare il sito.
{
const oggi=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'});
document.querySelectorAll('[data-riprende]').forEach(p=>p.hidden=p.dataset.riprende<=oggi);
document.querySelectorAll('[data-eventi]').forEach(b=>{
  const vivi=s=>[...b.querySelectorAll(s)].filter(e=>e.dataset.fine>=oggi||(e.hidden=true,false));
  vivi('[data-grande]').forEach((e,i)=>e.hidden=i>0);
  const r=vivi('[data-riga]');r.forEach((e,i)=>e.hidden=i===0);
  b.querySelector('[data-vuoto]').hidden=r.length>0;
});
}
