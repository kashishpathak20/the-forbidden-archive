import { catalog } from './data/catalog.js';
const app = document.querySelector('#app');
const nav = [...document.querySelectorAll('[data-route]')];
let route = location.hash.slice(1) || 'home';
let array = [42, 17, 31, 8, 26, 13];
let steps = [], stepIndex = 0, playing = false, timer = null;
const home = () => {
  app.innerHTML = `
    <section class="hero">
      <div class="eyebrow">A FIELD GUIDE TO COMPUTATION · RESEARCHER ACCESS GRANTED</div>
      <h1>Some knowledge<br>is best kept<br><em>in motion.</em></h1>
      <p>Welcome to a living archive of data structures and algorithms. Open a specimen, alter its contents, and observe the invisible rules that make computation work.</p>
      <div class="hero-bottom"><div class="stamp">FIELD<br>EDITION<br>01</div><a class="primary" href="#memory">ENTER THE ARCHIVE ↗</a></div>
    </section>
    <div class="section-head"><h2>The collection</h2><p>06 CHAMBERS · 02 VOLUMES</p></div>
    <div class="specimens">
      ${[['01','Memory & Address','Contiguous memory, address calculation and array operations.','memory'],['02','Sorting Experiments','Seven procedures. One array. Many paths to order.','sorting'],['03','Linear Specimens','Stacks, queues and linked lists under observation.','linear'],['04','The Tree Room','Search trees, balance and multi-way branching.','trees'],['05','Heap Mechanics','Priority, complete trees and heap sort.','heap'],['06','Hashing & Collision','Keys, buckets and collision-resolution methods.','hashing']].map(x=>`<article class="specimen" data-open="${x[3]}"><span class="num">FILE ${x[0]} / OPEN</span><span class="arrow">↗</span><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}
    </div>
    <div class="note">“The purpose of this archive is not to memorise operations. It is to make the hidden mechanics visible.”</div>`;
  app.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',()=>location.hash=el.dataset.open));
};
function renderModule(key){
 const d=catalog[key];
 app.innerHTML=`<div class="eyebrow">${d.eyebrow}</div><h1 class="page-title">${d.title}</h1><p class="lede">${d.intro}</p>
 <div class="module-list">${d.modules.map((m,i)=>`<article class="module"><b>PLATE ${String(i+1).padStart(2,'0')}</b><strong>${m[0]}</strong><p>${m[1]}</p></article>`).join('')}</div>
 <section class="workbench"><div class="workbench-head"><b>OBSERVATION DESK / ARRAY SPECIMEN</b><span class="eyebrow">INTERACTIVE FOUNDATION</span></div>
 <div class="workbench-body"><div class="control-row"><input id="values" value="${array.join(', ')}" aria-label="Comma-separated array values"><button class="ghost" id="load">LOAD SPECIMEN</button><button class="ghost" id="shuffle">SHUFFLE</button><button class="ghost" id="reset">RESTORE</button></div><div class="stage" id="stage">${drawArray()}</div><div class="readout" id="readout">SPECIMEN LOADED · ${array.length} CELLS OBSERVED</div></div></section>
 <div class="two-panel"><section class="paper-panel"><h3>Curator's explanation</h3><p>This shared observation desk is the first interaction layer. Each chamber will receive its own dedicated simulator, operation controls, algorithm-specific step history and live complexity counters.</p><p>Use the array specimen to test the input pipeline and visual language before opening the complete experiment.</p></section><section class="paper-panel"><h3>Implementation record</h3><pre>INPUT  → parse values\nSTATE  → store specimen\nVIEW   → render cells\nTRACE  → append operation steps\nREPLAY → previous / next / play</pre></section></div>
 <a class="backlink" href="#home">← RETURN TO THE INDEX</a>`;
 app.querySelector('#load').onclick=()=>{const parsed=app.querySelector('#values').value.split(',').map(x=>Number(x.trim()));if(!parsed.length||parsed.some(x=>!Number.isFinite(x))){say('INVALID INPUT · Enter comma-separated numbers.');return}array=parsed.slice(0,24);refresh('NEW SPECIMEN LOADED')};
 app.querySelector('#shuffle').onclick=()=>{array=[...array].sort(()=>Math.random()-.5);refresh('SPECIMEN SHUFFLED')};
 app.querySelector('#reset').onclick=()=>{array=[42,17,31,8,26,13];refresh('ORIGINAL SPECIMEN RESTORED')};
}
function drawArray(){return array.map((v,i)=>`<div class="tile ${i===0?'active':''}"><small>${i}</small>${v}</div>`).join('')}
function refresh(msg){app.querySelector('#stage').innerHTML=drawArray();app.querySelector('#values').value=array.join(', ');say(msg+' · '+array.length+' CELLS')}
function say(msg){app.querySelector('#readout').textContent=msg}
function render(){
 route=location.hash.slice(1)||'home';
 nav.forEach(a=>a.classList.toggle('active',a.dataset.route===route));
 if(route==='home'||!catalog[route])home();else renderModule(route);
}
window.addEventListener('hashchange',render);render();
