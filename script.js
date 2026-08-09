// Menu burger + overlay
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');
const navOverlay = document.querySelector('.nav-overlay');
const header = document.querySelector('header');

function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove('active');
    burger.classList.remove('toggle');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.add('active');
    burger.classList.add('toggle');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Fermer le menu');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

if (burger && navLinks) {
    burger.addEventListener('click', () => {
        const isOpen = navLinks.classList.contains('active');
        if (isOpen) closeMenu();
        else openMenu();
    });
}

if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
}

navLinksItems.forEach(item => {
    item.addEventListener('click', closeMenu);
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});

// Header scroll state
function updateHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.projects-grid')) {
        fetchProjects();
    }
    initReveal();
    initStats();
    setActiveLink();
});

function fetchProjects() {
    const projects = [
        {
            title: "Plateforme Compta IA (Multi-acteurs)",
            description: "Plateforme comptable SaaS sécurisée avec rôles (Admin, Client, Collab), allocation dynamique d'espaces NAS et notifications.",
            tags: ["React", "n8n", "PostgreSQL", "Docker", "JWT"],
            demoLink: "#",
            detailLink: "projet_odace_compta.html"
        },
        {
            title: "GED Intelligente & Automatisée",
            description: "Classement et indexation automatisés de documents via n8n. Workflows d'approbation et recherche intelligente.",
            tags: ["n8n", "IA", "Automation", "Workflow"],
            demoLink: "#",
            detailLink: "projet_odace_ged.html"
        },
        {
            title: "Recrute IA",
            description: "Automatisation du recrutement : IHM React pour les candidatures et workflows n8n pour relances et communications.",
            tags: ["n8n", "React", "PostgreSQL", "Docker"],
            demoLink: "#",
            detailLink: "projet_odace_recrutement.html"
        },
        {
            title: "Gestion d'établissement scolaire",
            description: "Application Laravel complète pour la gestion scolaire, emplois du temps et événements via FullCalendar.",
            tags: ["Laravel", "JavaScript", "API", "SQL"],
            demoLink: "https://insetgroup.tn/",
            detailLink: "projet_inset.html"
        },
        {
            title: "HomeFit Shop",
            description: "Boutique en ligne d'équipements fitness — catalogue, panier et gestion des commandes.",
            tags: ["PHP", "HTML", "JavaScript", "SQL"],
            demoLink: "#",
            detailLink: "projet_homefit.html"
        },
        {
            title: "Application météo",
            description: "Consultation météo mondiale via API, interface claire et requêtes asynchrones.",
            tags: ["HTML", "CSS", "JavaScript", "API"],
            demoLink: "#",
            detailLink: "projet_meteo.html"
        }
    ];

    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;

    projects.forEach((project, index) => {
        const projectCard = document.createElement('article');
        projectCard.className = 'project-card reveal';
        if (index % 3 === 1) projectCard.classList.add('reveal-delay-1');
        if (index % 3 === 2) projectCard.classList.add('reveal-delay-2');

        const num = String(index + 1).padStart(2, '0');

        projectCard.innerHTML = `
            <span class="project-card-index">${num}</span>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.detailLink}" class="btn btn-filled">Détails</a>
                ${project.demoLink !== '#' ? `<a href="${project.demoLink}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Démo</a>` : ''}
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });

    initReveal();
}

function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const linkPage = href.split('/').pop();
        link.classList.remove('active');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('popstate', setActiveLink);

function initReveal() {
    const elements = document.querySelectorAll('.reveal:not(.visible)');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('visible'));
        return;
    }

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => obs.observe(el));
}

function initStats() {
    const counters = document.querySelectorAll('.stat-value');
    if (!counters.length) return;

    counters.forEach(el => {
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        let started = false;

        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting || started) return;
                started = true;
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 40));
                const t = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = String(target);
                        clearInterval(t);
                    } else {
                        el.textContent = String(current);
                    }
                }, 28);
                io.unobserve(el);
            });
        }, { threshold: 0.45 });

        io.observe(el);
    });
}
