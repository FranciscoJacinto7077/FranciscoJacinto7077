// Para adicionar um projeto: acrescenta um objeto à lista.
// link vazio "" = repo privado (não mostra botão).
const PROJECTS = [
  {
    name: "StudyMatch",
    tagline: "Balanced student work groups from grades and skills.",
    problem: "Group work usually forms by friendship or at random, so some groups get all the strong students and others have nobody who knows the hard parts.",
    points: [
      "Turns each student's courses and grades into a skills profile (1 to 5)",
      "Starter quiz so new students get a profile from day one",
      "Sorts students and deals them out in a snake order, so groups end up with near-equal averages",
      "Teachers import students from CSV and can adjust groups by hand",
      "Anonymous peer reviews update the teamwork skill"
    ],
    tech: [
      "REST API in Spring Boot with Spring Security and per-role access (admin, teacher, student)",
      "Tested with JUnit, Vitest and React Testing Library",
      "Run like a real team: GitHub Issues, Projects, pull requests and architecture decision records"
    ],
    context: "Software Quality group project · UPT",
    stack: "React · Vite · Java 21 · Spring Boot · PostgreSQL · JUnit",
    link: "https://github.com/ELZY01/Grupo2_QS_Project"
  },
  {
    name: "Foundline",
    tagline: "Connects people with an idea to people who can build it.",
    problem: "People with ideas struggle to find someone who can actually build them, and builders struggle to find projects worth their time.",
    points: [
      "Sign in with GitHub, Google, LinkedIn or X",
      "Profiles show real proof of work: repos, LinkedIn, portfolio or something shipped",
      "Say if you're ready to build, looking for builders, or both",
      "Swipe through people and projects; a mutual interest opens a 1:1 chat",
      "Success is measured by projects that actually start"
    ],
    tech: [
      "One Expo app for iOS, Android and web",
      "Supabase backend: Postgres with row-level security, realtime chat, storage and edge functions",
      "Landing page with waitlist in Next.js on Vercel"
    ],
    context: "Own project · in progress",
    stack: "Expo · React Native · TypeScript · Next.js · Supabase",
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
      <h4>The problem</h4>
      <p>${esc(p.problem)}</p>
      <h4>What it does</h4>
      <ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <h4>Under the hood</h4>
      <ul>${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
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
