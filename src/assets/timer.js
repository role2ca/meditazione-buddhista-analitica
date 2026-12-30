{
const $=i=>document.getElementById(i);
let min=15,resta=900,fine=0,tic=0,audio;
const suona=()=>{try{audio??=new AudioContext();audio.resume();const t=audio.currentTime;[[220,.35,7],[596,.18,5],[1130,.08,3]].forEach(([hz,v,s])=>{const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+s)})}catch{}};
const mostra=()=>{const s=Math.ceil(resta);$('tempo').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('prog').style.width=100-resta/min/.6+'%'};
const ferma=t=>{clearInterval(tic);tic=0;$('via').textContent=t};
$('durate').innerHTML=[5,10,15,20,30,45,60].map(m=>`<button class="btn" data-m="${m}" aria-pressed="${m===min}">${m} min</button>`).join('');
const azzera=()=>{ferma('Inizia');resta=min*60;mostra()};
$('durate').onclick=e=>{const b=e.target.closest('button');if(!b)return;min=+b.dataset.m;[...$('durate').children].forEach(x=>x.setAttribute('aria-pressed',x===b));azzera()};
$('via').onclick=()=>{if(tic)return ferma('Riprendi');if(resta<=0)resta=min*60;if(resta===min*60)suona();fine=Date.now()+resta*1000;$('via').textContent='Pausa';tic=setInterval(()=>{resta=Math.max(0,(fine-Date.now())/1000);mostra();if(!resta){ferma('Ricomincia');suona()}},250)};
$('zero').onclick=azzera;mostra();
}
