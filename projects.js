// Para adicionar um projeto: acrescenta um objeto à lista.
// link vazio "" = repo privado (não mostra botão).
const PROJECTS = [
  {
    name: "StudyMatch",
    tagline: "Balanced student work groups from grades and skills.",
    points: [
      "Turns each student's grades into a skills profile (1 to 5)",
      "Starter quiz so new students get a profile from day one",
      "Builds groups with near-equal averages; teachers can adjust them",
      "Anonymous peer reviews update the teamwork skill"
    ],
    context: "Software Quality group project · UPT",
    stack: "React · Java · Spring Boot · PostgreSQL · JUnit",
    link: "https://github.com/ELZY01/Grupo2_QS_Project"
  },
  {
    name: "Foundline",
    tagline: "Connects people with an idea to people who can build it.",
    points: [
      "Profiles show real proof of work: GitHub, LinkedIn, portfolio",
      "Say if you're ready to build, looking for builders, or both",
      "Swipe through people and projects, match and chat 1:1",
      "Built for iOS, Android and web"
    ],
    context: "Own project · in progress",
    stack: "Expo · React Native · Next.js · Supabase",
    link: ""
  }
];

{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = document.getElementById('project-list');
  const viewer = document.getElementById('viewer');
  const panel = viewer.querySelector('.viewer-body');
  let current = null;

  list.innerHTML = PROJECTS.map((p, i) => `
    <button class="folder" type="button" data-i="${i}" aria-label="Open ${esc(p.name)}">
      <span class="folder-icon" aria-hidden="true">
        <span class="f-back"></span>
        <span class="f-paper"></span>
        <span class="f-front"></span>
      </span>
      <span class="folder-name">${esc(p.name)}</span>
    </button>`).join('');

  function open(i) {
    const p = PROJECTS[i];
    current = list.querySelector(`[data-i="${i}"]`);
    current.classList.add('open');
    panel.innerHTML = `
      <span class="v-context">${esc(p.context)}</span>
      <h2>${esc(p.name)}</h2>
      <p class="v-tagline">${esc(p.tagline)}</p>
      <ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <span class="v-stack">${esc(p.stack)}</span>
      ${p.link ? `<a class="pill primary" href="${esc(p.link)}" target="_blank" rel="noopener">View code →</a>` : ''}`;
    setTimeout(() => { viewer.hidden = false; viewer.querySelector('.close').focus(); }, 220);
  }

  function close() {
    viewer.hidden = true;
    if (current) { current.classList.remove('open'); current.focus(); current = null; }
  }

  list.addEventListener('click', e => {
    const b = e.target.closest('.folder');
    if (b) open(+b.dataset.i);
  });
  viewer.addEventListener('click', e => {
    if (e.target === viewer || e.target.closest('.close')) close();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !viewer.hidden) close(); });
}
