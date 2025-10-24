// Animated background + interactive behavior
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let w, h, t=0;
function resize(){ w = canvas.width = innerWidth+80; h = canvas.height = innerHeight+80; }
addEventListener('resize', resize); resize();
function draw(){
  t += 0.006;
  ctx.clearRect(0,0,w,h);
  const blobs = [
    {x:w*0.25+Math.sin(t*1.2)*120, y:h*0.35+Math.cos(t*1.0)*80, r:380, c:'rgba(125,211,252,0.26)'},
    {x:w*0.65+Math.cos(t*0.9)*140, y:h*0.30+Math.sin(t*1.1)*60, r:360, c:'rgba(167,139,250,0.24)'},
    {x:w*0.55+Math.sin(t*1.4)*100, y:h*0.75+Math.cos(t*0.8)*90, r:420, c:'rgba(59,130,246,0.18)'}
  ];
  blobs.forEach(b=>{
    const g = ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);
    g.addColorStop(0,b.c); g.addColorStop(1,'rgba(11,13,16,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();

// Year
document.getElementById('year')?.textContent = new Date().getFullYear();

// Projects
async function loadProjects(){
  const res = await fetch('projects.json');
  const data = await res.json();
  const grid = document.getElementById('projectGrid');
  const render = (items)=>{
    grid.innerHTML = items.map((p, i)=>`
      <article class="card" style="animation-delay:${i*60}ms">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        <p><a class="btn" href="${p.code}" target="_blank" rel="noopener">Code</a></p>
      </article>
    `).join('');
  };
  render(data.projects);

  const chips = [...document.querySelectorAll('[data-filter]')];
  chips.forEach(chip => chip.addEventListener('click', ()=>{
    chips.forEach(c=>c.classList.remove('active')); chip.classList.add('active');
    const f = chip.dataset.filter;
    if(f==='all') return render(data.projects);
    render(data.projects.filter(p => (p.filter||[]).includes(f) || p.tags.map(t=>t.toLowerCase()).includes(f)));
  }));
}
loadProjects();

// Chat canned responses
const input = document.getElementById('chatInput');
const send  = document.getElementById('chatSend');
function reply(text){
  const box = document.createElement('div');
  box.style.maxWidth='820px';
  box.style.margin='10px 0';
  box.style.background='var(--panel)';
  box.style.border='1px solid var(--border)';
  box.style.borderRadius='14px';
  box.style.padding='12px 14px';
  box.style.whiteSpace='pre-wrap';
  box.textContent = text;
  document.querySelector('.hero').appendChild(box);
  box.scrollIntoView({behavior:'smooth', block:'nearest'});
}
function answer(q){
  const s = q.toLowerCase();
  if(s.includes('pitch')){
    reply("I’m Anil, a backend-focused engineer who builds reliable APIs and cloud services. I work with Java/Node.js on AWS and ship with CI/CD and strong tests.");
  } else if (s.includes('experience') || s.includes('bullet')){
    reply("• Built Node.js/Express services and automated CI/CD (Jenkins, AWS CodePipeline)\n• Deployed apps on AWS with monitoring & 99.9% availability\n• SAP Security background: IAM automation, RBAC, audits");
  } else if (s.includes('contact') || s.includes('email')){
    reply("Reach me at Anilvirat7325@gmail.com · +1 (562) 656-4851 · LinkedIn: /in/anil-ande-b7a9641ab");
  } else {
    reply("Curious about something specific? Ask about my APIs, AWS experience, or how I’d approach your problem.");
  }
}
send.addEventListener('click', ()=> { if(input.value.trim()) { answer(input.value.trim()); input.value=''; } });
input.addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); send.click(); } });
