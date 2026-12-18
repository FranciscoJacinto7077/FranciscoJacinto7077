// Para adicionar um projeto: acrescenta { name, description, stack, link } à lista.
// link vazio "" = repo privado (não mostra link).
const PROJECTS = [
  {
    name: "StudyMatch",
    description: "Turns each student's grades into a skills profile and builds balanced work groups. Has a starter quiz for new students and anonymous peer reviews. Software Quality group project at UPT.",
    stack: "React · Spring Boot · PostgreSQL",
    link: "https://github.com/ELZY01/Grupo2_QS_Project"
  },
  {
    name: "Foundline",
    description: "Matchmaking app for people with an idea and people who can build it. Swipe through profiles and projects, match, chat and start building. In progress.",
    stack: "Expo · Next.js · Supabase",
    link: ""
  }
];

{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.getElementById('project-list').innerHTML = PROJECTS.map(p => {
    const inner = `<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>`
      + (p.stack ? `<span class="stack">${esc(p.stack)}</span>` : '')
      + (p.link ? '<span class="arrow">→</span>' : '');
    return p.link
      ? `<a class="project" href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="project">${inner}</div>`;
  }).join('');
}
