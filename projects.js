// Para adicionar um projeto novo, acrescenta um objeto a esta lista.
// link: URL público (repo ou demo). Deixa vazio "" se o repo for privado.
const PROJECTS = [
  {
    name: "RentScraper",
    year: "2026",
    status: "In progress",
    description: "Aggregates rental listings from Portuguese real estate sites (Imovirtual, Casa Sapo, Supercasa) into a single search.",
    stack: ["Python", "Playwright", "Node.js", "Express", "PostgreSQL", "React", "Tailwind"],
    link: ""
  },
  {
    name: "StudyMatch",
    year: "2026",
    status: "Group project",
    description: "Software Quality project at UPT: a web app that builds balanced student work groups from each student's grades and skills.",
    stack: ["React", "Java", "Spring Boot", "PostgreSQL", "JUnit"],
    link: "https://github.com/ELZY01/Grupo2_QS_Project"
  },
  {
    name: "PCU + LSS",
    year: "2026",
    status: "Group project",
    description: "Smart campus management platform, plus LSS: a custom domain-specific language with its own interpreter.",
    stack: ["PHP", "MySQL", "Python", "PLY"],
    link: ""
  },
  {
    name: "Foundline",
    year: "2026",
    status: "In progress",
    description: "Platform that matches startup founders with developers and builders.",
    stack: ["Web app"],
    link: ""
  }
];

{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.getElementById('project-list').innerHTML = PROJECTS.map(p => `
    <article class="project">
      <div class="project-head">
        <h3>${esc(p.name)}</h3>
        <span class="tag">${esc(p.status)} · ${esc(p.year)}</span>
      </div>
      <p>${esc(p.description)}</p>
      <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${p.link
        ? `<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener">View code →</a>`
        : `<span class="project-link muted">Private repo</span>`}
    </article>`).join('');
}
