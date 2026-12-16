/* Generic UI toolkit: toasts, modals, forms, and the CRUD screen engine
   used by every module. */

function toast(msg, type) {
    const host = document.getElementById('toastHost');
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}

function openModal(title, bodyHtml, actions) {
    const host = document.getElementById('modalHost');
    host.innerHTML =
        '<div class="modal-backdrop" id="modalBd">' +
        '<div class="modal" role="dialog" aria-modal="true" aria-label="' + title + '">' +
        '<h2>' + title + '</h2><div id="modalBody">' + bodyHtml + '</div>' +
        '<div class="modal-actions" id="modalActions"></div></div></div>';
    const actionsEl = document.getElementById('modalActions');
    (actions || []).forEach(a => {
        const b = document.createElement('button');
        b.className = a.cls || 'btn-outline';
        b.textContent = a.label;
        b.addEventListener('click', a.onClick);
        actionsEl.appendChild(b);
    });
    document.getElementById('modalBd').addEventListener('click', e => {
        if (e.target.id === 'modalBd') closeModal();
    });
    const first = host.querySelector('input, select, textarea, button');
    if (first) first.focus();
}
function closeModal() { document.getElementById('modalHost').innerHTML = ''; }

function confirmModal(title, message, onYes, yesLabel) {
    openModal(title, '<p>' + message + '</p>', [
        { label: 'Cancel', onClick: closeModal },
        { label: yesLabel || 'Confirm', cls: 'btn-danger', onClick: () => { closeModal(); onYes(); } }
    ]);
}

/* ---------- form builder ---------- */
function buildField(field, value) {
    value = value === undefined || value === null ? '' : value;
    let control;
    if (field.type === 'select') {
        control = '<select class="form-input" name="' + field.name + '" id="f_' + field.name + '">' +
            '<option value="">Select…</option>' +
            field.options.map(o => '<option' + (o === value ? ' selected' : '') + '>' + o + '</option>').join('') +
            '</select>';
    } else if (field.type === 'ref') {
        control = '<select class="form-input" name="' + field.name + '" id="f_' + field.name + '">' +
            '<option value="">Select…</option>' +
            list(field.ref).map(r => '<option value="' + r.id + '"' + (r.id === Number(value) ? ' selected' : '') + '>' +
                escapeHtml(refLabel(field.ref, r.id)) + '</option>').join('') +
            '</select>';
    } else {
        const t = field.type === 'number' ? 'number' : field.type === 'date' ? 'date' :
            field.type === 'email' ? 'email' : 'text';
        const min = field.min !== undefined ? ' min="' + field.min + '"' : '';
        control = '<input class="form-input" type="' + t + '"' + min + ' name="' + field.name + '" id="f_' + field.name + '" value="' + escapeHtml(String(value)) + '">';
    }
    return '<div class="form-group"><label class="form-label" for="f_' + field.name + '">' + field.label +
        (field.required ? ' *' : '') + '</label>' + control +
        '<div class="error-msg" id="e_' + field.name + '" hidden></div></div>';
}

function validateForm(fields, formEl) {
    let ok = true;
    const data = {};
    fields.forEach(f => {
        const input = formEl.querySelector('[name="' + f.name + '"]');
        const err = document.getElementById('e_' + f.name);
        let val = input ? input.value.trim() : '';
        input.classList.remove('field-error');
        err.hidden = true;
        if (f.required && !val) {
            err.textContent = f.label + ' is required.'; err.hidden = false;
            input.classList.add('field-error'); ok = false;
        } else if (f.type === 'number' && val !== '') {
            const n = Number(val);
            if (isNaN(n) || (f.min !== undefined && n < f.min)) {
                err.textContent = f.label + ' must be a number' + (f.min !== undefined ? ' of at least ' + f.min : '') + '.';
                err.hidden = false; input.classList.add('field-error'); ok = false;
            } else val = n;
        } else if (f.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            err.textContent = 'Enter a valid email.'; err.hidden = false;
            input.classList.add('field-error'); ok = false;
        } else if (f.type === 'ref' && val !== '') {
            val = Number(val);
        }
        data[f.name] = val;
    });
    return ok ? data : null;
}

function openForm(cfg, existing) {
    const isEdit = !!existing;
    const body = '<form id="entityForm" novalidate><div class="form-grid">' +
        cfg.fields.map(f => buildField(f, existing ? existing[f.name] : undefined)).join('') +
        '</div></form>';
    openModal((isEdit ? 'Edit ' : 'New ') + cfg.label, body, [
        { label: 'Cancel', onClick: closeModal },
        { label: isEdit ? 'Save changes' : 'Create', cls: 'btn-primary', onClick: () => {
            const data = validateForm(cfg.fields, document.getElementById('entityForm'));
            if (!data) { toast('Please fix the errors in the form.', 'error'); return; }
            if (isEdit) {
                const merged = Object.assign({}, existing, data);
                if (update(cfg.key, merged)) { closeModal(); toast(cfg.label + ' updated.', 'success'); renderRoute(); }
            } else {
                create(cfg.key, data);
                closeModal(); toast(cfg.label + ' created.', 'success'); renderRoute();
            }
        }}
    ]);
}

/* ---------- CRUD screen ---------- */
const crudState = {}; /* per-module: { q, filterField, filterVal, sortField, sortDir, page, detailId } */

function renderCrud(key) {
    const cfg = moduleConfig(key);
    if (!cfg) return '<p>Unknown module.</p>';
    const st = crudState[key] = crudState[key] ||
        { q: '', filterField: '', filterVal: '', sortField: '', sortDir: 'asc', page: 1, detailId: null, pageSize: 10 };

    if (st.detailId !== null) return renderDetail(cfg, st);

    let rows = list(key).slice();
    /* search across all text values */
    if (st.q) {
        const q = st.q.toLowerCase();
        rows = rows.filter(r => cfg.fields.some(f => String(r[f.name] ?? '').toLowerCase().includes(q)));
    }
    /* filter on first select/ref field */
    const filterField = cfg.fields.find(f => f.type === 'select' || f.type === 'ref');
    if (filterField && st.filterVal) {
        rows = rows.filter(r => String(r[filterField.name]) === st.filterVal);
    }
    /* sort */
    if (st.sortField) {
        const dir = st.sortDir === 'desc' ? -1 : 1;
        rows.sort((a, b) => {
            const av = a[st.sortField], bv = b[st.sortField];
            return (typeof av === 'number' && typeof bv === 'number' ? av - bv :
                String(av ?? '').localeCompare(String(bv ?? ''))) * dir;
        });
    }
    /* pagination */
    const total = rows.length;
    const pages = Math.max(1, Math.ceil(total / st.pageSize));
    if (st.page > pages) st.page = pages;
    const pageRows = rows.slice((st.page - 1) * st.pageSize, st.page * st.pageSize);

    let html = '<div class="card"><div class="toolbar">' +
        '<h2 style="margin:0">' + cfg.label + '</h2>';
    if (!cfg.readonly) {
        html += '<button class="btn-primary btn-sm" id="addBtn">Add new</button>';
    }
    html += '<button class="btn-outline btn-sm no-print" id="printBtn">Print report</button>' +
        '</div><div class="toolbar">' +
        '<input class="form-input" style="max-width:220px" type="search" id="searchBox" placeholder="Search ' + cfg.label.toLowerCase() + '…" value="' + escapeHtml(st.q) + '" aria-label="Search">' +
        '<button class="btn-outline btn-sm" id="exportBtn">Export JSON</button>';

    if (filterField) {
        const opts = filterField.type === 'ref'
            ? list(filterField.ref).map(r => '<option value="' + r.id + '"' + (String(r.id) === st.filterVal ? ' selected' : '') + '>' + escapeHtml(refLabel(filterField.ref, r.id)) + '</option>').join('')
            : filterField.options.map(o => '<option' + (o === st.filterVal ? ' selected' : '') + '>' + o + '</option>').join('');
        html += '<select class="form-input" style="max-width:200px" id="filterSel" aria-label="Filter by ' + filterField.label + '">' +
            '<option value="">All ' + filterField.label.toLowerCase() + '</option>' + opts + '</select>';
    }
    const sortOpts = cfg.fields.map(f => '<option value="' + f.name + '"' + (f.name === st.sortField ? ' selected' : '') + '>' + f.label + '</option>').join('');
    html += '<select class="form-input" style="max-width:200px" id="sortSel" aria-label="Sort by">' +
        '<option value="">Sort by…</option>' + sortOpts + '</select>' +
        '<button class="btn-outline btn-sm" id="sortDir">' + (st.sortDir === 'asc' ? '↑ Asc' : '↓ Desc') + '</button>' +
        '</div>';

    if (pageRows.length === 0) {
        html += '<div class="empty-state"><p>No records found.</p>' +
            (!cfg.readonly ? '<p>Use "Add new" to create the first record.</p>' : '') + '</div>';
    } else {
        const cols = cfg.fields.slice(0, 5);
        html += '<div class="table-wrap"><table class="table"><thead><tr>' +
            cols.map(f => '<th>' + f.label + '</th>').join('') + '<th>Actions</th></tr></thead><tbody>';
        pageRows.forEach(r => {
            html += '<tr>' + cols.map(f => '<td>' + formatCell(f, r[f.name]) + '</td>').join('') +
                '<td class="no-print"><button class="btn-outline btn-sm" data-view="' + r.id + '">View</button>' +
                (!cfg.readonly ? ' <button class="btn-outline btn-sm" data-edit="' + r.id + '">Edit</button>' : '');
            if (!cfg.readonly && !cfg.money) {
                html += ' <button class="btn-outline btn-sm" data-del="' + r.id + '">Delete</button>';
            } else if (cfg.money && r.status !== 'Cancelled') {
                html += ' <button class="btn-outline btn-sm" data-cancel="' + r.id + '">Cancel</button>';
            }
            html += '</td></tr>';
        });
        html += '</tbody></table></div>';
        html += '<div class="pagination">' +
            '<button class="btn-outline btn-sm" id="prevPage"' + (st.page <= 1 ? ' disabled' : '') + '>Previous</button>' +
            '<button class="btn-outline btn-sm" id="nextPage"' + (st.page >= pages ? ' disabled' : '') + '>Next</button>' +
            '<span class="page-info">Page ' + st.page + ' of ' + pages + ' – ' + total + ' record' + (total === 1 ? '' : 's') + '</span></div>';
    }
    html += '</div>';

    /* render then wire events */
    requestAnimationFrame(() => wireCrud(key, cfg, st));
    return html;
}

function formatCell(f, val) {
    if (val === undefined || val === null || val === '') return '<span style="color:var(--color-muted)">—</span>';
    if (f.type === 'ref') return escapeHtml(refLabel(f.ref, val));
    if (f.name === 'status') {
        const cls = val === 'Paid' || val === 'Completed' || val === 'Active' || val === 'Present' || val === 'Recorded' ? 'success' :
            val === 'Cancelled' || val === 'Absent' || val === 'Rejected' ? 'danger' : 'warning';
        return '<span class="badge ' + cls + '">' + escapeHtml(String(val)) + '</span>';
    }
    if (f.type === 'number' && /fee|amount|salary|price|fare|tuition|basic|allowance|deduction|discount|exam|transport|percent/i.test(f.name)) {
        return Number(val).toLocaleString('en-PK');
    }
    return escapeHtml(String(val));
}

function renderDetail(cfg, st) {
    const r = get(cfg.key, st.detailId);
    if (!r) { st.detailId = null; return renderCrud(cfg.key); }
    let html = '<div class="card"><button class="btn-outline btn-sm no-print" id="backBtn">← Back to list</button>' +
        '<h2>' + cfg.label + ' details</h2><dl class="detail-list">';
    cfg.fields.forEach(f => {
        html += '<dt>' + f.label + '</dt><dd>' + formatCell(f, r[f.name]) + '</dd>';
    });
    if (r.cancelReason) html += '<dt>Cancel reason</dt><dd>' + escapeHtml(r.cancelReason) + '</dd>';
    html += '</dl>';
    if (cfg.key === 'feeChallans') {
        const total = challanTotal(r);
        html += '<h3 style="margin-top:1rem">Challan total: PKR ' + total.toLocaleString('en-PK') + '</h3>';
    }
    if (cfg.key === 'marks') {
        const pct = r.totalMarks ? (r.marksObtained / r.totalMarks * 100) : 0;
        html += '<h3 style="margin-top:1rem">Percentage: ' + pct.toFixed(1) + '% – Grade ' + gradeOf(pct) + '</h3>';
    }
    html += '<div class="modal-actions no-print">';
    if (!cfg.readonly) html += '<button class="btn-outline" id="editBtn">Edit</button>';
    if (!cfg.readonly && !cfg.money) html += '<button class="btn-danger" id="delBtn">Delete</button>';
    if (cfg.money && r.status !== 'Cancelled') html += '<button class="btn-danger" id="cancelBtn">Cancel / Reverse</button>';
    html += '</div></div>';
    requestAnimationFrame(() => {
        const b = document.getElementById('backBtn');
        if (b) b.addEventListener('click', () => { st.detailId = null; renderRoute(); });
        const e = document.getElementById('editBtn');
        if (e) e.addEventListener('click', () => openForm(cfg, r));
        const d = document.getElementById('delBtn');
        if (d) d.addEventListener('click', () => deleteFlow(cfg, r.id));
        const c = document.getElementById('cancelBtn');
        if (c) c.addEventListener('click', () => cancelFlow(cfg, r.id));
    });
    return html;
}

function deleteFlow(cfg, id) {
    confirmModal('Delete record?', 'This will permanently remove this ' + cfg.label.toLowerCase() + ' record. This cannot be undone.', () => {
        if (remove(cfg.key, id)) { toast('Record deleted.', 'success'); crudState[cfg.key].detailId = null; renderRoute(); }
        else toast('Delete failed.', 'error');
    }, 'Delete');
}
function cancelFlow(cfg, id) {
    openModal('Cancel / Reverse record',
        '<p>Financial records are never erased. Give a reason for cancelling:</p>' +
        '<div class="form-group"><label class="form-label" for="cancelReason">Reason *</label>' +
        '<input class="form-input" id="cancelReason" type="text"></div>', [
        { label: 'Keep record', onClick: closeModal },
        { label: 'Cancel record', cls: 'btn-danger', onClick: () => {
            const reason = document.getElementById('cancelReason').value.trim();
            if (!reason) { toast('A reason is required.', 'error'); return; }
            cancelRecord(cfg.key, id, reason);
            closeModal(); toast('Record cancelled. It is kept for audit.', 'success'); renderRoute();
        }}
    ]);
}

function wireCrud(key, cfg, st) {
    const $ = id => document.getElementById(id);
    if ($('addBtn')) $('addBtn').addEventListener('click', () => openForm(cfg, null));
    if ($('printBtn')) $('printBtn').addEventListener('click', () => window.print());
    if ($('exportBtn')) $('exportBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(list(key), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = key + '.json'; a.click(); URL.revokeObjectURL(url);
        toast('Exported ' + key + '.json', 'success');
    });
    if ($('searchBox')) $('searchBox').addEventListener('input', e => { st.q = e.target.value; st.page = 1; renderRoute(); });
    if ($('filterSel')) $('filterSel').addEventListener('change', e => { st.filterVal = e.target.value; st.page = 1; renderRoute(); });
    if ($('sortSel')) $('sortSel').addEventListener('change', e => { st.sortField = e.target.value; renderRoute(); });
    if ($('sortDir')) $('sortDir').addEventListener('click', () => { st.sortDir = st.sortDir === 'asc' ? 'desc' : 'asc'; renderRoute(); });
    if ($('prevPage')) $('prevPage').addEventListener('click', () => { st.page--; renderRoute(); });
    if ($('nextPage')) $('nextPage').addEventListener('click', () => { st.page++; renderRoute(); });
    document.querySelectorAll('[data-view]').forEach(b =>
        b.addEventListener('click', () => { st.detailId = Number(b.dataset.view); renderRoute(); }));
    document.querySelectorAll('[data-edit]').forEach(b =>
        b.addEventListener('click', () => openForm(cfg, get(key, b.dataset.edit))));
    document.querySelectorAll('[data-del]').forEach(b =>
        b.addEventListener('click', () => deleteFlow(cfg, Number(b.dataset.del))));
    document.querySelectorAll('[data-cancel]').forEach(b =>
        b.addEventListener('click', () => cancelFlow(cfg, Number(b.dataset.cancel))));
}

/* ---------- shared calculations (single source of truth) ---------- */
function challanTotal(c) {
    return (Number(c.tuition) || 0) + (Number(c.exam) || 0) + (Number(c.transport) || 0) - (Number(c.discount) || 0);
}
function gradeOf(pct) {
    return pct >= 80 ? 'A+' : pct >= 70 ? 'A' : pct >= 60 ? 'B' : pct >= 50 ? 'C' : pct >= 40 ? 'D' : 'F';
}
function attendancePercent(moduleKey) {
    const rows = list(moduleKey).filter(r => r.status !== 'Cancelled');
    if (!rows.length) return 0;
    const present = rows.filter(r => r.status === 'Present' || r.status === 'Late').length;
    return Math.round(present / rows.length * 1000) / 10;
}
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}