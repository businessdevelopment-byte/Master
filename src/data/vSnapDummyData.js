const today = new Date();
const d = (offset = 0) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + offset);
  return dt.toISOString().slice(0, 10);
};

export const STATS = {
  total: 48,
  completed: 32,
  pending: 12,
  overdue: 4,
  leave: 0,
  completionRate: 67,
};

export const DELEGATION_STATS = {
  PENDING: 5,
  PLANNED: 8,
  VERIFY_PENDING: 3,
  DONE: 15,
};

export const MONTHLY_DATA = [
  { month: "Jan", completed: 28, pending: 8 },
  { month: "Feb", completed: 35, pending: 5 },
  { month: "Mar", completed: 30, pending: 10 },
  { month: "Apr", completed: 42, pending: 6 },
  { month: "May", completed: 38, pending: 9 },
  { month: "Jun", completed: 32, pending: 12 },
];

export const STAFF = [
  { id: 1, username: "Rahul Sharma",  department: "Operations", role: "user" },
  { id: 2, username: "Priya Mehta",   department: "Marketing",  role: "user" },
  { id: 3, username: "Amit Patel",    department: "Finance",    role: "user" },
  { id: 4, username: "Sneha Joshi",   department: "HR",         role: "user" },
  { id: 5, username: "Vikram Singh",  department: "Operations", role: "user" },
  { id: 6, username: "Kavita Rao",    department: "Marketing",  role: "user" },
];

export const DEPARTMENTS = [
  { id: 1, name: "Operations" },
  { id: 2, name: "Marketing" },
  { id: 3, name: "Finance" },
  { id: 4, name: "HR" },
];

export const CHECKLIST_TASKS = [
  { id: 1,  taskCode: "CL-001", description: "Daily Equipment Check",         assignedUser: { id: 1, username: "Rahul Sharma" },  taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "DAILY" },
  { id: 2,  taskCode: "CL-002", description: "Client Report Submission",      assignedUser: { id: 2, username: "Priya Mehta" },   taskStartDate: d(0),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 3,  taskCode: "CL-003", description: "Invoice Processing Batch",      assignedUser: { id: 3, username: "Amit Patel" },    taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "DAILY" },
  { id: 4,  taskCode: "CL-004", description: "Attendance Reconciliation",     assignedUser: { id: 4, username: "Sneha Joshi" },   taskStartDate: d(0),  actualDate: null,  adminDone: true,  leaveStatus: false, frequency: "DAILY" },
  { id: 5,  taskCode: "CL-005", description: "Social Media Posting",          assignedUser: { id: 6, username: "Kavita Rao" },    taskStartDate: d(0),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "DAILY" },
  { id: 6,  taskCode: "CL-006", description: "Warehouse Inventory Check",     assignedUser: { id: 5, username: "Vikram Singh" },  taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 7,  taskCode: "CL-007", description: "Customer Feedback Review",      assignedUser: { id: 2, username: "Priya Mehta" },   taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 8,  taskCode: "CL-008", description: "Safety Compliance Audit",       assignedUser: { id: 1, username: "Rahul Sharma" },  taskStartDate: d(0),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "MONTHLY" },
  { id: 9,  taskCode: "CL-009", description: "Monthly Expense Summary",       assignedUser: { id: 3, username: "Amit Patel" },    taskStartDate: d(0),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "MONTHLY" },
  { id: 10, taskCode: "CL-010", description: "Team Standup Notes",            assignedUser: { id: 4, username: "Sneha Joshi" },   taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "DAILY" },
  { id: 11, taskCode: "CL-011", description: "Email Campaign Dispatch",       assignedUser: { id: 6, username: "Kavita Rao" },    taskStartDate: d(-2), actualDate: null,  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 12, taskCode: "CL-012", description: "Vendor Payment Follow-up",      assignedUser: { id: 3, username: "Amit Patel" },    taskStartDate: d(-3), actualDate: null,  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 13, taskCode: "CL-013", description: "Q2 Audit Documentation",        assignedUser: { id: 1, username: "Rahul Sharma" },  taskStartDate: d(-5), actualDate: null,  adminDone: false, leaveStatus: false, frequency: "QUARTERLY" },
  { id: 14, taskCode: "CL-014", description: "Contractor Renewal Notice",     assignedUser: { id: 5, username: "Vikram Singh" },  taskStartDate: d(-1), actualDate: null,  adminDone: false, leaveStatus: false, frequency: "ONE_TIME" },
  { id: 15, taskCode: "CL-015", description: "Training Schedule Update",      assignedUser: { id: 2, username: "Priya Mehta" },   taskStartDate: d(2),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "MONTHLY" },
  { id: 16, taskCode: "CL-016", description: "Data Backup Verification",      assignedUser: { id: 4, username: "Sneha Joshi" },   taskStartDate: d(1),  actualDate: null,  adminDone: false, leaveStatus: false, frequency: "WEEKLY" },
  { id: 17, taskCode: "CL-017", description: "Payroll Disbursement Check",    assignedUser: { id: 3, username: "Amit Patel" },    taskStartDate: d(0),  actualDate: d(0),  adminDone: false, leaveStatus: false, frequency: "MONTHLY" },
  { id: 18, taskCode: "CL-018", description: "Customer Onboarding Docs",      assignedUser: { id: 6, username: "Kavita Rao" },    taskStartDate: d(0),  actualDate: null,  adminDone: false, leaveStatus: true,  frequency: "ONE_TIME" },
];

export const RECENT_TASKS = CHECKLIST_TASKS.filter(t => t.taskStartDate === d(0));
export const OVERDUE_TASKS = CHECKLIST_TASKS.filter(t => t.taskStartDate < d(0) && !t.actualDate && !t.adminDone);

export const STAFF_STATS = [
  { userId: 1, username: "Rahul Sharma",  department: "Operations", total: 10, completed: 9,  pending: 1, progress: 90 },
  { userId: 2, username: "Priya Mehta",   department: "Marketing",  total: 8,  completed: 7,  pending: 1, progress: 88 },
  { userId: 3, username: "Amit Patel",    department: "Finance",    total: 9,  completed: 6,  pending: 3, progress: 67 },
  { userId: 4, username: "Sneha Joshi",   department: "HR",         total: 7,  completed: 6,  pending: 1, progress: 86 },
  { userId: 5, username: "Vikram Singh",  department: "Operations", total: 8,  completed: 3,  pending: 5, progress: 38 },
  { userId: 6, username: "Kavita Rao",    department: "Marketing",  total: 6,  completed: 1,  pending: 5, progress: 17 },
];

export const DELEGATIONS = [
  { id: 1,  taskCode: "DL-001", description: "Coordinate with vendor for bulk order",    assignedUser: { id: 5, username: "Vikram Singh" }, givenBy: "Admin", status: "PENDING",        taskStartDate: d(-1), frequency: "ONE_TIME" },
  { id: 2,  taskCode: "DL-002", description: "Prepare Q2 financial report",              assignedUser: { id: 3, username: "Amit Patel" },   givenBy: "Admin", status: "PLANNED",        taskStartDate: d(2),  frequency: "ONE_TIME" },
  { id: 3,  taskCode: "DL-003", description: "Recruit 3 new marketing executives",       assignedUser: { id: 4, username: "Sneha Joshi" },  givenBy: "Admin", status: "VERIFY_PENDING", taskStartDate: d(-2), frequency: "ONE_TIME" },
  { id: 4,  taskCode: "DL-004", description: "Client presentation deck review",          assignedUser: { id: 2, username: "Priya Mehta" },  givenBy: "Admin", status: "DONE",           taskStartDate: d(-5), frequency: "ONE_TIME" },
  { id: 5,  taskCode: "DL-005", description: "Update employee handbook 2025",            assignedUser: { id: 4, username: "Sneha Joshi" },  givenBy: "Admin", status: "PENDING",        taskStartDate: d(0),  frequency: "ONE_TIME" },
  { id: 6,  taskCode: "DL-006", description: "Setup new ERP module training",            assignedUser: { id: 1, username: "Rahul Sharma" }, givenBy: "Admin", status: "PLANNED",        taskStartDate: d(3),  frequency: "ONE_TIME" },
  { id: 7,  taskCode: "DL-007", description: "Annual compliance document submission",    assignedUser: { id: 3, username: "Amit Patel" },   givenBy: "Admin", status: "DONE",           taskStartDate: d(-7), frequency: "ONE_TIME" },
  { id: 8,  taskCode: "DL-008", description: "Social media audit & strategy refresh",   assignedUser: { id: 6, username: "Kavita Rao" },   givenBy: "Admin", status: "DONE",           taskStartDate: d(-4), frequency: "ONE_TIME" },
  { id: 9,  taskCode: "DL-009", description: "Logistics partner contract review",        assignedUser: { id: 5, username: "Vikram Singh" }, givenBy: "Admin", status: "PENDING",        taskStartDate: d(-3), frequency: "CRITICAL" },
  { id: 10, taskCode: "DL-010", description: "Monthly team feedback compilation",        assignedUser: { id: 2, username: "Priya Mehta" },  givenBy: "Admin", status: "VERIFY_PENDING", taskStartDate: d(-1), frequency: "MONTHLY" },
  { id: 11, taskCode: "DL-011", description: "Office renovation project oversight",      assignedUser: { id: 1, username: "Rahul Sharma" }, givenBy: "Admin", status: "PLANNED",        taskStartDate: d(5),  frequency: "ONE_TIME" },
  { id: 12, taskCode: "DL-012", description: "Customer satisfaction survey rollout",     assignedUser: { id: 6, username: "Kavita Rao" },   givenBy: "Admin", status: "PENDING",        taskStartDate: d(0),  frequency: "MONTHLY" },
];

export const QUICK_TASKS = [
  { id: 1,  taskCode: "QT-001", taskName: "Call back client Sharma Industries",  assignedUser: { id: 1, username: "Rahul Sharma" }, status: "PENDING",        taskStartDate: d(0),  frequency: "ONE_TIME",  description: "Urgent callback for order clarification" },
  { id: 2,  taskCode: "QT-002", taskName: "Fix production server alert",          assignedUser: { id: 5, username: "Vikram Singh" }, status: "DONE",           taskStartDate: d(-1), frequency: "URGENT",    description: "Server CPU at 95%%" },
  { id: 3,  taskCode: "QT-003", taskName: "Send invoice to GlobalTech",           assignedUser: { id: 3, username: "Amit Patel" },   status: "VERIFY_PENDING", taskStartDate: d(0),  frequency: "ONE_TIME",  description: "Invoice #INV-2025-0047" },
  { id: 4,  taskCode: "QT-004", taskName: "Review HR policy document",            assignedUser: { id: 4, username: "Sneha Joshi" },  status: "PLANNED",        taskStartDate: d(1),  frequency: "ONE_TIME",  description: "Updated leave policy draft" },
  { id: 5,  taskCode: "QT-005", taskName: "Post product launch content",          assignedUser: { id: 6, username: "Kavita Rao" },   status: "PENDING",        taskStartDate: d(0),  frequency: "ONE_TIME",  description: "LinkedIn + Instagram posts" },
  { id: 6,  taskCode: "QT-006", taskName: "Update website contact page",          assignedUser: { id: 2, username: "Priya Mehta" },  status: "DONE",           taskStartDate: d(-2), frequency: "ONE_TIME",  description: "New phone numbers and address" },
  { id: 7,  taskCode: "QT-007", taskName: "Arrange office supplies restock",      assignedUser: { id: 1, username: "Rahul Sharma" }, status: "PENDING",        taskStartDate: d(0),  frequency: "CRITICAL",  description: "Printer paper, toner, pens" },
  { id: 8,  taskCode: "QT-008", taskName: "Schedule quarterly board meeting",     assignedUser: { id: 4, username: "Sneha Joshi" },  status: "PLANNED",        taskStartDate: d(3),  frequency: "QUARTERLY", description: "Q3 board review" },
];

export const SETTINGS_USERS = [
  { id: 1, username: "Admin User",    email: "admin@botivate.in",   role: "admin",      department: "Management", status: "active" },
  { id: 2, username: "Rahul Sharma",  email: "rahul@botivate.in",   role: "user",       department: "Operations", status: "active" },
  { id: 3, username: "Priya Mehta",   email: "priya@botivate.in",   role: "user",       department: "Marketing",  status: "active" },
  { id: 4, username: "Amit Patel",    email: "amit@botivate.in",    role: "user",       department: "Finance",    status: "active" },
  { id: 5, username: "Sneha Joshi",   email: "sneha@botivate.in",   role: "hod",        department: "HR",         status: "active" },
  { id: 6, username: "Vikram Singh",  email: "vikram@botivate.in",  role: "user",       department: "Operations", status: "active" },
  { id: 7, username: "Kavita Rao",    email: "kavita@botivate.in",  role: "user",       department: "Marketing",  status: "active" },
];

export const CALENDAR_SUMMARY = (() => {
  const map = {};
  CHECKLIST_TASKS.forEach(t => {
    const k = t.taskStartDate;
    map[k] = (map[k] || 0) + 1;
  });
  return map;
})();
