/* Module registry: every module is described by config.
   The generic CRUD engine in ui.js builds the whole screen from this. */

const MODULES = [
    { key: 'students', label: 'Students', group: 'People', fields: [
        { name: 'name', label: 'Full name', type: 'text', required: true },
        { name: 'classId', label: 'Class', type: 'ref', ref: 'classes', required: true },
        { name: 'roll', label: 'Roll no', type: 'number', required: true },
        { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female'] },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'address', label: 'Address', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
        { name: 'admissionDate', label: 'Admission date', type: 'date' }
    ]},
    { key: 'parents', label: 'Parents', group: 'People', fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'relation', label: 'Relation', type: 'select', options: ['Father', 'Mother', 'Guardian'], required: true },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' }
    ]},
    { key: 'admissions', label: 'Admissions', group: 'People', fields: [
        { name: 'applicantName', label: 'Applicant', type: 'text', required: true },
        { name: 'classId', label: 'Class applied', type: 'ref', ref: 'classes', required: true },
        { name: 'appliedDate', label: 'Applied date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'] },
        { name: 'notes', label: 'Notes', type: 'text' }
    ]},
    { key: 'teachers', label: 'Teachers', group: 'People', fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'subjectId', label: 'Subject', type: 'ref', ref: 'subjects', required: true },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] }
    ]},
    { key: 'users', label: 'Users and roles', group: 'People', fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'role', label: 'Role', type: 'select', options: ['admin', 'teacher', 'student', 'parent'], required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] }
    ]},
    { key: 'classes', label: 'Classes and sections', group: 'Academics', fields: [
        { name: 'name', label: 'Class name', type: 'text', required: true },
        { name: 'section', label: 'Section', type: 'text', required: true },
        { name: 'room', label: 'Room', type: 'text' }
    ]},
    { key: 'subjects', label: 'Subjects', group: 'Academics', fields: [
        { name: 'name', label: 'Subject', type: 'text', required: true },
        { name: 'code', label: 'Code', type: 'text' }
    ]},
    { key: 'timetables', label: 'Timetable', group: 'Academics', fields: [
        { name: 'classId', label: 'Class', type: 'ref', ref: 'classes', required: true },
        { name: 'day', label: 'Day', type: 'select', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], required: true },
        { name: 'period', label: 'Period', type: 'number', required: true },
        { name: 'subjectId', label: 'Subject', type: 'ref', ref: 'subjects', required: true },
        { name: 'teacherId', label: 'Teacher', type: 'ref', ref: 'teachers', required: true }
    ]},
    { key: 'homework', label: 'Homework', group: 'Academics', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'classId', label: 'Class', type: 'ref', ref: 'classes', required: true },
        { name: 'subjectId', label: 'Subject', type: 'ref', ref: 'subjects', required: true },
        { name: 'teacherId', label: 'Teacher', type: 'ref', ref: 'teachers' },
        { name: 'dueDate', label: 'Due date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Open', 'Closed'] }
    ]},
    { key: 'exams', label: 'Exams', group: 'Academics', fields: [
        { name: 'title', label: 'Exam title', type: 'text', required: true },
        { name: 'classId', label: 'Class', type: 'ref', ref: 'classes', required: true },
        { name: 'startDate', label: 'Start date', type: 'date' },
        { name: 'endDate', label: 'End date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'Ongoing', 'Completed'] }
    ]},
    { key: 'marks', label: 'Marks and results', group: 'Academics', fields: [
        { name: 'examId', label: 'Exam', type: 'ref', ref: 'exams', required: true },
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'subjectId', label: 'Subject', type: 'ref', ref: 'subjects', required: true },
        { name: 'marksObtained', label: 'Marks obtained', type: 'number', required: true, min: 0 },
        { name: 'totalMarks', label: 'Total marks', type: 'number', required: true, min: 1 }
    ]},
    { key: 'studentAttendance', label: 'Student attendance', group: 'Attendance', fields: [
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Late', 'Leave'], required: true }
    ]},
    { key: 'staffAttendance', label: 'Staff attendance', group: 'Attendance', fields: [
        { name: 'teacherId', label: 'Teacher', type: 'ref', ref: 'teachers', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Late', 'Leave'], required: true }
    ]},
    { key: 'feeStructures', label: 'Fee structures', group: 'Finance', fields: [
        { name: 'classId', label: 'Class', type: 'ref', ref: 'classes', required: true },
        { name: 'tuition', label: 'Tuition (PKR)', type: 'number', required: true, min: 0 },
        { name: 'exam', label: 'Exam fee (PKR)', type: 'number', min: 0 },
        { name: 'transport', label: 'Transport fee (PKR)', type: 'number', min: 0 },
        { name: 'effectiveFrom', label: 'Effective from', type: 'date' }
    ]},
    { key: 'feeChallans', label: 'Fee challans', group: 'Finance', money: true, fields: [
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'month', label: 'Month (YYYY-MM)', type: 'text', required: true },
        { name: 'tuition', label: 'Tuition (PKR)', type: 'number', required: true, min: 0 },
        { name: 'exam', label: 'Exam fee (PKR)', type: 'number', min: 0 },
        { name: 'transport', label: 'Transport fee (PKR)', type: 'number', min: 0 },
        { name: 'discount', label: 'Discount (PKR)', type: 'number', min: 0 },
        { name: 'dueDate', label: 'Due date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Paid', 'Cancelled'] }
    ]},
    { key: 'feePayments', label: 'Fee payments', group: 'Finance', money: true, fields: [
        { name: 'challanId', label: 'Challan', type: 'ref', ref: 'feeChallans', required: true },
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'amount', label: 'Amount (PKR)', type: 'number', required: true, min: 1 },
        { name: 'method', label: 'Method', type: 'select', options: ['Cash', 'Bank', 'Online'], required: true },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'receiptNo', label: 'Receipt no', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Completed', 'Cancelled'] }
    ]},
    { key: 'scholarships', label: 'Scholarships', group: 'Finance', fields: [
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'percent', label: 'Discount %', type: 'number', required: true, min: 0 },
        { name: 'reason', label: 'Reason', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Ended'] }
    ]},
    { key: 'expenses', label: 'Expenses', group: 'Finance', money: true, fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'select', options: ['Utilities', 'Academics', 'Salaries', 'Maintenance', 'Other'], required: true },
        { name: 'amount', label: 'Amount (PKR)', type: 'number', required: true, min: 1 },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Recorded', 'Cancelled'] }
    ]},
    { key: 'payroll', label: 'Payroll', group: 'Finance', money: true, fields: [
        { name: 'teacherId', label: 'Teacher', type: 'ref', ref: 'teachers', required: true },
        { name: 'month', label: 'Month (YYYY-MM)', type: 'text', required: true },
        { name: 'basic', label: 'Basic salary (PKR)', type: 'number', required: true, min: 0 },
        { name: 'allowance', label: 'Allowance (PKR)', type: 'number', min: 0 },
        { name: 'deduction', label: 'Deduction (PKR)', type: 'number', min: 0 },
        { name: 'date', label: 'Pay date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Paid', 'Pending', 'Cancelled'] }
    ]},
    { key: 'libraryBooks', label: 'Library books', group: 'Operations', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'author', label: 'Author', type: 'text' },
        { name: 'isbn', label: 'ISBN', type: 'text' },
        { name: 'copies', label: 'Copies', type: 'number', required: true, min: 0 },
        { name: 'available', label: 'Available', type: 'number', min: 0 }
    ]},
    { key: 'transportRoutes', label: 'Transport routes', group: 'Operations', fields: [
        { name: 'name', label: 'Route name', type: 'text', required: true },
        { name: 'vehicle', label: 'Vehicle no', type: 'text' },
        { name: 'fare', label: 'Fare (PKR)', type: 'number', min: 0 },
        { name: 'stops', label: 'Stops', type: 'text' }
    ]},
    { key: 'hostels', label: 'Hostel', group: 'Operations', fields: [
        { name: 'name', label: 'Hostel name', type: 'text', required: true },
        { name: 'capacity', label: 'Capacity', type: 'number', required: true, min: 1 },
        { name: 'occupied', label: 'Occupied', type: 'number', min: 0 },
        { name: 'warden', label: 'Warden', type: 'text' },
        { name: 'fee', label: 'Fee (PKR)', type: 'number', min: 0 }
    ]},
    { key: 'certificates', label: 'Certificates', group: 'Operations', fields: [
        { name: 'studentId', label: 'Student', type: 'ref', ref: 'students', required: true },
        { name: 'type', label: 'Type', type: 'select', options: ['Bonafide', 'Character', 'Leaving', 'Transfer'], required: true },
        { name: 'issueDate', label: 'Issue date', type: 'date' },
        { name: 'issuedBy', label: 'Issued by', type: 'text' }
    ]},
    { key: 'events', label: 'Events and notices', group: 'Operations', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'audience', label: 'Audience', type: 'select', options: ['All', 'Students', 'Parents', 'Staff'] },
        { name: 'description', label: 'Description', type: 'text' }
    ]},
    { key: 'notifications', label: 'Notifications', group: 'Operations', fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'message', label: 'Message', type: 'text', required: true },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'audience', label: 'Audience', type: 'select', options: ['All', 'Students', 'Parents', 'Staff'] }
    ]},
    { key: 'contactMessages', label: 'Contact messages', group: 'Operations', fields: [
        { name: 'name', label: 'From', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        { name: 'message', label: 'Message', type: 'text', required: true },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['New', 'Read', 'Replied'] }
    ]},
    { key: 'branches', label: 'Branches', group: 'System', fields: [
        { name: 'name', label: 'Branch name', type: 'text', required: true },
        { name: 'city', label: 'City', type: 'text' },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] }
    ]},
    { key: 'settings', label: 'Settings', group: 'System', fields: [
        { name: 'key', label: 'Setting key', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'text', required: true }
    ]},
    { key: 'auditLog', label: 'Audit log', group: 'System', readonly: true, fields: [
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'user', label: 'User', type: 'text' },
        { name: 'action', label: 'Action', type: 'text' },
        { name: 'module', label: 'Module', type: 'text' },
        { name: 'detail', label: 'Detail', type: 'text' },
        { name: 'status', label: 'Status', type: 'text' }
    ]},
    { key: 'tenants', label: 'Tenants', group: 'SaaS', fields: [
        { name: 'name', label: 'Tenant (school)', type: 'text', required: true },
        { name: 'plan', label: 'Plan', type: 'select', options: ['Starter', 'Growth'], required: true },
        { name: 'joined', label: 'Joined', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Suspended'] }
    ]},
    { key: 'plans', label: 'Plans', group: 'SaaS', fields: [
        { name: 'name', label: 'Plan name', type: 'text', required: true },
        { name: 'price', label: 'Price (PKR/month)', type: 'number', required: true, min: 0 },
        { name: 'features', label: 'Features', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Retired'] }
    ]},
    { key: 'subscriptions', label: 'Subscriptions', group: 'SaaS', money: true, fields: [
        { name: 'tenantId', label: 'Tenant', type: 'ref', ref: 'tenants', required: true },
        { name: 'planId', label: 'Plan', type: 'ref', ref: 'plans', required: true },
        { name: 'startDate', label: 'Start date', type: 'date' },
        { name: 'endDate', label: 'End date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Expired', 'Cancelled'] }
    ]},
    { key: 'subscriptionPayments', label: 'Subscription payments', group: 'SaaS', money: true, fields: [
        { name: 'subscriptionId', label: 'Subscription', type: 'ref', ref: 'subscriptions', required: true },
        { name: 'tenantId', label: 'Tenant', type: 'ref', ref: 'tenants', required: true },
        { name: 'amount', label: 'Amount (PKR)', type: 'number', required: true, min: 1 },
        { name: 'month', label: 'Month (YYYY-MM)', type: 'text', required: true },
        { name: 'date', label: 'Payment date', type: 'date' },
        { name: 'method', label: 'Method', type: 'select', options: ['Bank transfer', 'Card', 'Cash'] },
        { name: 'status', label: 'Status', type: 'select', options: ['Completed', 'Cancelled'] }
    ]}
];

function moduleConfig(key) { return MODULES.find(m => m.key === key); }
function refLabel(moduleKey, id) {
    const rec = get(moduleKey, id);
    if (!rec) return '#' + id;
    return rec.name || rec.title || rec.key || ('#' + id);
}