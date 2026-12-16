/* Hash router: #/home, #/about, #/features, #/services, #/contact,
   #/pricing, #/login, #/signup, #/dashboard, #/admin, #/dynamic, #/m/<module> */

const ROUTES = {
    '': 'home', 'home': 'home', 'about': 'about', 'features': 'features',
    'services': 'services', 'contact': 'contact', 'pricing': 'pricing',
    'login': 'login', 'signup': 'signup', 'dashboard': 'dashboard',
    'admin': 'admin', 'dynamic': 'dynamic'
};

function buildNav() {
    const nav = document.getElementById('navList');
    const groups = {};
    MODULES.forEach(m => { (groups[m.group] = groups[m.group] || []).push(m); });
    let html = '<a class="nav-item" href="#/dashboard">Dashboard</a>' +
        '<a class="nav-item" href="#/admin">Super admin</a>' +
        '<a class="nav-item" href="#/dynamic">Make it DYNAMIC</a>';
    Object.keys(groups).forEach(g => {
        html += '<div class="nav-group-label">' + g + '</div>';
        groups[g].forEach(m => {
            html += '<a class="nav-item" data-module="' + m.key + '" href="#/m/' + m.key + '">' + m.label + '</a>';
        });
    });
    nav.innerHTML = html;
}

function currentRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    if (h.startsWith('m/')) return { page: 'module', key: h.slice(2) };
    return { page: ROUTES[h] || 'home' };
}

function renderRoute() {
    const main = document.getElementById('mainContent');
    const r = currentRoute();
    let html;
    if (r.page === 'module') html = renderCrud(r.key);
    else if (r.page === 'dashboard') html = dashboardPage();
    else if (r.page === 'admin') html = adminPage();
    else if (r.page === 'dynamic') html = dynamicPage();
    else if (r.page === 'about') html = aboutPage();
    else if (r.page === 'features') html = featuresPage();
    else if (r.page === 'services') html = servicesPage();
    else if (r.page === 'contact') html = contactPage();
    else if (r.page === 'pricing') html = pricingPage();
    else if (r.page === 'login') html = loginPage();
    else if (r.page === 'signup') html = signupPage();
    else html = homePage();
    main.innerHTML = html;
    main.focus({ preventScroll: true });
    /* highlight active nav item */
    document.querySelectorAll('.nav-item').forEach(a => {
        a.classList.toggle('active',
            (r.page === 'module' && a.dataset.module === r.key) ||
            (r.page !== 'module' && a.getAttribute('href') === '#/' + r.page));
    });
    closeSidebar();
}

function closeSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    sb.classList.remove('open');
    bd.hidden = true;
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
}

function init() {
    buildNav();
    window.addEventListener('hashchange', renderRoute);
    const toggle = document.getElementById('menuToggle');
    toggle.addEventListener('click', () => {
        const sb = document.getElementById('sidebar');
        const bd = document.getElementById('sidebarBackdrop');
        const open = sb.classList.toggle('open');
        bd.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('sidebarBackdrop').addEventListener('click', closeSidebar);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeSidebar(); } });
    renderRoute();
}
init();