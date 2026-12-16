/* Simple data layer using localStorage.
   All modules share the same structure:
   { id: number, ...module specific fields... }
   Functions: list(module), get(module,id), create(module,obj), update(module,obj), remove(module,id)
*/

const DB = {
    students: [],
    parents: [],
    admissions: [],
    classes: [],
    subjects: [],
    teachers: [],
    timetables: [],
    studentAttendance: [],
    staffAttendance: [],
    homework: [],
    exams: [],
    marks: [],
    feeStructures: [],
    feeChallans: [],
    feePayments: [],
    scholarships: [],
    libraryBooks: [],
    transportRoutes: [],
    hostels: [],
    certificates: [],
    events: [],
    expenses: [],
    payroll: [],
    users: [],
    branches: [],
    settings: [],
    notifications: [],
    auditLog: [],
    contactMessages: [],
    tenants: [],
    plans: [],
    subscriptions: [],
    subscriptionPayments: []
};

const STORAGE_KEY = 'schoolms-data';

function loadData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(DB, parsed);
    } else {
        seedSampleData();
        saveData();
    }
}
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
}
function seedSampleData() {
    DB.students = [
        {id:1, name:'Ali Khan', classId:1, roll:12, gender:'Male'},
        {id:2, name:'Sara Ahmed', classId:1, roll:15, gender:'Female'}
    ];
    DB.parents = [
        {id:1, studentId:1, name:'Mr. Khan', relation:'Father', phone:'03001234567'},
        {id:2, studentId:2, name:'Mrs. Ahmed', relation:'Mother', phone:'03007654321'}
    ];
    DB.classes = [
        {id:1, name:'Class 1', section:'A'},
        {id:2, name:'Class 2', section:'B'}
    ];
    DB.teachers = [
        {id:1, name:'Mr. Hasan', subjectId:1},
        {id:2, name:'Ms. Fatima', subjectId:2}
    ];
    DB.subjects = [
        {id:1, name:'Mathematics'},
        {id:2, name:'English'}
    ];
    DB.feeStructures = [
        {id:1, classId:1, amount:25000},
        {id:2, classId:2, amount:26000}
    ];
    // ... add more sample objects as needed ...
}

/* CRUD helpers */
function list(module) {
    return DB[module] || [];
}
function get(module, id) {
    const arr = DB[module] || [];
    return arr.find(r => r.id === Number(id));
}
function create(module, obj) {
    const arr = DB[module] || [];
    const id = arr.length ? Math.max(...arr.map(r=>r.id))+1 : 1;
    obj.id = id;
    arr.push(obj);
    saveData();
    return obj;
}
function update(module, obj) {
    const arr = DB[module] || [];
    const idx = arr.findIndex(r=>r.id===Number(obj.id));
    if (idx>-1) {
        arr[idx] = obj;
        saveData();
        return obj;
    }
    return null;
}
function remove(module, id) {
    const arr = DB[module] || [];
    const idx = arr.findIndex(r=>r.id===Number(id));
    if (idx>-1) {
        arr.splice(idx,1);
        saveData();
        return true;
    }
    return false;
}

/* Export / Import */
function exportData() {
    const blob = new Blob([JSON.stringify(DB, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'schoolms-data.json';
    a.click();
    URL.revokeObjectURL(url);
}
function importData(file) {
    const reader = new FileReader();
    reader.onload = e => {
        try {
            const imported = JSON.parse(e.target.result);
            Object.assign(DB, imported);
            saveData();
            alert('Data imported successfully. Reload to see changes.');
        } catch (err) {
            alert('Invalid JSON file.');
        }
    };
    reader.readAsText(file);
}

/* init */
loadData();

export { list, get, create, update, remove, exportData, importData };