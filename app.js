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

function bindHeroDisciplines() {
  document.querySelectorAll("[data-hero-discipline]").forEach((node) => {
    const activate = () => node.classList.add("is-active");
    const deactivate = () => node.classList.remove("is-active");
    node.addEventListener("mouseenter", activate);
    node.addEventListener("mouseleave", deactivate);
    node.addEventListener("focus", activate);
    node.addEventListener("blur", deactivate);
    node.addEventListener("click", (event) => {
      event.preventDefault();
      setFilter(node.dataset.heroDiscipline, true);
    });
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
    const shortRoles = (project.roles || []).slice(0, 2).join(" · ") || (project.pendingMaterial ? "Material en actualización" : "");
    return `
      <button class="project-card" type="button" data-project="${escapeHtml(project.id)}" aria-label="Abrir proyecto ${escapeHtml(project.title)}">
        <span class="project-image-wrap">
          ${(project.image_external_url || project.image) ? `<img class="project-image" src="${escapeHtml(project.image_external_url || project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy" decoding="async">` : `<span class="project-placeholder"><span class="project-placeholder-kicker">MATERIAL EN ACTUALIZACIÓN</span><strong>${escapeHtml(project.title)}</strong><span class="project-placeholder-foot">LDC / ARCHIVO</span></span>`}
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

function getSafeMediaUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const url = value.trim();
  if (url.startsWith("//")) return null;

  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.protocol !== "https:" && parsed.origin !== window.location.origin) return null;
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (/^http:\/\//i.test(url)) return null;
    return url;
  } catch {
    return null;
  }
}

function inferMediaType(value) {
  const safeUrl = getSafeMediaUrl(value);
  if (!safeUrl) return "link";
  try {
    const parsed = new URL(safeUrl, window.location.href);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();

    if (host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com")) return "youtube";
    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) return "vimeo";
    if (host === "soundcloud.com" || host.endsWith(".soundcloud.com")) return "soundcloud";
    if (host === "open.spotify.com") return "spotify";
    if (host === "open.spotify.com") return "spotify";
    if ((host === "drive.google.com" || host === "docs.google.com") && /\/file\/d\/[^/]+/.test(path)) return "drive";
    if ((host === "loom.com" || host === "www.loom.com") && /\/share\//.test(path)) return "loom";
    if (host === "www.tiktok.com" && /\/video\/\d+/.test(path)) return "tiktok";
    if ((host === "www.instagram.com" || host === "instagram.com") && /^\/(p|reel|tv)\/[^/]+/.test(path)) return "instagram";
    if (/\.(mp4|webm|mov|m4v)(?:$)/i.test(path)) return "video";
    if (/\.(mp3|wav|m4a|aac|ogg|flac)(?:$)/i.test(path)) return "audio";
    if (/\.(png|jpe?g|gif|webp|avif)(?:$)/i.test(path)) return "image";
    return "link";
  } catch {
    return "link";
  }
}

function getEmbedUrl(item) {
  const raw = getSafeMediaUrl(item.url || item.external_url || item.embedUrl);
  if (!raw) return null;

  try {
    const parsed = new URL(raw, window.location.href);
    const host = parsed.hostname.toLowerCase();

    if (item.type === "youtube") {
      let videoId = "";
      if (host === "youtu.be") videoId = parsed.pathname.slice(1).split("/")[0];
      else if (host === "youtube.com" || host.endsWith(".youtube.com")) videoId = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop() || "";
      else if (host === "www.youtube-nocookie.com" || host === "youtube-nocookie.com") return raw;
      return /^[a-zA-Z0-9_-]{6,20}$/.test(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
    }

    if (item.type === "vimeo") {
      if (host === "player.vimeo.com") return raw;
      if (host === "vimeo.com" || host === "www.vimeo.com") {
        const videoId = parsed.pathname.split("/").filter(Boolean).pop() || "";
        const hash = parsed.searchParams.get("h");
        return /^\d+$/.test(videoId) ? `https://player.vimeo.com/video/${videoId}${hash ? `?h=${encodeURIComponent(hash)}` : ""}` : null;
      }
      return null;
    }

    if (item.type === "soundcloud") {
      if (host === "w.soundcloud.com") return raw;
      if (host === "soundcloud.com" || host.endsWith(".soundcloud.com")) {
        return `https://w.soundcloud.com/player/?url=${encodeURIComponent(raw)}&color=%23e16b50&auto_play=false&visual=true`;
      }
      return null;
    }

    if (item.type === "spotify") {
      if (host !== "open.spotify.com") return null;
      const parts = parsed.pathname.split("/").filter(Boolean);
      const index = parts[0] === "embed" ? 1 : 0;
      const kind = parts[index];
      const id = parts[index + 1];
      if (!["track", "album", "playlist", "artist", "show", "episode"].includes(kind) || !id) return null;
      return `https://open.spotify.com/embed/${kind}/${encodeURIComponent(id)}`;
    }

    if (item.type === "drive") {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      const id = match?.[1] || parsed.searchParams.get("id");
      return id ? `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview` : null;
    }

    if (item.type === "loom") {
      const match = parsed.pathname.match(/\/share\/([^/]+)/);
      return match?.[1] ? `https://www.loom.com/embed/${encodeURIComponent(match[1])}` : null;
    }

    if (item.type === "tiktok") {
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      return match?.[1] ? `https://www.tiktok.com/player/v1/${match[1]}?music_info=1&description=1` : null;
    }

    if (item.type === "embed") {
      const allowedHosts = [
        "www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "youtube-nocookie.com",
        "player.vimeo.com", "w.soundcloud.com", "open.spotify.com", "drive.google.com",
        "www.loom.com", "loom.com", "www.tiktok.com"
      ];
      return allowedHosts.includes(host) ? raw : null;
    }
    return null;
  } catch {
    return null;
  }
}
function renderMediaItem(source) {
  const item = typeof source === "string" ? { url: source } : source;
  if (!item || typeof item !== "object") return "";
  const type = item.type || inferMediaType(item.url || item.external_url);
  const title = escapeHtml(item.title || item.caption || "Material del proyecto");
  const url = getSafeMediaUrl(item.url || item.external_url);
  const creditValues = Array.isArray(item.credits) ? item.credits : (typeof item.credits === "string" ? [item.credits] : []);
  const credits = creditValues.map((credit) => typeof credit === "string" ? credit.trim() : (credit?.credit || credit?.role || credit?.label || "")).filter(Boolean);
  const creditMarkup = credits.length ? `<div class="content-item-credit" aria-label="Mi participación en esta pieza"><span class="content-item-credit-label">MI APORTE</span><div class="content-item-credit-tags">${credits.map((credit) => `<span>${escapeHtml(credit)}</span>`).join("")}</div></div>` : "";
  const caption = item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : "";

  if (type === "instagram" && url) {
    return `<figure class="dialog-media-item dialog-instagram">${creditMarkup}<blockquote class="instagram-media" data-instgrm-permalink="${escapeHtml(url)}" data-instgrm-version="14"><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Ver publicación en Instagram</a></blockquote>${caption}</figure>`;
  }

  if (["embed", "youtube", "vimeo", "soundcloud", "spotify", "drive", "loom", "tiktok"].includes(type)) {
    const embedUrl = getEmbedUrl({...item, type});
    if (!embedUrl) return "";
    return `<figure class="dialog-media-item dialog-embed">${creditMarkup}<iframe src="${escapeHtml(embedUrl)}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>${caption}</figure>`;
  }
  if (!url) return "";
  if (type === "video") {
    const poster = getSafeMediaUrl(item.poster);
    return `<figure class="dialog-media-item">${creditMarkup}<video controls playsinline preload="metadata" ${poster ? `poster="${escapeHtml(poster)}"` : ""}><source src="${escapeHtml(url)}">Tu navegador no puede reproducir este video.</video>${caption}</figure>`;
  }
  if (type === "audio") {
    return `<figure class="dialog-media-item dialog-audio">${creditMarkup}<div class="dialog-audio-title">${title}</div><audio controls preload="none" src="${escapeHtml(url)}">Tu navegador no puede reproducir este audio.</audio>${caption}</figure>`;
  }
  if (type === "file") {
    return `<figure class="dialog-file">${creditMarkup}<span class="dialog-file-label">ARCHIVO / ${escapeHtml(item.format || "DOCUMENTO")}</span><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${title} <span aria-hidden="true">↗</span></a>${caption}</figure>`;
  }
  if (type === "image") {
    return `<figure class="dialog-media-item">${creditMarkup}<img src="${escapeHtml(url)}" alt="${escapeHtml(item.alt || item.caption || title)}" loading="lazy" decoding="async">${caption}</figure>`;
  }
  if (type === "link" && url) {
    return `<figure class="dialog-file">${creditMarkup}<span class="dialog-file-label">ENLACE EXTERNO</span><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${title} ↗</a>${caption}</figure>`;
  }
  return "";
}

function renderMediaItems(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return items.map(renderMediaItem).filter(Boolean).join("");
}

function renderProjectMedia(project) {
  const sections = Array.isArray(project.content_sections) ? project.content_sections : [];
  const legacyItems = Array.isArray(project.media) ? project.media : [];
  const sectionMarkup = sections.map((section) => {
    const content = renderMediaItems(section.items);
    if (!content) return "";
    const title = escapeHtml(section.title || "Otros contenidos");
    const description = section.description ? `<p class="dialog-content-group-description">${escapeHtml(section.description)}</p>` : "";
    return `<section class="dialog-content-group"><header class="dialog-content-group-heading"><h4>${title}</h4>${description}</header><div class="dialog-media-grid">${content}</div></section>`;
  }).filter(Boolean).join("");
  const legacyMarkup = renderMediaItems(legacyItems);
  if (!sectionMarkup && !legacyMarkup) return "";
  return `<section class="dialog-media-section" aria-label="Contenidos del proyecto"><h3 class="dialog-media-heading">Contenidos</h3>${sectionMarkup}${legacyMarkup ? `<section class="dialog-content-group dialog-content-group-uncategorized"><header class="dialog-content-group-heading"><h4>Material complementario</h4></header><div class="dialog-media-grid">${legacyMarkup}</div></section>` : ""}</section>`;
}
function processInstagramEmbeds() {
  const embeds = dialogContent.querySelectorAll(".instagram-media");
  if (!embeds.length) return;

  const process = () => {
    if (window.instgrm?.Embeds?.process) window.instgrm.Embeds.process();
  };

  if (window.instgrm?.Embeds?.process) {
    process();
    return;
  }

  let script = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
  if (!script) {
    script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = process;
    document.body.appendChild(script);
  } else {
    script.addEventListener("load", process, { once: true });
  }
}
function openProject(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  if (!project) return;

  const disciplineNames = project.disciplines.map((id) => getDiscipline(id)?.title).filter(Boolean);
  const links = (project.links || []).map((link) => {
    const url = getSafeMediaUrl(link.url);
    if (!url) return "";
    return `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a></li>`;
  }).filter(Boolean).join("");

  dialogContent.innerHTML = `
    ${(project.image_external_url || project.image) ? `<img class="dialog-hero" src="${escapeHtml(project.image_external_url || project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}">` : `<div class="dialog-placeholder"><span>MATERIAL EN ACTUALIZACIÓN</span><strong>${escapeHtml(project.title)}</strong></div>`}
    <p class="dialog-eyebrow">${escapeHtml(project.kind)}${disciplineNames.length ? ` · ${escapeHtml(disciplineNames.join(" / "))}` : ""}</p>
    <h2 class="dialog-title" id="dialog-title">${escapeHtml(project.title)}</h2>
    ${project.context ? `<section class="dialog-project-context"><span>EL PROYECTO</span><p>${escapeHtml(project.context)}</p></section>` : ""}
    ${project.description ? `<section class="dialog-project-description"><span>MI TRABAJO</span><p>${escapeHtml(project.description)}</p></section>` : ""}
    ${renderProjectMedia(project)}
    <div class="dialog-details">
      <div>
        <h3>Participación general</h3>
        <ul class="dialog-role-list">${(project.roles || []).length ? project.roles.map((role) => `<li>${escapeHtml(role)}</li>`).join("") : "<li>La participación y los créditos específicos se completarán al incorporar el material.</li>"}</ul>
      </div>
      <div>
        <h3>Enlaces y material externo</h3>
        ${links ? `<ul class="dialog-link-list">${links}</ul>` : '<p class="dialog-description">No hay enlaces externos disponibles para este proyecto.</p>'}
      </div>
    </div>
  `;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
  requestAnimationFrame(processInstagramEmbeds);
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

    bindHeroDisciplines();
    renderFilters();
    renderProjects();
  } catch (error) {
    console.error("Portfolio: error al cargar los proyectos.", error);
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
