// Update these fields when you have a public contact email or profile URL.
const profile = { email: 'gaikwadganesh0607@gmail.com', behance: 'https://www.behance.net/ganeshgaikwad50' };

const projects = [
  { name:'Garantien — A Warranty Tracker App', title:'Garantien', category:'Warranty & AMC tracker app', type:'Product design · UI/UX', image:'garantien.jpg', url:'https://www.behance.net/gallery/253901699/Garantien-A-Warranty-Tracker-App', bg:'#cbd8ed', accent:'#7898c5', ink:'#17114d' },
  { name:'FloorPulse', title:'FloorPulse', category:'Financial intelligence platform', type:'Product design · Analytics', image:'floorpulse.webp', url:'https://www.behance.net/gallery/258849165/FloorPulse-Every-breakdown-in-rupees', bg:'#78d9ef', accent:'#36b9d8', ink:'#17114d' },
  { name:'Vasool', title:'Vasool', category:'B2B collections app', type:'B2B · UX case study', image:'vasool.webp', url:'https://www.behance.net/gallery/258633099/Vasool-B2B-Collections-App-UX-Case-Study', bg:'#ff73c9', accent:'#ff4da9', ink:'#17114d' },
  { name:'Bazario: Amazon Redesign Concept', title:'Bazario: Amazon Redesign Concept', category:'Amazon redesign', type:'E-commerce · UI/UX', image:'amazonin.webp', liveUrl:'https://ecommerceredesign.vercel.app/', url:'https://www.behance.net/gallery/259922215/Amazonin-Redesigned-A-calmer-way-to-shop', bg:'#ff5737', accent:'#ff8a45', ink:'#17114d' }
];
const skills = [
  ['✎','Design tools',['Figma','Canva','Framer','Adobe Express','Photoshop','Illustrator','InDesign']],
  ['✦','UI/UX design',['UI design','UX design','Visual design','Interaction design','Mobile app design','Web design','Landing pages','Responsive design','Typography','Color theory','Design systems']],
  ['◎','UX process',['UX research','User-centered design','Design thinking','Competitor analysis','User personas','Empathy mapping','Journey mapping','Card sorting','Information architecture','User flows','Wireframing','Prototyping','Usability testing']],
  ['‹/›','Web foundations',['HTML','CSS','JavaScript','TypeScript','React','Responsive layouts','Git & GitHub']],
  ['✧','AI tools',['Claude','Lovable','AI-assisted prototyping']]
];
const services = [
  ['Brand Identity','Distinct visual identities with a clear, memorable personality.',['Logo design','Typography','Color systems','Illustrator'],'#c4ff00','star'],
  ['Digital Design','Thoughtful interfaces that balance usability with visual craft.',['UI design','UX design','Prototyping','Figma'],'#ff73c9','burst'],
  ['Product Design','End-to-end product experiences built around real user needs.',['Product strategy','User flows','Interaction design','Figma'],'#17114d','flower'],
  ['Web Design','Responsive websites with a strong visual direction.',['HTML','CSS','JavaScript','Framer'],'#f5f1ff','asterisk'],
  ['UX Research','Discovering user needs through research and testing.',['User interviews','Personas','Journey mapping','Usability testing'],'#ff5737','seal'],
  ['Design Systems','Reusable components and guidelines for consistent products.',['Components','Design tokens','Variants','Documentation'],'#ffd322','spark']
];

// Projects with a live site and a case study offer both destinations.
const projectDialog = document.createElement('dialog');
projectDialog.className = 'project-dialog';
projectDialog.setAttribute('aria-labelledby', 'project-dialog-title');
projectDialog.innerHTML = '<button class="project-dialog-close" type="button" aria-label="Close">×</button><p class="project-dialog-label">PROJECT LINKS</p><h2 id="project-dialog-title"></h2><p>Choose where you want to explore.</p><div class="project-dialog-actions"><a class="project-dialog-live" target="_blank" rel="noopener noreferrer">Visit live website ↗</a><a class="project-dialog-case" target="_blank" rel="noopener noreferrer">View Behance case study ↗</a></div>';
document.body.append(projectDialog);
projectDialog.querySelector('.project-dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => { if (event.target === projectDialog || event.target.closest('.project-dialog-actions a')) projectDialog.close(); });

const projectGrid = document.querySelector('#project-grid');
for (const [i,p] of projects.entries()) {
  const card = document.createElement('a');
  card.className = 'project-card';
  card.href = p.liveUrl || p.url; card.target = '_blank'; card.rel = 'noopener noreferrer';
  card.setAttribute('aria-label', p.name + (p.liveUrl ? ' — choose project link' : p.live ? ' — live project' : ' — case study'));
  if (p.liveUrl) {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      projectDialog.querySelector('#project-dialog-title').textContent = p.title;
      projectDialog.querySelector('.project-dialog-live').href = p.liveUrl;
      projectDialog.querySelector('.project-dialog-live').textContent = p.name.startsWith('Bazario') ? 'View live website ↗' : 'Visit live website ↗';
      projectDialog.querySelector('.project-dialog-case').href = p.url;
      projectDialog.querySelector('.project-dialog-case').style.display = p.name.startsWith('Bazario') ? 'none' : '';
      projectDialog.showModal();
    });
  }
  card.style.setProperty('--card-bg',p.bg);
  card.style.setProperty('--card-ink',p.ink);
  const number = String(i+1).padStart(2,'0');
  card.innerHTML = '<div class="project-top"><strong>'+number+'</strong><span class="project-dash"></span><span>'+p.category+'</span>'+(p.liveUrl?(p.name.startsWith('Bazario')?'<span class="live-badge">Live website</span>':'<span class="live-badge">Live + case study</span>'):p.live?'<span class="live-badge">● Live project</span>':'')+'<span class="project-arrow" aria-hidden="true">↗</span></div><div class="project-visual"></div><div class="project-meta"><h3>'+p.title+'</h3><p>'+p.type+'</p></div>';
  const visual = card.querySelector('.project-visual');
  const art = document.createElement('div');
  art.className = 'project-art';
  art.style.cssText = '--art-bg:'+p.bg+';--art-accent:'+p.accent+';--art-ink:'+p.ink;
  art.innerHTML = '<span class="art-label">PROJECT / '+number+'</span><span class="art-title">'+p.title+'</span><span class="art-lines"></span>';
  visual.append(art);
  const image = new Image();
  image.alt = p.name+' project preview'; image.loading = 'eager';
  image.onload = () => { visual.replaceChildren(image); };
  image.src = './public/assets/'+p.image;
  projectGrid.append(card);
}
document.querySelector('#skills-grid').innerHTML = skills.map(([icon,title,items]) =>
  '<article class="skill-card"><span class="skill-icon" aria-hidden="true">'+icon+'</span><h3>'+title+'</h3><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul></article>'
).join('');
function shape(kind) {
  if (kind === 'asterisk') return '<g stroke="currentColor" stroke-width="11" stroke-linecap="round">'+Array.from({length:8},(_,i)=>'<path d="M50 12V33" transform="rotate('+i*45+' 50 50)"/>').join('')+'</g>';
  if (kind === 'flower') return '<g fill="currentColor">'+Array.from({length:6},(_,i)=>'<ellipse cx="50" cy="25" rx="17" ry="24" transform="rotate('+i*60+' 50 50)"/>').join('')+'<circle cx="50" cy="50" r="9"/></g>';
  if (kind === 'spark') return '<path fill="currentColor" d="M50 0 Q57 39 100 50 Q57 57 50 100 Q39 58 0 50 Q39 39 50 0Z"/>';
  const count = kind === 'star' ? 14 : kind === 'burst' ? 18 : 12;
  const points = Array.from({length:count*2},(_,i)=>{
    const a = i*Math.PI/count-Math.PI/2;
    const r = i%2 ? (kind==='seal'?40:32) : 49;
    return (50+Math.cos(a)*r).toFixed(1)+','+(50+Math.sin(a)*r).toFixed(1);
  }).join(' ');
  return '<polygon fill="currentColor" points="'+points+'"/>';
}
document.querySelector('#service-list').innerHTML = services.map(([title,description,tools,bg,icon],i) =>
  '<details class="service-card" style="--service-bg:'+bg+'"><summary><span class="service-num">0'+(i+1)+'</span><h3>'+title+'</h3><p>'+description+'</p><svg class="service-shape" viewBox="0 0 100 100" aria-hidden="true">'+shape(icon)+'</svg></summary><div class="service-tools"><b>Skills & tools</b>'+tools.map(t=>'<span>'+t+'</span>').join('')+'</div></details>'
).join('');

const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
// Repeat the ribbons so the moving text also fills very wide screens.
document.querySelectorAll('.ribbon-track').forEach(track => {
  const first = track.firstElementChild;
  while (track.children.length < 4) track.append(first.cloneNode(true));
});

// Animate the curves themselves to give the blue surface a slow, liquid motion.
const waterCurves = [
  ['.water-layer-a', 'M-300 175 C-80 10 105 310 340 175 S700 20 930 155 S1280 315 1740 100 L1740 850 H-300Z', 'M-300 120 C-80 110 105 210 340 195 S700 90 930 120 S1280 245 1740 150 L1740 850 H-300Z'],
  ['.water-layer-b', 'M-300 380 C-40 200 130 490 395 330 S755 230 980 360 S1330 475 1740 270 L1740 850 H-300Z', 'M-300 320 C-40 300 130 390 395 370 S755 160 980 315 S1330 405 1740 340 L1740 850 H-300Z']
];
function setWaterMotion(enabled) {
  document.querySelectorAll('.water-morph').forEach(el => el.remove());
  if (!enabled) return;
  waterCurves.forEach(([selector,start,end],i) => {
    const path = document.querySelector(selector);
    if (!path) return;
    const anim = document.createElementNS('http://www.w3.org/2000/svg','animate');
    anim.setAttribute('class','water-morph');
    anim.setAttribute('attributeName','d');
    anim.setAttribute('values',start+';'+end+';'+start);
    anim.setAttribute('dur',(i ? 11 : 16)+'s');
    anim.setAttribute('repeatCount','indefinite');
    anim.setAttribute('calcMode','spline');
    anim.setAttribute('keyTimes','0;0.5;1');
    anim.setAttribute('keySplines','.42 0 .58 1;.42 0 .58 1');
    path.append(anim);
  });
  document.querySelectorAll('.edge-wave').forEach((path,i) => {
    const start = 'M0 29 C240 55 440 4 720 25 S1200 49 1440 17 L1440 60 H0Z';
    const end = 'M0 20 C240 4 440 55 720 32 S1200 3 1440 28 L1440 60 H0Z';
    const anim = document.createElementNS('http://www.w3.org/2000/svg','animate');
    for (const [key,value] of Object.entries({class:'water-morph',attributeName:'d',values:start+';'+end+';'+start,dur:(i ? 9 : 12)+'s',repeatCount:'indefinite',calcMode:'spline',keyTimes:'0;0.5;1',keySplines:'.42 0 .58 1;.42 0 .58 1'})) anim.setAttribute(key,value);
    path.append(anim);
  });
}
setWaterMotion(motionOK);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>setWaterMotion(!e.matches));
if (motionOK && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('in-view'); observer.unobserve(entry.target);
    }
  }, { threshold:0.12 });
  document.querySelectorAll('.project-card,.service-card').forEach((el,i)=>{
    el.style.setProperty('--enter-delay', (i%3)*65+'ms'); observer.observe(el);
  });
}
if (motionOK && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.project-card,.service-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty('--tilt-x', ((e.clientY-r.top)/r.height-.5)*-5+'deg');
      card.style.setProperty('--tilt-y', ((e.clientX-r.left)/r.width-.5)*5+'deg');
    });
    card.addEventListener('pointerleave',()=>{
      card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y');
    });
  });
}

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
function closeMenu() {
  links.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open menu'); toggle.textContent = '☰';
}
toggle.addEventListener('click', () => {
  if (links.classList.contains('open')) { closeMenu(); return; }
  links.classList.add('open'); toggle.setAttribute('aria-expanded','true');
  toggle.setAttribute('aria-label','Close menu'); toggle.textContent = '×';
});
links.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeMenu(); });
const frame = document.querySelector('.hero-frame');
const pointer = document.querySelector('.hero-pointer');
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  frame.addEventListener('pointermove', e => {
    const r = frame.getBoundingClientRect();
    pointer.style.left = Math.min(r.width - 95, Math.max(0, e.clientX - r.left + 12)) + 'px';
    pointer.style.top = Math.max(-49, e.clientY - r.top + 12) + 'px';
  });
  frame.addEventListener('pointerleave', () => { pointer.style.left = ''; pointer.style.top = ''; });
}
if (profile.email) {
  const contact = document.querySelector('#contact-link');
  contact.href = 'mailto:'+profile.email; contact.textContent = 'Email me ↗';
  contact.removeAttribute('target'); contact.removeAttribute('rel');
} else {
  const contact = document.querySelector('#contact-link');
  contact.href = profile.behance; contact.textContent = 'Connect on Behance ↗';
}
document.querySelector('#year').textContent = new Date().getFullYear();
