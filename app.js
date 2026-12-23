const disciplineList = document.querySelector("#discipline-list");
const filterBar = document.querySelector("#filter-bar");
const projectGrid = document.querySelector("#project-grid");
const workStatus = document.querySelector("#work-status");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector(".dialog-close");
const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");

let portfolioData = null;
let activeFilter = "all";

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[character]));

const getDiscipline = (id) => portfolioData.disciplines.find((item) => item.id === id);

function projectsFor(disciplineId) {
  if (disciplineId === "all") return portfolioData.projects;
  return portfolioData.projects.filter((project) => project.disciplines.includes(disciplineId));
}

function renderDisciplines() {
  disciplineList.innerHTML = portfolioData.disciplines.map((discipline, index) => {
    const count = projectsFor(discipline.id).length;
    return `
      <button class="discipline-row" type="button" data-discipline="${escapeHtml(discipline.id)}">
        <span class="discipline-number">0${index + 1}</span>
        <span class="discipline-title">${escapeHtml(discipline.title)}</span>
        <span class="discipline-description">${escapeHtml(discipline.description)}</span>
        <span class="discipline-count">${String(count).padStart(2, "0")} / trabajos</span>
        <span class="discipline-arrow" aria-hidden="true">↗</span>
      </button>
    `;
  }).join("");

  disciplineList.querySelectorAll("[data-discipline]").forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.discipline, true));
  });
}

function renderFilters() {
  const buttons = [
    '<button class="filter-chip is-active" type="button" data-filter="all" aria-pressed="true">Todo el trabajo</button>',
    ...portfolioData.disciplines.map((discipline) => {
      const count = projectsFor(discipline.id).length;
      return `<button class="filter-chip" type="button" data-filter="${escapeHtml(discipline.id)}" aria-pressed="false">${escapeHtml(discipline.title)} <span>${count}</span></button>`;
    })
  ];
  filterBar.innerHTML = buttons.join("");
  filterBar.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter, false));
  });
}

function renderProjects() {
  const projects = projectsFor(activeFilter);
  if (!projects.length) {
    const discipline = getDiscipline(activeFilter);
    projectGrid.innerHTML = `<p class="empty-state">Todavía no hay trabajos publicados en ${escapeHtml(discipline?.title || "esta disciplina")}.</p>`;
    workStatus.textContent = "Esta sección se puede ampliar a medida que se incorporen nuevos proyectos.";
    return;
  }

  projectGrid.innerHTML = projects.map((project, index) => {
    const disciplineNames = project.disciplines.map((id) => getDiscipline(id)?.title).filter(Boolean);
    const shortRoles = project.roles.slice(0, 2).join(" · ");
    return `
      <button class="project-card" type="button" data-project="${escapeHtml(project.id)}" aria-label="Abrir proyecto ${escapeHtml(project.title)}">
        <span class="project-image-wrap">
          <img class="project-image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" decoding="async">
          <span class="project-image-label">${escapeHtml(project.kind)}</span>
          <span class="project-number">0${index + 1} / ${String(projects.length).padStart(2, "0")}</span>
        </span>
        <span class="project-meta">
          <span class="project-kind">${escapeHtml(disciplineNames.slice(0, 2).join(" / "))}</span>
          <span class="project-roles">${escapeHtml(shortRoles)}</span>
        </span>
        <span class="project-title">${escapeHtml(project.title)} <span aria-hidden="true">↗</span></span>
        <span class="project-excerpt">${escapeHtml(project.excerpt)}</span>
      </button>
    `;
  }).join("");

  projectGrid.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  const activeName = activeFilter === "all" ? "todos los proyectos" : getDiscipline(activeFilter).title;
  workStatus.textContent = activeFilter === "all"
    ? "Los proyectos pueden aparecer en más de una disciplina. Cada uno conserva una única ficha."
    : `Mostrando ${projects.length} ${projects.length === 1 ? "proyecto" : "proyectos"} en ${activeName}. Cada ficha conserva el detalle completo de mi participación.`;
}

function setFilter(filter, shouldScroll) {
  activeFilter = filter;
  filterBar.querySelectorAll("[data-filter]").forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderProjects();
  if (shouldScroll) {
    document.querySelector("#trabajos").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
}

function openProject(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  if (!project) return;

  const disciplineNames = project.disciplines.map((id) => getDiscipline(id)?.title).filter(Boolean);
  const links = (project.links || []).map((link) => `
    <li><a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a></li>
  `).join("");

  dialogContent.innerHTML = `
    <img class="dialog-hero" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}">
    <p class="dialog-eyebrow">${escapeHtml(project.kind)} · ${escapeHtml(disciplineNames.join(" / "))}</p>
    <h2 class="dialog-title" id="dialog-title">${escapeHtml(project.title)}</h2>
    <p class="dialog-description">${escapeHtml(project.description)}</p>
    <div class="dialog-details">
      <div>
        <h3>Mi participación</h3>
        <ul class="dialog-role-list">${project.roles.map((role) => `<li>${escapeHtml(role)}</li>`).join("")}</ul>
      </div>
      <div>
        <h3>Material / enlaces</h3>
        ${links ? `<ul class="dialog-link-list">${links}</ul>` : '<p class="dialog-description">No hay enlaces externos disponibles para este proyecto.</p>'}
      </div>
    </div>
  `;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
}

function closeProject() {
  if (typeof dialog.close === "function" && dialog.open) dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("dialog-open");
}

async function initPortfolio() {
  try {
    const response = await fetch("./projects.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`No se pudo cargar projects.json (${response.status})`);
    portfolioData = await response.json();

    renderDisciplines();
    renderFilters();
    renderProjects();
  } catch (error) {
    console.error("Portfolio: error al cargar los proyectos.", error);
    disciplineList.innerHTML = '<p class="loading-note">No se pudieron cargar las disciplinas.</p>';
    projectGrid.innerHTML = '<p class="empty-state">No se pudo cargar la selección de trabajos. Recarga la página o revisa la conexión.</p>';
    workStatus.textContent = "Error al cargar projects.json.";
  }
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  siteMenu.classList.toggle("is-open", !isOpen);
});

siteMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    siteMenu.classList.remove("is-open");
  });
});

dialogClose.addEventListener("click", closeProject);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeProject();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProject();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

initPortfolio();
