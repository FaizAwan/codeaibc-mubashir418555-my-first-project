/* Data layer: all modules stored in localStorage under one key.
   Screens only use list/get/create/update/remove, so this file can later
   be swapped for real API calls without changing any screen. */

const DB = {
    students: [], parents: [], admissions: [], classes: [], subjects: [], teachers: [],
    timetables: [], studentAttendance: [], staffAttendance: [], homework: [], exams: [],
    marks: [], feeStructures: [], feeChallans: [], feePayments: [], scholarships: [],
    libraryBooks: [], transportRoutes: [], hostels: [], certificates: [], events: [],
    expenses: [], payroll: [], users: [], branches: [], settings: [], notifications: [],
    auditLog: [], contactMessages: [], tenants: [], plans: [], subscriptions: [], subscriptionPayments: []
};

const STORAGE_KEY = 'schoolms-data';
/* Records in these modules are never deleted, only cancelled/reversed. */
const MONEY_MODULES = ['feeChallans', 'feePayments', 'expenses', 'payroll', 'auditLog', 'subscriptions', 'subscriptionPayments'];

function loadData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            Object.assign(DB, JSON.parse(raw));
        } else {
            seedSampleData();
            saveData();
        }
    } catch (e) {
        seedSampleData();
        saveData();
    }
}
function saveData() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
        updateSaveStatus(true);
    } catch (e) {
        updateSaveStatus(false);
        toast('Could not save data: storage is full or blocked.', 'error');
    }
}
/* Small header chip so the user always sees that data was saved. */
function updateSaveStatus(ok) {
    const el = document.getElementById('saveStatus');
    if (!el) return; /* header not built yet during first load */
    const time = new Date().toLocaleTimeString();
    el.textContent = ok ? 'Saved ' + time : 'Save failed';
    el.classList.toggle('error', !ok);
}

function seedSampleData() {
    DB.classes = [
        { id: 1, name: 'Class 6', section: 'A', room: 'R-12' },
        { id: 2, name: 'Class 7', section: 'B', room: 'R-14' },
        { id: 3, name: 'Class 8', section: 'A', room: 'R-16' }
    ];
    DB.subjects = [
        { id: 1, name: 'Mathematics', code: 'MTH-101' },
        { id: 2, name: 'English', code: 'ENG-101' },
        { id: 3, name: 'Science', code: 'SCI-101' }
    ];
    DB.students = [
        { id: 1, name: 'Ali Khan', classId: 1, roll: 12, gender: 'Male', phone: '0300-1234567', address: 'House 12, Model Town, Lahore', status: 'Active', admissionDate: '2025-04-10' },
        { id: 2, name: 'Sara Ahmed', classId: 1, roll: 15, gender: 'Female', phone: '0301-7654321', address: 'Flat 4B, Gulberg, Lahore', status: 'Active', admissionDate: '2025-04-11' },
        { id: 3, name: 'Bilal Raza', classId: 2, roll: 3, gender: 'Male', phone: '0321-2223334', address: 'Street 9, Johar Town, Lahore', status: 'Active', admissionDate: '2025-04-15' },
        { id: 4, name: 'Hina Tariq', classId: 3, roll: 7, gender: 'Female', phone: '0333-4445556', address: 'Block C, DHA, Lahore', status: 'Active', admissionDate: '2025-04-18' }
    ];
    DB.parents = [
        { id: 1, studentId: 1, name: 'Mr. Khan', relation: 'Father', phone: '0300-1234567', email: 'khan.family@example.com' },
        { id: 2, studentId: 2, name: 'Mrs. Ahmed', relation: 'Mother', phone: '0301-7654321', email: 'ahmed.family@example.com' },
        { id: 3, studentId: 3, name: 'Mr. Raza', relation: 'Father', phone: '0321-2223334', email: 'raza@example.com' },
        { id: 4, studentId: 4, name: 'Mrs. Tariq', relation: 'Mother', phone: '0333-4445556', email: 'tariq@example.com' }
    ];
    DB.admissions = [
        { id: 1, applicantName: 'Usman Ghani', classId: 1, appliedDate: '2026-01-05', status: 'Pending', notes: 'Entrance test scheduled' },
        { id: 2, applicantName: 'Maryam Noor', classId: 2, appliedDate: '2026-01-08', status: 'Approved', notes: 'Fee voucher issued' }
    ];
    DB.teachers = [
        { id: 1, name: 'Mr. Hasan Riaz', subjectId: 1, phone: '0345-1112223', email: 'hasan@schoolms.demo', status: 'Active' },
        { id: 2, name: 'Ms. Fatima Sheikh', subjectId: 2, phone: '0345-4445556', email: 'fatima@schoolms.demo', status: 'Active' },
        { id: 3, name: 'Mr. Adeel Malik', subjectId: 3, phone: '0345-7778889', email: 'adeel@schoolms.demo', status: 'Active' }
    ];
    DB.timetables = [
        { id: 1, classId: 1, day: 'Monday', period: 1, subjectId: 1, teacherId: 1 },
        { id: 2, classId: 1, day: 'Monday', period: 2, subjectId: 2, teacherId: 2 },
        { id: 3, classId: 2, day: 'Tuesday', period: 1, subjectId: 3, teacherId: 3 }
    ];
    DB.studentAttendance = [
        { id: 1, studentId: 1, date: '2026-02-02', status: 'Present' },
        { id: 2, studentId: 2, date: '2026-02-02', status: 'Present' },
        { id: 3, studentId: 3, date: '2026-02-02', status: 'Absent' },
        { id: 4, studentId: 4, date: '2026-02-02', status: 'Present' },
        { id: 5, studentId: 1, date: '2026-02-03', status: 'Present' },
        { id: 6, studentId: 2, date: '2026-02-03', status: 'Late' },
        { id: 7, studentId: 3, date: '2026-02-03', status: 'Present' },
        { id: 8, studentId: 4, date: '2026-02-03', status: 'Present' }
    ];
    DB.staffAttendance = [
        { id: 1, teacherId: 1, date: '2026-02-02', status: 'Present' },
        { id: 2, teacherId: 2, date: '2026-02-02', status: 'Present' },
        { id: 3, teacherId: 3, date: '2026-02-02', status: 'Leave' }
    ];
    DB.homework = [
        { id: 1, classId: 1, subjectId: 1, teacherId: 1, dueDate: '2026-02-10', title: 'Exercise 4.2, questions 1–10', status: 'Open' },
        { id: 2, classId: 2, subjectId: 3, teacherId: 3, dueDate: '2026-02-09', title: 'Chapter 3 summary', status: 'Open' }
    ];
    DB.exams = [
        { id: 1, title: 'First Term 2026', classId: 1, startDate: '2026-03-02', endDate: '2026-03-09', status: 'Scheduled' },
        { id: 2, title: 'Mid Term 2026', classId: 2, startDate: '2026-03-10', endDate: '2026-03-15', status: 'Scheduled' }
    ];
    DB.marks = [
        { id: 1, examId: 1, studentId: 1, subjectId: 1, marksObtained: 78, totalMarks: 100 },
        { id: 2, examId: 1, studentId: 1, subjectId: 2, marksObtained: 66, totalMarks: 100 },
        { id: 3, examId: 1, studentId: 2, subjectId: 1, marksObtained: 91, totalMarks: 100 },
        { id: 4, examId: 1, studentId: 2, subjectId: 2, marksObtained: 84, totalMarks: 100 }
    ];
    DB.feeStructures = [
        { id: 1, classId: 1, tuition: 25000, exam: 2000, transport: 5000, effectiveFrom: '2026-01-01' },
        { id: 2, classId: 2, tuition: 26000, exam: 2000, transport: 5000, effectiveFrom: '2026-01-01' },
        { id: 3, classId: 3, tuition: 28000, exam: 2500, transport: 5500, effectiveFrom: '2026-01-01' }
    ];
    DB.feeChallans = [
        { id: 1, studentId: 1, month: '2026-02', tuition: 25000, exam: 2000, transport: 5000, discount: 0, status: 'Paid', issueDate: '2026-02-01', dueDate: '2026-02-10' },
        { id: 2, studentId: 2, month: '2026-02', tuition: 25000, exam: 2000, transport: 5000, discount: 2500, status: 'Paid', issueDate: '2026-02-01', dueDate: '2026-02-10' },
        { id: 3, studentId: 3, month: '2026-02', tuition: 26000, exam: 2000, transport: 5000, discount: 0, status: 'Pending', issueDate: '2026-02-01', dueDate: '2026-02-10' },
        { id: 4, studentId: 4, month: '2026-02', tuition: 28000, exam: 2500, transport: 5500, discount: 0, status: 'Pending', issueDate: '2026-02-01', dueDate: '2026-02-10' }
    ];
    DB.feePayments = [
        { id: 1, challanId: 1, studentId: 1, amount: 32000, method: 'Bank', date: '2026-02-05', receiptNo: 'R-1001', status: 'Completed' },
        { id: 2, challanId: 2, studentId: 2, amount: 29500, method: 'Cash', date: '2026-02-06', receiptNo: 'R-1002', status: 'Completed' }
    ];
    DB.scholarships = [
        { id: 1, studentId: 2, title: 'Merit scholarship', percent: 10, reason: 'Top score in entry test', status: 'Active' }
    ];
    DB.libraryBooks = [
        { id: 1, title: 'Concise Physics', author: 'S. L. Arora', isbn: '978-81-219', copies: 5, available: 3 },
        { id: 2, title: 'Oxford English Grammar', author: 'Sidney Greenbaum', isbn: '978-0-194', copies: 4, available: 4 }
    ];
    DB.transportRoutes = [
        { id: 1, name: 'Route A – Model Town', vehicle: 'LEB-2233', fare: 5000, stops: 'Model Town, Kalma Chowk, School' },
        { id: 2, name: 'Route B – Johar Town', vehicle: 'LEB-4455', fare: 5000, stops: 'Johar Town, Emporium, School' }
    ];
    DB.hostels = [
        { id: 1, name: 'Boys Hostel Block 1', capacity: 40, occupied: 28, warden: 'Mr. Naveed', fee: 15000 },
        { id: 2, name: 'Girls Hostel Block 1', capacity: 40, occupied: 31, warden: 'Mrs. Salma', fee: 15000 }
    ];
    DB.certificates = [
        { id: 1, studentId: 1, type: 'Bonafide', issueDate: '2026-01-20', issuedBy: 'Admin Office' },
        { id: 2, studentId: 3, type: 'Character', issueDate: '2026-01-22', issuedBy: 'Principal' }
    ];
    DB.events = [
        { id: 1, title: 'Annual Sports Day', date: '2026-03-20', audience: 'All', description: 'Track events and prize distribution' },
        { id: 2, title: 'Parent–Teacher Meeting', date: '2026-02-28', audience: 'Parents', description: 'First term result discussion' }
    ];
    DB.expenses = [
        { id: 1, title: 'Electricity bill', category: 'Utilities', amount: 85000, date: '2026-02-03', status: 'Recorded' },
        { id: 2, title: 'Lab equipment', category: 'Academics', amount: 120000, date: '2026-02-05', status: 'Recorded' }
    ];
    DB.payroll = [
        { id: 1, teacherId: 1, month: '2026-01', basic: 80000, allowance: 10000, deduction: 5000, date: '2026-02-01', status: 'Paid' },
        { id: 2, teacherId: 2, month: '2026-01', basic: 75000, allowance: 9000, deduction: 4000, date: '2026-02-01', status: 'Paid' }
    ];
    DB.users = [
        { id: 1, name: 'Admin User', email: 'admin@schoolms.demo', role: 'admin', status: 'Active' },
        { id: 2, name: 'Hasan Riaz', email: 'hasan@schoolms.demo', role: 'teacher', status: 'Active' },
        { id: 3, name: 'Ali Khan', email: 'ali@schoolms.demo', role: 'student', status: 'Active' },
        { id: 4, name: 'Mr. Khan', email: 'khan.family@example.com', role: 'parent', status: 'Active' }
    ];
    DB.branches = [
        { id: 1, name: 'Main Campus', city: 'Lahore', phone: '042-111222', status: 'Active' },
        { id: 2, name: 'North Campus', city: 'Islamabad', phone: '051-333444', status: 'Active' }
    ];
    DB.settings = [
        { id: 1, key: 'schoolName', value: 'City Grammar School' },
        { id: 2, key: 'currency', value: 'PKR' }
    ];
    DB.notifications = [
        { id: 1, title: 'Fee due reminder', message: 'February challans are due on 10 Feb.', date: '2026-02-01', audience: 'Parents' }
    ];
    DB.auditLog = [
        { id: 1, action: 'Seed', module: 'system', detail: 'Sample data created', date: '2026-02-01', user: 'system', status: 'Active' }
    ];
    DB.contactMessages = [
        { id: 1, name: 'Ayesha Siddiqui', email: 'ayesha@example.com', subject: 'Admission query', message: 'Is Class 6 admission open for March?', date: '2026-02-04', status: 'New' }
    ];
    DB.tenants = [
        { id: 1, name: 'City Grammar School', plan: 'Growth', status: 'Active', joined: '2025-09-01' },
        { id: 2, name: 'Bright Future Academy', plan: 'Starter', status: 'Active', joined: '2025-11-15' }
    ];
    DB.plans = [
        { id: 1, name: 'Starter', price: 6000, features: 'Up to 200 students, core modules', status: 'Active' },
        { id: 2, name: 'Growth', price: 6000, features: 'Up to 800 students, all modules', status: 'Active' }
    ];
    DB.subscriptions = [
        { id: 1, tenantId: 1, planId: 2, startDate: '2026-01-01', endDate: '2026-12-31', status: 'Active' },
        { id: 2, tenantId: 2, planId: 1, startDate: '2026-01-01', endDate: '2026-12-31', status: 'Active' }
    ];
    DB.subscriptionPayments = [
        { id: 1, subscriptionId: 1, tenantId: 1, amount: 6000, month: '2026-02', date: '2026-02-01', method: 'Bank transfer', status: 'Completed' }
    ];
}

/* CRUD helpers — the only functions screens call. */
function list(module) { return DB[module] || []; }
function get(module, id) {
    return (DB[module] || []).find(r => r.id === Number(id));
}
function create(module, obj) {
    const arr = DB[module] || (DB[module] = []);
    obj.id = arr.length ? Math.max(...arr.map(r => r.id)) + 1 : 1;
    arr.push(obj);
    saveData();
    logAudit('Create', module, '#' + obj.id);
    return obj;
}
function update(module, obj) {
    const arr = DB[module] || [];
    const idx = arr.findIndex(r => r.id === Number(obj.id));
    if (idx > -1) { arr[idx] = obj; saveData(); logAudit('Update', module, '#' + obj.id); return obj; }
    return null;
}
function remove(module, id) {
    if (MONEY_MODULES.includes(module)) return false; /* never erase financial records */
    const arr = DB[module] || [];
    const idx = arr.findIndex(r => r.id === Number(id));
    if (idx > -1) { arr.splice(idx, 1); saveData(); logAudit('Delete', module, '#' + id); return true; }
    return false;
}
/* Cancel/Reverse for financial modules: record stays, status changes, reason kept. */
function cancelRecord(module, id, reason) {
    const rec = get(module, id);
    if (!rec) return null;
    rec.status = 'Cancelled';
    rec.cancelReason = reason;
    rec.cancelledDate = new Date().toISOString().slice(0, 10);
    saveData();
    logAudit('Cancel', module, '#' + id + ' – ' + reason);
    return rec;
}
function logAudit(action, module, detail) {
    const arr = DB.auditLog || (DB.auditLog = []);
    arr.push({ id: arr.length ? Math.max(...arr.map(r => r.id)) + 1 : 1,
        action, module, detail, date: new Date().toISOString().slice(0, 10), user: 'admin (demo)', status: 'Active' });
    saveData();
}

/* Export / Import */
function exportData() {
    const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'schoolms-data.json';
    a.click();
    URL.revokeObjectURL(url);
}
function importData(file, done) {
    const reader = new FileReader();
    reader.onload = e => {
        try {
            const imported = JSON.parse(e.target.result);
            Object.assign(DB, imported);
            saveData();
            done(true);
        } catch (err) { done(false); }
    };
    reader.readAsText(file);
}

loadData();