// Menu burger pour mobile
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

if (burger) {
    burger.addEventListener('click', () => {
        // Toggle navigation
        navLinks.classList.toggle('active');

        // Animation des lignes du burger
        burger.classList.toggle('toggle');

        // Désactiver le défilement de la page lorsque le menu est ouvert
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
    });
}

// Fermer le menu lorsqu'un lien est cliqué (pour mobile)
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('toggle');
        document.body.style.overflow = 'auto';
    });
});

// Animation au défilement
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.style.boxShadow = window.scrollY > 10 ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none';
});

// Chargement des projets (pour la page projets.html)
document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.projects-grid')) {
        fetchProjects();
    }
    // Reveal elements on load
    initReveal();
    initStats();
});
function fetchProjects() {
    const projects = [

        {
            title: "Plateforme Compta IA (Multi-acteurs)",
            description: "Plateforme comptable SaaS sécurisée avec gestion de rôles (Admin, Client, Collab), allocation dynamique d'espaces NAS et notifications.",
            tags: ["#React", "#n8n", "#PostgreSQL", "#Docker", "#NAS", "#JWT"],
            demoLink: "#",
            detailLink: "projet_odace_compta.html"
        },
        {
            title: "GED Intelligente & Automatisée",
            description: "Système automatisé de classement et d'indexation de documents via n8n. Workflows d'approbation et recherche intelligente.",
            tags: ["#n8n", "#IA", "#Automation", "#Workflow"],
            demoLink: "#",
            detailLink: "projet_odace_ged.html"
        },
        {
            title: "Système de Recrutement (Recrute IA)",
            description: "Automatisation complète du recrutement : IHM React pour la gestion des candidats et workflows n8n pour les relances et communications.",
            tags: ["#n8n", "#React", "#PostgreSQL", "#Docker"],
            demoLink: "#",
            detailLink: "projet_odace_recrutement.html"
        },
        {
            id: "school-management",
            title: "Application de gestion d'école",
            description: "Application de gestion d'etablissement scolaire moderne utilisant une API de fullcalendar pour la gestions des evements et emplois du temps.",
            tags: ["#HTML", "#Boostrap", "#javascript", "#api", "#ajax", "#laravel", "#SQL"],
            demoLink: "https://insetgroup.tn/",
            detailLink: "projet_inset.html"
        },
        {

            title: "HomeFit Shop",
            description: "Application de vente en ligne d'équipement de sport (fitness)",
            tags: ["#html", "#Boostrap", "#js", 'php', 'sql'],
            demoLink: "#",
            detailLink: "projet_homefit.html"
        },
        {
            id: "weather-app",
            title: "Application météo",
            description: "Application utilisant une API météo pour afficher la météo de toutes les villes du monde.",
            tags: ["#HTML", "#Css", "#javascript", "#api", "#async"],
            demoLink: "#",
            detailLink: "projet_meteo.html"
        }
    ];

    const projectsGrid = document.querySelector('.projects-grid');

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.detailLink}" class="btn">Détails du projet</a>
                ${project.demoLink !== '#' ? `<a href="${project.demoLink}" target="_blank" class="btn btn-secondary">Voir la démo</a>` : ''}
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// Gestion des liens actifs
function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();

        // Retirer la classe active de tous les liens
        link.classList.remove('active');

        // Ajouter la classe active au lien correspondant à la page actuelle
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

// Appeler la fonction au chargement et lors des changements de page
document.addEventListener('DOMContentLoaded', setActiveLink);
window.addEventListener('popstate', setActiveLink);

// Reveal on scroll using IntersectionObserver
function initReveal() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// Simple counter animation for stats
function initStats() {
    const counters = document.querySelectorAll('.stat-value');
    counters.forEach(el => {
        const target = parseInt(el.getAttribute('data-target') || 0, 10);
        let started = false;
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !started) {
                    started = true;
                    let current = 0;
                    const step = Math.ceil(target / 60);
                    const t = setInterval(() => {
                        current += step;
                        if (current >= target) { el.textContent = target; clearInterval(t); } else el.textContent = current;
                    }, 15);
                }
            });
        }, { threshold: 0.5 });
        io.observe(el);
    });
}

