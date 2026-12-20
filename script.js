const LANG_KEY = 'portfolio-lang';
const SUPPORTED_LANGS = ['en', 'fr', 'ro'];

const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');
const navOverlay = document.querySelector('.nav-overlay');
const header = document.querySelector('header');

function getLang() {
    const stored = localStorage.getItem(LANG_KEY);
    return SUPPORTED_LANGS.includes(stored) ? stored : 'en';
}

function t(path) {
    const lang = getLang();
    const table = (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N[lang]) || {};
    const fallback = (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.en) || {};
    const read = (source) => path.split('.').reduce((acc, key) => (acc && acc[key] != null ? acc[key] : null), source);
    const value = read(table);
    return value != null ? value : read(fallback);
}

window.t = t;
window.getLang = getLang;

function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n'));
        if (value != null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-html'));
        if (value != null) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-placeholder'));
        if (value != null) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-aria'));
        if (value != null) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-alt'));
        if (value != null) el.setAttribute('alt', value);
    });

    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-content'));
        if (value != null) el.setAttribute('content', value);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const value = t(el.getAttribute('data-i18n-title'));
        if (value != null) el.setAttribute('title', value);
    });

    const titleKey = document.body.getAttribute('data-title-key');
    if (titleKey) {
        const title = t(titleKey);
        if (title) document.title = title;
    }

    document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
        const active = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (burger) {
        const open = navLinks && navLinks.classList.contains('active');
        burger.setAttribute('aria-label', open ? t('nav.close') : t('nav.open'));
    }

    if (document.querySelector('.projects-grid')) {
        fetchProjects();
    }
}

function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    localStorage.setItem(LANG_KEY, lang);
    applyTranslations();
}

function initLangSwitch() {
    document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
        btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
    });
}

function closeMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.remove('active');
    burger.classList.remove('toggle');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', t('nav.open') || 'Open menu');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openMenu() {
    if (!navLinks || !burger) return;
    navLinks.classList.add('active');
    burger.classList.add('toggle');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', t('nav.close') || 'Close menu');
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

function updateHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

document.addEventListener('DOMContentLoaded', function () {
    initMobileTabbar();
    initLangSwitch();
    applyTranslations();
    initReveal();
    initStats();
    setActiveLink();
});

function inPagesFolder() {
    return /\/Pages\//i.test(window.location.pathname);
}

function currentTab() {
    const path = window.location.pathname.replace(/\/+$/, '');
    const page = (path.split('/').pop() || '').toLowerCase();
    if (!page || page === 'index.html' || !page.includes('.')) return 'home';
    if (page === 'apropos.html') return 'about';
    if (page === 'cv.html') return 'cv';
    if (page === 'contact.html') return 'contact';
    return 'projects';
}

function tabIcon(name) {
    const icons = {
        home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
        about: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.2c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"/></svg>',
        projects: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="12.5" rx="2"/><path d="M8 7V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7"/></svg>',
        cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7.2L19 8.3V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M14 3.5V8h5"/><path d="M9 12.5h6M9 16h6"/></svg>',
        contact: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7.5 7.5 6 7.5-6"/></svg>'
    };
    return icons[name] || '';
}

function initMobileTabbar() {
    if (document.querySelector('.mobile-tabbar')) return;

    const pages = inPagesFolder();
    const items = [
        { id: 'home', href: pages ? '../index.html' : 'index.html', key: 'nav.home', label: 'Home' },
        { id: 'about', href: pages ? 'apropos.html' : 'Pages/apropos.html', key: 'nav.about', label: 'About' },
        { id: 'projects', href: pages ? 'projets.html' : 'Pages/projets.html', key: 'nav.projects', label: 'Projects' },
        { id: 'cv', href: pages ? 'cv.html' : 'Pages/cv.html', key: 'nav.cv', label: 'CV' },
        { id: 'contact', href: pages ? 'contact.html' : 'Pages/contact.html', key: 'nav.contact', label: 'Contact' }
    ];

    const nav = document.createElement('nav');
    nav.className = 'mobile-tabbar';
    nav.setAttribute('data-i18n-aria', 'nav.mobile');
    nav.setAttribute('aria-label', t('nav.mobile') || 'Mobile navigation');
    nav.innerHTML = items.map((item) => (
        '<a href="' + item.href + '" data-tab="' + item.id + '">' +
            tabIcon(item.id) +
            '<span data-i18n="' + item.key + '">' + item.label + '</span>' +
        '</a>'
    )).join('');

    document.body.appendChild(nav);
}

function fetchProjects() {
    const projects = [
        {
            id: 'hakuna',
            tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
            demoLink: '#',
            detailLink: 'projet_hakuna.html'
        },
        {
            id: 'monbara',
            tags: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
            demoLink: '#',
            detailLink: 'projet_monbara.html'
        },
        {
            id: 'sonapie',
            tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Docker'],
            demoLink: '#',
            detailLink: 'projet_sonapie.html'
        },
        {
            id: 'crm',
            tags: ['React', 'NestJS', 'PostgreSQL'],
            demoLink: '#',
            detailLink: 'projet_crm.html'
        },
        {
            id: 'yemalo',
            tags: ['React', 'Supabase'],
            demoLink: '#',
            detailLink: 'projet_yemalo.html'
        },
        {
            id: 'recrute',
            tags: ['React', 'n8n', 'PostgreSQL', 'Docker'],
            demoLink: '#',
            detailLink: 'projet_odace_recrutement.html'
        },
        {
            id: 'ged',
            tags: ['React', 'n8n', 'PostgreSQL'],
            demoLink: '#',
            detailLink: 'projet_odace_ged.html'
        },
        {
            id: 'compta',
            tags: ['React', 'n8n', 'PostgreSQL', 'Docker', 'JWT', 'NAS'],
            demoLink: '#',
            detailLink: 'projet_odace_compta.html'
        },
        {
            id: 'odoo',
            tags: ['Odoo Community', 'PostgreSQL', 'Linux'],
            demoLink: '#',
            detailLink: 'projet_odoo.html'
        },
        {
            id: 'inset',
            tags: ['Laravel', 'Eloquent', 'JavaScript', 'SQL', 'FullCalendar'],
            demoLink: 'https://insetgroup.tn/',
            detailLink: 'projet_inset.html'
        },
        {
            id: 'devops',
            tags: ['Jenkins', 'Terraform', 'AWS', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana'],
            demoLink: '#',
            detailLink: 'projet_devops.html'
        },
        {
            id: 'bestvisuel',
            tags: ['WordPress', 'Elementor Pro'],
            demoLink: '#',
            detailLink: 'projet_bestvisuel.html'
        },
        {
            id: 'homefit',
            tags: ['PHP', 'HTML', 'JavaScript', 'SQL'],
            demoLink: '#',
            detailLink: 'projet_homefit.html'
        },
        {
            id: 'meteo',
            tags: ['HTML', 'CSS', 'JavaScript', 'API'],
            demoLink: '#',
            detailLink: 'projet_meteo.html'
        }
    ];

    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    projects.forEach((project, index) => {
        const projectCard = document.createElement('article');
        projectCard.className = 'project-card reveal';
        if (index % 3 === 1) projectCard.classList.add('reveal-delay-1');
        if (index % 3 === 2) projectCard.classList.add('reveal-delay-2');

        const num = String(index + 1).padStart(2, '0');
        const title = t('cards.' + project.id + '.title') || project.id;
        const description = t('cards.' + project.id + '.desc') || '';

        projectCard.innerHTML = `
            <span class="project-card-index">${num}</span>
            <h3>${title}</h3>
            <p>${description}</p>
            <div class="tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.detailLink}" class="btn btn-filled">${t('projectsPage.details')}</a>
                ${project.demoLink !== '#' ? `<a href="${project.demoLink}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${t('projectsPage.demo')}</a>` : ''}
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });

    initReveal();
}

function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');
    const tab = currentTab();

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        const linkPage = href.split('/').pop();
        link.classList.remove('active');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.mobile-tabbar a').forEach((link) => {
        const active = link.getAttribute('data-tab') === tab;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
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
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = String(target);
                        clearInterval(timer);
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
