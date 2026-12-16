/* Special screens: dashboard, public pages, SaaS pages, dynamic-upgrade page. */

function dashboardPage() {
    const students = list('students').length;
    const teachers = list('teachers').length;
    const attPct = attendancePercent('studentAttendance');
    const collected = list('feePayments').filter(p => p.status === 'Completed').reduce((s, p) => s + Number(p.amount), 0);
    const pendingChallans = list('feeChallans').filter(c => c.status === 'Pending');
    const pending = pendingChallans.reduce((s, c) => s + challanTotal(c), 0);
    const expenses = list('expenses').filter(e => e.status === 'Recorded').reduce((s, e) => s + Number(e.amount), 0);
    const payrollCost = list('payroll').filter(p => p.status === 'Paid')
        .reduce((s, p) => s + Number(p.basic) + Number(p.allowance) - Number(p.deduction), 0);
    const marks = list('marks');
    const avgPct = marks.length
        ? Math.round(marks.reduce((s, m) => s + m.marksObtained / m.totalMarks * 100, 0) / marks.length * 10) / 10
        : 0;

    return bannerHtml() +
        '<h1>Dashboard</h1>' +
        '<div class="kpi-grid">' +
        kpi(students, 'Students enrolled') +
        kpi(teachers, 'Teachers') +
        kpi(attPct + '%', 'Student attendance') +
        kpi('PKR ' + collected.toLocaleString('en-PK'), 'Fees collected') +
        kpi('PKR ' + pending.toLocaleString('en-PK'), 'Fees pending (' + pendingChallans.length + ' challans)') +
        kpi(avgPct + '%', 'Average exam score') +
        '</div>' +
        '<div class="card"><h2>Recent audit activity</h2>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Action</th><th>Module</th><th>Detail</th></tr></thead><tbody>' +
        list('auditLog').slice(-8).reverse().map(a =>
            '<tr><td>' + escapeHtml(a.date) + '</td><td>' + escapeHtml(a.action) + '</td><td>' + escapeHtml(a.module) +
            '</td><td>' + escapeHtml(a.detail) + '</td></tr>').join('') +
        '</tbody></table></div></div>' +
        '<div class="card"><h2>Finance summary</h2>' +
        '<div class="table-wrap"><table class="table"><tbody>' +
        '<tr><th>Fee payments received</th><td>PKR ' + collected.toLocaleString('en-PK') + '</td></tr>' +
        '<tr><th>Fees still pending</th><td>PKR ' + pending.toLocaleString('en-PK') + '</td></tr>' +
        '<tr><th>Expenses recorded</th><td>PKR ' + expenses.toLocaleString('en-PK') + '</td></tr>' +
        '<tr><th>Payroll paid</th><td>PKR ' + payrollCost.toLocaleString('en-PK') + '</td></tr>' +
        '<tr><th>Net (fees − expenses − payroll)</th><td>PKR ' + (collected - expenses - payrollCost).toLocaleString('en-PK') + '</td></tr>' +
        '</tbody></table></div>' +
        '<div class="modal-actions"><button class="btn-outline no-print" onclick="window.print()">Print this report</button></div></div>';
}
function kpi(v, l) { return '<div class="kpi"><div class="kpi-value">' + v + '</div><div class="kpi-label">' + l + '</div></div>'; }
function bannerHtml() {
    return '<div class="banner"><p><strong>This is a demo.</strong> All data lives only in this browser (localStorage). ' +
        'Do you want to make this DYNAMIC?</p>' +
        '<a class="btn-primary" href="#/dynamic">Yes, show me the next step</a></div>';
}

function dynamicPage() {
    return '<h1>Do you want to make this DYNAMIC?</h1>' +
        '<div class="card"><p>Right now every student, fee and exam mark you see is stored only in <strong>this browser</strong> ' +
        'using localStorage. If you open this page on another computer, the data will not be there.</p>' +
        '<h2>What a dynamic version means</h2>' +
        '<ul><li>A <strong>Python</strong> server (Flask or Django) running on the internet.</li>' +
        '<li>A <strong>PostgreSQL</strong> database holding all records safely in one place.</li>' +
        '<li><strong>Real logins</strong> with sessions and roles (admin, teacher, student, parent) — each user sees only their own data.</li>' +
        '<li>Many users working at the same time, from any device.</li>' +
        '<li>A live server URL you can share with the whole school.</li></ul>' +
        '<h2>Upgrade steps</h2>' +
        '<ol><li>Design the PostgreSQL schema (students, classes, fees, exams, users, tenants…).</li>' +
        '<li>Build a Flask/Django backend with REST endpoints that mirror the list/get/create/update/remove functions in data.js.</li>' +
        '<li>Add real authentication: hashed passwords, sessions, role-based access.</li>' +
        '<li>Replace the localStorage calls in data.js with fetch() calls to the API — the screens stay the same.</li>' +
        '<li>Deploy the server and connect the database.</li>' +
        '<li>Test fee totals, attendance percentages and exam marks against real school data.</li></ol>' +
        '<p><a class="btn-primary" href="#/dashboard">Back to dashboard</a></p></div>';
}

function homePage() {
    return '<section class="hero"><h1>Run your whole school from one place</h1>' +
        '<p>SchoolMS brings students, classes, attendance, fees, exams and results into one simple system — for admins, teachers, students and parents.</p>' +
        '<a class="btn-primary" href="#/dashboard">Open the dashboard</a> ' +
        '<a class="btn-outline" href="#/pricing">See pricing</a></section>' +
        '<section><h2>What is inside</h2><div class="feature-grid">' +
        ['Students and admissions', 'Classes, subjects and timetable', 'Attendance for students and staff',
         'Fee challans, payments and scholarships', 'Exams, marks and result cards', 'Library, transport and hostel',
         'Payroll and expenses', 'Multi-branch and multi-tenant SaaS']
        .map(f => '<div class="card"><h3>' + f + '</h3><p>Full create, read, update and delete with search, filters and printable reports.</p></div>').join('') +
        '</div></section>';
}
function aboutPage() {
    return '<h1>About SchoolMS</h1><div class="card"><p>SchoolMS is a demonstration school management system built with plain HTML, CSS and JavaScript. ' +
        'It shows how a complete school platform looks and behaves: 33 modules covering people, academics, attendance, finance, operations and SaaS billing.</p>' +
        '<p>This demo stores all data in your browser only, so you can explore every screen safely. The next step for a real school is a Python and PostgreSQL backend with real logins.</p></div>';
}
function featuresPage() {
    return '<h1>Features</h1><div class="feature-grid">' +
        [['Students', 'Admissions, profiles, parents and certificates.'],
         ['Academics', 'Classes, sections, subjects, timetable and homework.'],
         ['Attendance', 'Daily marking for students and staff with live percentages.'],
         ['Fees', 'Structures, challans, payments, scholarships and discounts.'],
         ['Exams', 'Exam schedules, marks entry and printable result cards.'],
         ['Operations', 'Library, transport routes, hostel, events and notices.'],
         ['Finance', 'Expenses, payroll and an audit trail that is never erased.'],
         ['SaaS', 'Tenants, plans, subscriptions and monthly billing.']]
        .map(f => '<div class="card"><h3>' + f[0] + '</h3><p>' + f[1] + '</p></div>').join('') + '</div>';
}
function servicesPage() {
    return '<h1>Services</h1><div class="card"><p>The SchoolMS platform is offered as a monthly subscription. A school can:</p>' +
        '<ul><li>Sign up and get its own tenant space.</li>' +
        '<li>Import existing student and fee data from JSON.</li>' +
        '<li>Manage multiple branches under one account.</li>' +
        '<li>Print challans, result cards and monthly reports.</li></ul>' +
        '<p><a class="btn-primary" href="#/contact">Contact us</a></p></div>';
}
function contactPage() {
    const msgs = list('contactMessages');
    let html = '<h1>Contact us</h1><div class="card"><p>Send us a message — in this demo it is saved to the Contact messages module.</p>' +
        '<form id="contactForm" novalidate><div class="form-grid">' +
        '<div class="form-group"><label class="form-label" for="cName">Your name *</label><input class="form-input" id="cName" required></div>' +
        '<div class="form-group"><label class="form-label" for="cEmail">Email *</label><input class="form-input" id="cEmail" type="email" required></div>' +
        '<div class="form-group"><label class="form-label" for="cSubject">Subject *</label><input class="form-input" id="cSubject" required></div>' +
        '<div class="form-group"><label class="form-label" for="cMsg">Message *</label><input class="form-input" id="cMsg" required></div>' +
        '</div><div class="modal-actions"><button class="btn-primary" type="submit">Send message</button></div></form></div>' +
        '<div class="card"><h2>Received messages</h2>';
    if (!msgs.length) html += '<div class="empty-state">No messages yet.</div>';
    else html += '<div class="table-wrap"><table class="table"><thead><tr><th>From</th><th>Subject</th><th>Date</th><th>Status</th></tr></thead><tbody>' +
        msgs.map(m => '<tr><td>' + escapeHtml(m.name) + '</td><td>' + escapeHtml(m.subject) + '</td><td>' + escapeHtml(m.date || '') +
        '</td><td><span class="badge">' + escapeHtml(m.status) + '</span></td></tr>').join('') + '</tbody></table></div>';
    html += '</div>';
    requestAnimationFrame(() => {
        const f = document.getElementById('contactForm');
        if (f) f.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('cName').value.trim();
            const email = document.getElementById('cEmail').value.trim();
            const subject = document.getElementById('cSubject').value.trim();
            const message = document.getElementById('cMsg').value.trim();
            if (!name || !email || !subject || !message) { toast('Please fill in all fields.', 'error'); return; }
            create('contactMessages', { name, email, subject, message, date: new Date().toISOString().slice(0, 10), status: 'New' });
            toast('Message sent. It is saved in the demo.', 'success');
            renderRoute();
        });
    });
    return html;
}
function pricingPage() {
    return '<h1>Pricing</h1><div class="feature-grid">' +
        list('plans').map(p => '<div class="card price-card"><h2>' + escapeHtml(p.name) + '</h2>' +
        '<div class="amount">PKR ' + Number(p.price).toLocaleString('en-PK') + '</div><p>per month</p>' +
        '<p>' + escapeHtml(p.features) + '</p>' +
        '<a class="btn-primary" href="#/signup">Start with ' + escapeHtml(p.name) + '</a></div>').join('') +
        '</div><p style="color:var(--color-muted)">Demo only — no card details are ever collected.</p>';
}
function loginPage() {
    let html = '<h1>Log in</h1><div class="card"><p>Demo login: pick a role, no password needed. Real authentication comes with the Python and PostgreSQL upgrade.</p>' +
        '<div class="form-group"><label class="form-label" for="roleSel">Role</label>' +
        '<select class="form-input" id="roleSel"><option>admin</option><option>teacher</option><option>student</option><option>parent</option></select></div>' +
        '<button class="btn-primary" id="loginBtn">Log in as selected role</button></div>';
    requestAnimationFrame(() => {
        document.getElementById('loginBtn').addEventListener('click', () => {
            const role = document.getElementById('roleSel').value;
            sessionStorage.setItem('schoolms-role', role);
            toast('Logged in as ' + role + ' (demo).', 'success');
            location.hash = role === 'admin' ? '#/admin' : '#/dashboard';
        });
    });
    return html;
}
function signupPage() {
    let html = '<h1>Sign up</h1><div class="card"><p>Create a demo tenant. Nothing real is collected — no passwords, no card details.</p>' +
        '<form id="signupForm" novalidate><div class="form-grid">' +
        '<div class="form-group"><label class="form-label" for="sSchool">School name *</label><input class="form-input" id="sSchool" required></div>' +
        '<div class="form-group"><label class="form-label" for="sEmail">Your email *</label><input class="form-input" id="sEmail" type="email" required></div>' +
        '</div><div class="modal-actions"><button class="btn-primary" type="submit">Create demo tenant</button></div></form></div>';
    requestAnimationFrame(() => {
        document.getElementById('signupForm').addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('sSchool').value.trim();
            const email = document.getElementById('sEmail').value.trim();
            if (!name || !email) { toast('Please fill in all fields.', 'error'); return; }
            create('tenants', { name, plan: 'Starter', joined: new Date().toISOString().slice(0, 10), status: 'Active' });
            toast('Demo tenant created. See it under SaaS → Tenants.', 'success');
            location.hash = '#/dashboard';
        });
    });
    return html;
}
function adminPage() {
    const tenants = list('tenants');
    const active = tenants.filter(t => t.status === 'Active').length;
    const mrr = list('subscriptionPayments').filter(p => p.status === 'Completed').reduce((s, p) => s + Number(p.amount), 0);
    let html = bannerHtml() + '<h1>Super admin panel</h1>' +
        '<div class="kpi-grid">' + kpi(tenants.length, 'Tenants') + kpi(active, 'Active tenants') +
        kpi('PKR ' + mrr.toLocaleString('en-PK'), 'Subscription revenue (demo data)') +
        kpi(list('auditLog').length, 'Audit entries') + '</div>' +
        '<div class="card"><h2>Tenants</h2><div class="table-wrap"><table class="table">' +
        '<thead><tr><th>School</th><th>Plan</th><th>Joined</th><th>Status</th></tr></thead><tbody>' +
        tenants.map(t => '<tr><td>' + escapeHtml(t.name) + '</td><td>' + escapeHtml(t.plan || '') + '</td><td>' +
        escapeHtml(t.joined || '') + '</td><td><span class="badge success">' + escapeHtml(t.status) + '</span></td></tr>').join('') +
        '</tbody></table></div></div>' +
        '<div class="card"><h2>Data tools</h2><p>Export the whole demo database as JSON, or import a previously exported file.</p>' +
        '<button class="btn-outline" id="expAll">Export all data</button> ' +
        '<input type="file" id="impAll" accept="application/json" aria-label="Import JSON file"></div>';
    requestAnimationFrame(() => {
        document.getElementById('expAll').addEventListener('click', exportData);
        document.getElementById('impAll').addEventListener('change', e => {
            const file = e.target.files[0];
            if (file) importData(file, ok => {
                toast(ok ? 'Data imported. Reload to see everything.' : 'Invalid JSON file.', ok ? 'success' : 'error');
                if (ok) renderRoute();
            });
        });
    });
    return html;
}