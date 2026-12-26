(()=>{
const media=matchMedia('(max-width:760px)');
const q=s=>document.querySelector(s);
const original=q('#query').placeholder;
function cards(){

document.querySelectorAll('#research .dataset:not(#dataset-track .dataset)').forEach((card,i)=>{
 const nums=card.querySelector('.numbers'),line=nums.querySelector('polyline');
 const vals=Array.from(line.points,p=>-p.y),lo=Math.min(...vals),hi=Math.max(...vals);
 const pts=vals.map((v,j)=>[5+290*j/(vals.length-1),87-75*(v-lo)/Math.max(hi-lo,0.00001)]);
 const d=pts.map(p=>p.join(',')).join(' ');
 const m=[card.querySelector('.status').textContent,card.querySelector('p').textContent,...(i?['Jan–Nov 2026','Dec 2024','Nov 2026','12-month total']:['2025 visits','2006','2025','Annual visits'])];
 card.querySelector('h3').insertAdjacentHTML('beforebegin','<span class="mobile-only dataset-period">'+m[0]+'</span>');
 card.insertAdjacentHTML('beforeend',`<div class="mobile-only"><p class="dataset-caption">${m[1]}</p>
 <div class="dataset-values"><small>${m[2]}</small><small>Year over year</small><strong>${nums.querySelector('.num').textContent}</strong><b>${nums.querySelector('.delta').textContent}</b></div>
 <svg class="dataset-trend" viewBox="0 0 300 115" role="img" aria-label="${nums.querySelector('svg').getAttribute('aria-label')}"><defs><linearGradient id="mobile-fill${i}" x2="0" y2="1"><stop stop-color="#65b194" stop-opacity=".36"/><stop offset="1" stop-color="#eef7f0" stop-opacity=".1"/></linearGradient></defs>
 <path d="M5 12H295M5 50H295M5 88H295" stroke="#e1e9e4" stroke-dasharray="3 3"/>
 <polygon points="5,91 ${d} 295,91" fill="url(#mobile-fill${i})"/><polyline points="${d}" stroke="#0e5c45" stroke-width="2.2" stroke-linejoin="round" fill="none"/><circle cx="295" cy="${pts.at(-1)[1]}" r="4" fill="#ff6a00" stroke="white" stroke-width="1.6"/>
 <g fill="#607169" font-size="10"><text x="5" y="110">${m[3]}</text><text x="150" y="110" text-anchor="middle">${m[5]}</text><text x="295" y="110" text-anchor="end">${m[4]}</text></g></svg>
 <div class="dataset-action">Explore data<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 16L16 4M5 4h11v11"/></svg></div></div>`)
})

}
function tidy(){
 const rail=q('#labdetail .rail');
 if(!rail||rail.nextElementSibling.matches('select.mobile-only'))return;
 const btns=[...rail.querySelectorAll('button')];
 const sel=document.createElement('select');sel.className='mobile-only';sel.setAttribute('aria-label','Choose a chart');
 btns.forEach((b,i)=>sel.add(new Option(b.textContent,i)));
 sel.selectedIndex=Math.max(0,btns.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 sel.onchange=()=>btns[+sel.value].click();rail.after(sel);
 const stats=q('#labdetail .bstats'),toggle=document.createElement('button');
 toggle.type='button';toggle.className='mobile-only key-summary';toggle.textContent='Key figures';toggle.setAttribute('aria-expanded','false');
 toggle.onclick=()=>toggle.setAttribute('aria-expanded',toggle.classList.toggle('keys-open'));stats.before(toggle)
}

function layout(){
 if(!media.matches){
   if(!q('#navLinks .mobile-only')) return;
   document.querySelectorAll('.mobile-only').forEach(el=>el.remove());
   q('#query').placeholder=original;
   q('#searchSubmit').removeAttribute('aria-label');
   return;
 }
 if(!q('#navLinks .mobile-only')){
   q('#navLinks').insertAdjacentHTML('beforeend','<a class="mobile-only" href="#subscribe">Get insights</a>');
   q('#query').placeholder='Search insights';
   q('#searchSubmit').setAttribute('aria-label','Search');
   cards();
 }
 tidy();
}
media.addEventListener('change',layout);
window.addEventListener('hashchange',()=>{if(media.matches)tidy()});
layout();
})();
