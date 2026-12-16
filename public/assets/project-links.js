// Offer both destinations for projects with a live website and a case study.
const projectDestinations = new Map([
  ["https://www.behance.net/gallery/260049423/Mahindra-AdrenoX-Redesigning-the-Connected-Cockpit", { name: 'Mahindra AdrenoX+', live: 'https://mahindraux.vercel.app/' }],
  ["https://www.behance.net/gallery/260053631/AURA-Skin-Lab-Brand-Identity-UXUI", { name: 'AURA Skin Lab', live: 'https://brandidentity-iota.vercel.app/' }],
  ['https://www.behance.net/gallery/258633099/Vasool-B2B-Collections-App-UX-Case-Study', {
    name: 'Vasool', live: 'https://vasoolapp.vercel.app/index.html'
  }],
  ['https://www.behance.net/gallery/258849165/FloorPulse-Every-breakdown-in-rupees', {
    name: 'FloorPulse', live: 'https://floorpulseweb.vercel.app/#home'
  }],
  ['https://www.behance.net/gallery/259922215/Amazonin-Redesigned-A-calmer-way-to-shop', {
    name: 'Amazon.in Redesign', live: 'https://ecommerceredesign.vercel.app/'
  }]
]);

const projectDialog = document.createElement('dialog');
projectDialog.className = 'project-dialog';
projectDialog.setAttribute('aria-labelledby', 'project-dialog-title');
projectDialog.innerHTML = `
  <div class="project-dialog-inner">
    <button class="project-dialog-close" type="button" aria-label="Close project options">×</button>
    <p class="project-dialog-kicker">PROJECT LINKS</p>
    <h2 id="project-dialog-title"></h2>
    <p>Choose where you’d like to go.</p>
    <div class="project-dialog-actions">
      <a class="project-dialog-live" target="_blank" rel="noopener noreferrer">View live website ↗</a>
      <a class="project-dialog-behance" target="_blank" rel="noopener noreferrer">View Behance case study ↗</a>
    </div>
  </div>`;
document.body.append(projectDialog);
let projectTrigger = null;
projectDialog.querySelector('.project-dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener('close', () => { projectTrigger?.focus(); });

document.querySelectorAll('.project-card').forEach(card => {
  const destination = projectDestinations.get(card.getAttribute('href'));
  if (!destination) return;
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', destination.name + ' — choose live website or Behance');
  card.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    projectTrigger = card;
    projectDialog.querySelector('h2').textContent = destination.name;
    projectDialog.querySelector('.project-dialog-live').href = destination.live;
    projectDialog.querySelector('.project-dialog-behance').href = card.href;
    projectDialog.showModal();
  });
});
