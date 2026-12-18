// Para adicionar um projeto: acrescenta { name, description, link } à lista.
// link vazio "" = repo privado (não mostra link).
const PROJECTS = [
  {
    name: "StudyMatch",
    description: "Balanced student work groups from grades and skills.",
    link: "https://github.com/ELZY01/Grupo2_QS_Project"
  },
  {
    name: "Foundline",
    description: "Connects startup founders with builders.",
    link: ""
  }
];

{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.getElementById('project-list').innerHTML = PROJECTS.map(p => {
    const inner = `<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${p.link ? '<span class="arrow">→</span>' : ''}`;
    return p.link
      ? `<a class="project" href="${esc(p.link)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="project">${inner}</div>`;
  }).join('');
}
