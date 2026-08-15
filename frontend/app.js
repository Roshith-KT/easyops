const storageKey = "showroom-order-desk-v2";
const sessionKey = "showroom-order-desk-session";
const staffStorageKey = "easyops-staff-v1";
const reportStorageKey = "easyops-system-reports-v1";
const eventLogStorageKey = "easyops-event-log-v1";
const supplierStorageKey = "easyops-suppliers-v1";
const outsourceStorageKey = "easyops-outsourcing-v1";
const fieldVisitStorageKey = "easyops-field-visits-v1";
const fieldReminderSessionKey = "easyops-field-reminder-date";
const notificationStorageKey = "easyops-department-notifications-v1";
const browserNotificationStorageKey = "easyops-browser-notified-v1";
const messageStorageKey = "easyops-team-messages-v1";
const dailyJobStorageKey = "easyops-daily-jobs-v1";
const attendanceStorageKey = "easyops-attendance-v1";
const creditReceiptStorageKey = "easyops-credit-receipts-v1";
const manualCreditStorageKey = "easyops-manual-credits-v1";
const ledgerStorageKey = "easyops-ledgers-v1";
const officialDocumentStorageKey = "easyops-official-documents-v1";
const upcomingProjectStorageKey = "easyops-upcoming-projects-v1";
const complaintStorageKey = "easyops-complaints-v1";
const catalogueStorageKey = "easyops-product-catalogues-v1";
const priceStorageKey = "easyops-brand-prices-v1";
const catalogueFileDbName = "easyops-catalogue-files";
const catalogueFileStoreName = "files";
const procurementFileDbName = "easyops-procurement-files";
const procurementFileStoreName = "files";
const salesInvoiceFileDbName = "easyops-sales-invoice-files";
const salesInvoiceFileStoreName = "files";
const ledgerFileDbName = "easyops-ledger-files";
const ledgerFileStoreName = "files";
const officialDocumentFileDbName = "easyops-official-document-files";
const officialDocumentFileStoreName = "files";
const upcomingProjectFileDbName = "easyops-upcoming-project-files";
const upcomingProjectFileStoreName = "files";
const complaintFileDbName = "easyops-complaint-files";
const complaintFileStoreName = "files";
const cleanupMarkerKey = "easyops-cleaned-test-data-20260808";

clearTestDataOnceForDelivery();

function clearTestDataOnceForDelivery() {
  if (localStorage.getItem(cleanupMarkerKey) === "done") return;
  const keysToClear = [
    storageKey,
    sessionKey,
    reportStorageKey,
    eventLogStorageKey,
    supplierStorageKey,
    outsourceStorageKey,
    fieldVisitStorageKey,
    notificationStorageKey,
    browserNotificationStorageKey,
    messageStorageKey,
    dailyJobStorageKey,
    attendanceStorageKey,
    creditReceiptStorageKey,
    manualCreditStorageKey,
    ledgerStorageKey,
    officialDocumentStorageKey,
    upcomingProjectStorageKey,
    complaintStorageKey,
    catalogueStorageKey,
    priceStorageKey
  ];
  keysToClear.forEach((key) => localStorage.removeItem(key));
  Object.keys(localStorage)
    .filter((key) => key.startsWith("easyops-celebrated-staff-milestones-"))
    .forEach((key) => localStorage.removeItem(key));
  Object.keys(localStorage)
    .filter((key) => key.startsWith("easyops-cleaned-test-data-"))
    .forEach((key) => localStorage.removeItem(key));
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith("easyops-") || key === sessionKey)
    .forEach((key) => sessionStorage.removeItem(key));
  if (window.indexedDB) {
    [
      catalogueFileDbName,
      procurementFileDbName,
      salesInvoiceFileDbName,
      ledgerFileDbName,
      officialDocumentFileDbName,
      upcomingProjectFileDbName,
      complaintFileDbName
    ].forEach((dbName) => indexedDB.deleteDatabase(dbName));
  }
  localStorage.setItem(cleanupMarkerKey, "done");
}

function readSavedJson(key, fallback) {
  const saved = localStorage.getItem(key);
  if (!saved) return fallback;
  try {
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch (error) {
    console.warn(`EasyOps ignored damaged saved data for ${key}.`, error);
    return fallback;
  }
}

const companyDepartments = [
  { id: "sales", label: "Pre-sales and Sales", stage: "quotation", designations: ["Salesman"] },
  { id: "purchase", label: "Procurement and Purchase Accounts", stage: "purchaseOrder", designations: ["Purchase Supervisor", "Purchase Accountant"] },
  { id: "packing", label: "Packing", stage: "packing", designations: ["Storekeeper"] },
  { id: "billing", label: "Billing", stage: "billing", designations: ["Billing Accountant"] },
  { id: "delivery", label: "Delivery and Logistics", stage: "delivery", designations: ["Logistics Manager", "Driver"] },
  { id: "admin", label: "Administration", stage: "all", designations: ["Admin"] }
];

const teamChannels = [
  { id: "general", label: "Company General" },
  ...companyDepartments.filter((department) => department.id !== "admin")
    .map((department) => ({ id: department.id, label: department.label }))
];

const menuAccessItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "workflow", label: "Workflow" },
  { id: "reports", label: "Reports" },
  { id: "officialDocuments", label: "Official Documents" },
  { id: "creditCollection", label: "Credit Collection" },
  { id: "outsourcing", label: "Outsourcing" },
  { id: "products", label: "Products & Prices" },
  { id: "upcomingProjects", label: "Upcoming Projects" },
  { id: "complaints", label: "Complaint Register" },
  { id: "performance", label: "Performance" },
  { id: "staffReview", label: "Staff Work Review" },
  { id: "field", label: "Field Sales & Marketing" },
  { id: "messages", label: "Team Messages" },
  { id: "dailyJobs", label: "Daily Jobs" },
  { id: "attendance", label: "Attendance" },
  { id: "profile", label: "Profile" },
  { id: "eventLog", label: "Event Log" },
  { id: "users", label: "Users" },
  { id: "enableNotifications", label: "Enable Notifications" },
  { id: "changePassword", label: "Change Password" }
];

const salesDefaultMenuAccess = ["dashboard", "workflow", "creditCollection", "products", "field", "messages", "profile", "changePassword"];

const upcomingProjectStages = [
  { id: "idea", label: "Idea" },
  { id: "planning", label: "Planning" },
  { id: "approval", label: "Approval" },
  { id: "purchase", label: "Purchase" },
  { id: "execution", label: "Execution" },
  { id: "review", label: "Review" },
  { id: "launch", label: "Launch" }
];

const complaintStages = [
  { id: "registered", label: "Registered" },
  { id: "assigned", label: "Assigned" },
  { id: "inspection", label: "Inspection" },
  { id: "actionPlan", label: "Action plan" },
  { id: "resolution", label: "Resolution" },
  { id: "customerConfirmation", label: "Customer confirmation" },
  { id: "closed", label: "Closed" }
];

const defaultStaff = [
  { id: "yousuf", password: "1234", name: "YOUSUF", role: "Managing Director", department: "admin", stage: "all", admin: true, accessLabel: "ADMIN" },
  { id: "susmith", password: "1234", name: "SUSMITH", role: "General Manager", department: "admin", stage: "all", admin: true, accessLabel: "ADMIN", phone: "7736210236" },
  { id: "nisar", password: "1234", name: "NISAR", role: "Sales and Purchase Manager", department: "admin", stage: "all", admin: true, accessLabel: "ADMIN", phone: "9567171757" },
  { id: "muhammed", password: "1234", name: "MUHAMMED", role: "Sales and Purchase Supervisor", department: "sales", stage: "all", accessDepartments: ["sales", "purchase"], accessLabel: "SALES, PROCUREMENT AND PURCHASE ACCOUNTS", phone: "8714464894" },
  { id: "theertha", password: "1234", name: "THEERTHA", role: "Purchase Accountant", department: "purchase", stage: "purchaseOrder", accessLabel: "PROCUREMENT AND PURCHASE ACCOUNTS", phone: "7510210234" },
  { id: "aseena", password: "1234", name: "ASEENA", role: "Accountant", department: "billing", stage: "billing", accessDepartments: ["billing", "purchase"], accessLabel: "BILLING ACCOUNTS, PURCHASE ACCOUNTS", phone: "7510210234" },
  { id: "ahlam", password: "1234", name: "AHLAM", role: "Billing Accountant", department: "billing", stage: "billing", accessLabel: "BILLING ACCOUNTS" },
  { id: "salih", password: "1234", name: "SALIH", role: "Logistics Manager", department: "delivery", stage: "logisticsCheck", accessDepartments: ["delivery", "sales"], accessLabel: "SALES AND LOGISTICS", phone: "9544093484" },
  { id: "suhal", password: "1234", name: "SUHAL", role: "Salesman", department: "sales", stage: "all", accessLabel: "SALES", phone: "9778553443" },
  { id: "zakariya", password: "1234", name: "ZAKARIYA", role: "Salesman", department: "sales", stage: "all", accessLabel: "SALES AND PRODUCT PRICE REVISION", phone: "7736210233" },
  { id: "shalna", password: "1234", name: "SHALNA", role: "Salesgirl", department: "sales", stage: "all", accessLabel: "SALES AND STAFF MANAGEMENT", phone: "7736210234" },
  { id: "ashin", password: "1234", name: "ASHIN", role: "Salesman", department: "sales", stage: "all", accessLabel: "SALES AND FIELD SALES", phone: "7736201230" },
  { id: "sandhya", password: "1234", name: "SANDHYA", role: "Sales Girl", department: "sales", stage: "all", accessLabel: "SALES AND FIELD SALES" },
  { id: "shibu", password: "1234", name: "SHIBU", role: "Storekeeper", department: "packing", stage: "packing", accessLabel: "PACKING" },
  { id: "abishek", password: "1234", name: "ABISHEK", role: "Driver", department: "delivery", stage: "delivery", accessLabel: "LOGISTICS" },
  { id: "aswanth", password: "1234", name: "ASWANTH", role: "Driver", department: "delivery", stage: "delivery", accessLabel: "LOGISTICS" },
  { id: "ratheesh", password: "1234", name: "RATHEESH", role: "Driver", department: "delivery", stage: "delivery", accessLabel: "LOGISTICS" }
];

const retiredStaffIds = new Set([
  "admin001", "pre001", "sales001", "purchase001", "procurement001", "packing001",
  "price001", "billing001", "delivery001", "logistics001", "manager001", "field001"
]);

const staffIdMigration = {
  admin001: "yousuf",
  manager001: "susmith",
  pre001: "suhal",
  sales001: "zakariya",
  field001: "ashin",
  purchase001: "theertha",
  procurement001: "muhammed",
  packing001: "shibu",
  price001: "zakariya",
  billing001: "ahlam",
  delivery001: "abishek",
  logistics001: "salih"
};

const stages = [
  { id: "all", label: "All work", short: "All" },
  { id: "quotation", label: "Pre sales quotation", short: "Pre sales" },
  { id: "salesOrder", label: "Sales order / order preparation", short: "Sales order" },
  { id: "purchaseOrder", label: "Procurement / purchase order", short: "Procurement" },
  { id: "packing", label: "Packing / item check", short: "Packing" },
  { id: "logisticsCheck", label: "Logistics item check", short: "Logistics check" },
  { id: "billing", label: "Billing / invoice", short: "Billing" },
  { id: "delivery", label: "Delivery", short: "Delivery" },
  { id: "completed", label: "Completed", short: "Done" },
  { id: "cancelled", label: "Cancelled", short: "Cancelled" }
];

const boardStages = stages.filter((stage) => stage.id !== "all");
const processStages = stages.filter((stage) => !["all", "cancelled"].includes(stage.id));
const productCategories = [
  "Plywood",
  "Multiwood",
  "Veneer",
  "Laminates",
  "Acrylic sheets",
  "Designer panels",
  "Kitchen hardware",
  "Fittings"
];
const materials = [...productCategories, "Mixed materials"];
const outsourceStatuses = [
  { id: "waitingItem", label: "Waiting for item", short: "Waiting" },
  { id: "dispatched", label: "Dispatched", short: "Dispatched" },
  { id: "received", label: "Received", short: "Received" },
  { id: "delayed", label: "Delayed", short: "Delayed" }
];

const deliveryVehicles = [
  { number: "KL 18 AD 3481", details: "DOSTH" },
  { number: "KL 18 AD 7321", details: "DOSTH" },
  { number: "KL 18 AG 3277", details: "DOSTH" }
];

const starterSuppliers = [];

const reportDepartments = [
  {
    id: "billing",
    label: "Billing - Net sale report",
    ownerRoles: ["Billing Accountant"],
    fields: [
      { id: "totalSales", label: "Total sales", type: "number" },
      { id: "cashCollection", label: "Cash collection", type: "number" },
      { id: "bankReceipts", label: "Bank receipts", type: "number" },
      { id: "credit", label: "Credit", type: "number" }
    ]
  },
  {
    id: "purchase",
    label: "Purchase - Daily purchase entry",
    ownerRoles: ["Purchase Accountant"],
    fields: [
      { id: "purchaseEntries", label: "Daily purchase entries", type: "textarea" },
      { id: "purchaseValue", label: "Total purchase value", type: "number" },
      { id: "supplierSummary", label: "Supplier summary", type: "textarea" }
    ]
  },
  {
    id: "procurement",
    label: "Procurement - Purchase order report",
    ownerRoles: ["Purchase Supervisor", "Purchase Accountant"],
    fields: [
      { id: "poCount", label: "Purchase orders issued", type: "number" },
      { id: "poDetails", label: "Purchase order details", type: "textarea" },
      { id: "pendingPo", label: "Pending supplier follow-up", type: "textarea" }
    ]
  },
  {
    id: "priceRevision",
    label: "Price revision - Weekly brand price list",
    ownerRoles: ["Purchase Supervisor", "Purchase Accountant", "Admin"],
    fields: [
      { id: "brandName", label: "Brand name", type: "text" },
      { id: "effectiveDate", label: "Effective date", type: "date" },
      { id: "revisionSummary", label: "Updated price list details", type: "textarea" }
    ]
  },
  {
    id: "sales",
    label: "Sales - Pending quotations and total sales",
    ownerRoles: ["Salesman"],
    fields: [
      { id: "pendingQuotations", label: "Pending quotations", type: "number" },
      { id: "totalSales", label: "Total sales", type: "number" },
      { id: "salesSummary", label: "Sales summary", type: "textarea" }
    ]
  }
];

const starterOrders = [];

const starterFieldVisits = [];

const fieldStages = [
  { id: "open", label: "Open leads", short: "Open leads" },
  { id: "followUp", label: "Follow-up planned", short: "Follow-up" },
  { id: "due", label: "Due now", short: "Due now" },
  { id: "site", label: "Site visits", short: "Site visits" },
  { id: "professional", label: "Engineers / architects", short: "Professionals" },
  { id: "completed", label: "Completed visits", short: "Completed" }
];

let staff = loadStaff();
let orders = loadOrders();
let reports = loadReports();
let eventLog = loadEventLog();
let suppliers = loadSuppliers();
let outsourcing = loadOutsourcing();
let fieldVisits = loadFieldVisits();
let notifications = loadNotifications();
let teamMessages = loadTeamMessages();
let dailyJobs = loadDailyJobs();
let attendanceRecords = loadAttendanceRecords();
let creditReceipts = loadCreditReceipts();
let manualCredits = loadManualCredits();
let ledgerEntries = loadLedgerEntries();
let officialDocuments = loadOfficialDocuments();
let upcomingProjects = loadUpcomingProjects();
let complaints = loadComplaints();
let catalogues = loadCatalogues();
let prices = loadPrices();
let activeStage = "all";
let activeFieldStage = "open";
let currentUser = loadSession();
let pendingAction = "";
let pendingDeliveryAction = "";
let pendingDeliveryDetails = null;
let pendingCollection = null;
let pendingSalesOrderValue = null;
let pendingInvoiceValue = null;
let activeView = "dashboard";
let activeOutsourceView = "supplier";
let activeOutsourceTab = "supplierCreation";
let activeProductTab = "catalogues";
let activeMessageTarget = "channel:general";
let expandedUpcomingProjectId = "";
let expandedComplaintId = "";
let experienceToastTimer = null;
let celebrationTimer = null;
let easyOpsServiceWorkerRegistration = null;
const notificationDismissTimers = new Map();

const elements = {
  loginScreen: document.querySelector("#loginScreen"),
  appShell: document.querySelector("#appShell"),
  loginForm: document.querySelector("#loginForm"),
  loginStaffId: document.querySelector("#loginStaffId"),
  loginPassword: document.querySelector("#loginPassword"),
  loginError: document.querySelector("#loginError"),
  notificationStack: document.querySelector("#notificationStack"),
  easyopsAssistant: document.querySelector("#easyopsAssistant"),
  assistantFab: document.querySelector("#assistantFab"),
  assistantPanel: document.querySelector("#assistantPanel"),
  assistantCloseButton: document.querySelector("#assistantCloseButton"),
  assistantMessages: document.querySelector("#assistantMessages"),
  assistantSuggestions: document.querySelector("#assistantSuggestions"),
  assistantForm: document.querySelector("#assistantForm"),
  assistantInput: document.querySelector("#assistantInput"),
  experienceToast: document.querySelector("#experienceToast"),
  experienceToastLabel: document.querySelector("#experienceToastLabel"),
  experienceToastTitle: document.querySelector("#experienceToastTitle"),
  experienceToastMessage: document.querySelector("#experienceToastMessage"),
  celebrationOverlay: document.querySelector("#celebrationOverlay"),
  celebrationTitle: document.querySelector("#celebrationTitle"),
  celebrationMessage: document.querySelector("#celebrationMessage"),
  activeUserLabel: document.querySelector("#activeUserLabel"),
  sidebarProfile: document.querySelector("#sidebarProfile"),
  mobileMenuButton: document.querySelector("#mobileMenuButton"),
  backDashboardButton: document.querySelector("#backDashboardButton"),
  dashboardView: document.querySelector("#dashboardView"),
  workflowView: document.querySelector("#workflowView"),
  systemView: document.querySelector("#systemView"),
  officialDocumentsView: document.querySelector("#officialDocumentsView"),
  creditCollectionView: document.querySelector("#creditCollectionView"),
  outsourcingView: document.querySelector("#outsourcingView"),
  productsView: document.querySelector("#productsView"),
  upcomingProjectsView: document.querySelector("#upcomingProjectsView"),
  complaintsView: document.querySelector("#complaintsView"),
  performanceView: document.querySelector("#performanceView"),
  staffReviewView: document.querySelector("#staffReviewView"),
  fieldView: document.querySelector("#fieldView"),
  messagesView: document.querySelector("#messagesView"),
  dailyJobsView: document.querySelector("#dailyJobsView"),
  attendanceView: document.querySelector("#attendanceView"),
  profileView: document.querySelector("#profileView"),
  eventLogView: document.querySelector("#eventLogView"),
  workflowViewButton: document.querySelector("#workflowViewButton"),
  systemViewButton: document.querySelector("#systemViewButton"),
  officialDocumentsViewButton: document.querySelector("#officialDocumentsViewButton"),
  creditCollectionViewButton: document.querySelector("#creditCollectionViewButton"),
  outsourcingViewButton: document.querySelector("#outsourcingViewButton"),
  productsViewButton: document.querySelector("#productsViewButton"),
  upcomingProjectsViewButton: document.querySelector("#upcomingProjectsViewButton"),
  complaintsViewButton: document.querySelector("#complaintsViewButton"),
  performanceViewButton: document.querySelector("#performanceViewButton"),
  staffReviewViewButton: document.querySelector("#staffReviewViewButton"),
  fieldViewButton: document.querySelector("#fieldViewButton"),
  messagesViewButton: document.querySelector("#messagesViewButton"),
  dailyJobsViewButton: document.querySelector("#dailyJobsViewButton"),
  attendanceViewButton: document.querySelector("#attendanceViewButton"),
  profileViewButton: document.querySelector("#profileViewButton"),
  eventLogViewButton: document.querySelector("#eventLogViewButton"),
  changePasswordButton: document.querySelector("#changePasswordButton"),
  enableNotificationsButton: document.querySelector("#enableNotificationsButton"),
  dashboardWelcomeLine: document.querySelector("#dashboardWelcomeLine"),
  featureDashboardGrid: document.querySelector("#featureDashboardGrid"),
  stageList: document.querySelector("#stageList"),
  fieldStageList: document.querySelector("#fieldStageList"),
  focusList: document.querySelector("#focusList"),
  profileDetails: document.querySelector("#profileDetails"),
  eventLogList: document.querySelector("#eventLogList"),
  manageUsersButton: document.querySelector("#manageUsersButton"),
  viewTitle: document.querySelector("#viewTitle"),
  boardTopScroll: document.querySelector("#boardTopScroll"),
  boardTopScrollInner: document.querySelector("#boardTopScrollInner"),
  board: document.querySelector("#orderBoard"),
  search: document.querySelector("#searchInput"),
  staffFilter: document.querySelector("#staffFilter"),
  priorityFilter: document.querySelector("#priorityFilter"),
  statQuotation: document.querySelector("#statQuotation"),
  statSalesOrder: document.querySelector("#statSalesOrder"),
  statBilling: document.querySelector("#statBilling"),
  statDelivery: document.querySelector("#statDelivery"),
  dashboardPerformanceKicker: document.querySelector("#dashboardPerformanceKicker"),
  dashboardPerformanceTitle: document.querySelector("#dashboardPerformanceTitle"),
  dashboardPerformanceNote: document.querySelector("#dashboardPerformanceNote"),
  dashboardPerformancePie: document.querySelector("#dashboardPerformancePie"),
  dashboardPerformanceTotal: document.querySelector("#dashboardPerformanceTotal"),
  dashboardPerformanceLegend: document.querySelector("#dashboardPerformanceLegend"),
  salesDashboardTitle: document.querySelector("#salesDashboardTitle"),
  salesMonthlyTotal: document.querySelector("#salesMonthlyTotal"),
  salesOverallTotal: document.querySelector("#salesOverallTotal"),
  salesGraphBars: document.querySelector("#salesGraphBars"),
  salesInvoiceList: document.querySelector("#salesInvoiceList"),
  statDailyJobsOpen: document.querySelector("#statDailyJobsOpen"),
  statDailyJobsDue: document.querySelector("#statDailyJobsDue"),
  statDailyJobsCompleted: document.querySelector("#statDailyJobsCompleted"),
  statDailyJobsHigh: document.querySelector("#statDailyJobsHigh"),
  dailyJobForm: document.querySelector("#dailyJobForm"),
  dailyJobList: document.querySelector("#dailyJobList"),
  dailyJobMessage: document.querySelector("#dailyJobMessage"),
  dailyJobStatusFilter: document.querySelector("#dailyJobStatusFilter"),
  dailyJobOwnerFilter: document.querySelector("#dailyJobOwnerFilter"),
  dailyJobFields: {
    id: document.querySelector("#dailyJobId"),
    title: document.querySelector("#dailyJobTitle"),
    department: document.querySelector("#dailyJobDepartment"),
    dueDate: document.querySelector("#dailyJobDueDate"),
    dueTime: document.querySelector("#dailyJobDueTime"),
    priority: document.querySelector("#dailyJobPriority"),
    assignedTo: document.querySelector("#dailyJobAssignedTo"),
    description: document.querySelector("#dailyJobDescription"),
    repeatMode: document.querySelector("#dailyJobRepeatMode"),
    subtasks: document.querySelector("#dailyJobSubtasks")
  },
  attendanceForm: document.querySelector("#attendanceForm"),
  attendanceList: document.querySelector("#attendanceList"),
  attendanceMessage: document.querySelector("#attendanceMessage"),
  attendanceStaffField: document.querySelector("#attendanceStaffField"),
  attendanceFilterStaffField: document.querySelector("#attendanceFilterStaffField"),
  attendanceFormTitle: document.querySelector("#attendanceFormTitle"),
  attendanceListTitle: document.querySelector("#attendanceListTitle"),
  attendanceFields: {
    date: document.querySelector("#attendanceDate"),
    staff: document.querySelector("#attendanceStaff"),
    status: document.querySelector("#attendanceStatus"),
    inTime: document.querySelector("#attendanceInTime"),
    outTime: document.querySelector("#attendanceOutTime"),
    remarks: document.querySelector("#attendanceRemarks"),
    filterDate: document.querySelector("#attendanceFilterDate"),
    filterStaff: document.querySelector("#attendanceFilterStaff"),
    reportMonth: document.querySelector("#attendanceReportMonth")
  },
  saveAttendanceRegisterButton: document.querySelector("#saveAttendanceRegisterButton"),
  exportAttendanceReportButton: document.querySelector("#exportAttendanceReportButton"),
  statAttendancePresent: document.querySelector("#statAttendancePresent"),
  statAttendanceHalfDay: document.querySelector("#statAttendanceHalfDay"),
  statAttendanceLeave: document.querySelector("#statAttendanceLeave"),
  statAttendancePending: document.querySelector("#statAttendancePending"),
  statReportsToday: document.querySelector("#statReportsToday"),
  statBillingReports: document.querySelector("#statBillingReports"),
  statPurchaseReports: document.querySelector("#statPurchaseReports"),
  statSalesReports: document.querySelector("#statSalesReports"),
  accountsCollectionSummary: document.querySelector("#accountsCollectionSummary"),
  statCashSales: document.querySelector("#statCashSales"),
  statBankSales: document.querySelector("#statBankSales"),
  statCashCollections: document.querySelector("#statCashCollections"),
  statBankCollections: document.querySelector("#statBankCollections"),
  salesReportPeriod: document.querySelector("#salesReportPeriod"),
  salesReportDate: document.querySelector("#salesReportDate"),
  salesReportMonth: document.querySelector("#salesReportMonth"),
  salesReportDateField: document.querySelector("#salesReportDateField"),
  salesReportMonthField: document.querySelector("#salesReportMonthField"),
  exportSalesReportButton: document.querySelector("#exportSalesReportButton"),
  reportCashSales: document.querySelector("#reportCashSales"),
  reportBankSales: document.querySelector("#reportBankSales"),
  reportCreditSales: document.querySelector("#reportCreditSales"),
  reportTotalSales: document.querySelector("#reportTotalSales"),
  reportMonthlySalesGraph: document.querySelector("#reportMonthlySalesGraph"),
  staffSalesReportList: document.querySelector("#staffSalesReportList"),
  creditCollectionScope: document.querySelector("#creditCollectionScope"),
  creditHistorySearch: document.querySelector("#creditHistorySearch"),
  manualCreditPanel: document.querySelector("#manualCreditPanel"),
  openManualCreditFormButton: document.querySelector("#openManualCreditFormButton"),
  closeManualCreditFormButton: document.querySelector("#closeManualCreditFormButton"),
  manualCreditForm: document.querySelector("#manualCreditForm"),
  manualCreditSalesman: document.querySelector("#manualCreditSalesman"),
  creditCollectionList: document.querySelector("#creditCollectionList"),
  creditHistoryList: document.querySelector("#creditHistoryList"),
  creditPendingTotal: document.querySelector("#creditPendingTotal"),
  creditOverdueTotal: document.querySelector("#creditOverdueTotal"),
  creditCollectedTotal: document.querySelector("#creditCollectedTotal"),
  creditDiscountTotal: document.querySelector("#creditDiscountTotal"),
  creditAlertTitle: document.querySelector("#creditAlertTitle"),
  creditAlertNote: document.querySelector("#creditAlertNote"),
  creditAlertChart: document.querySelector("#creditAlertChart"),
  creditAlertBars: document.querySelector("#creditAlertBars"),
  accountsEntryPanel: document.querySelector("#accountsEntryPanel"),
  openLedgerFormButton: document.querySelector("#openLedgerFormButton"),
  closeLedgerFormButton: document.querySelector("#closeLedgerFormButton"),
  ledgerForm: document.querySelector("#ledgerForm"),
  ledgerFields: {
    date: document.querySelector("#ledgerDate"),
    cashBalance: document.querySelector("#ledgerCashBalance"),
    bankBalance: document.querySelector("#ledgerBankBalance"),
    cashFile: document.querySelector("#ledgerCashFile"),
    bankFile: document.querySelector("#ledgerBankFile"),
    salesFile: document.querySelector("#ledgerSalesFile"),
    purchaseFile: document.querySelector("#ledgerPurchaseFile"),
    notes: document.querySelector("#ledgerNotes")
  },
  ledgerMessage: document.querySelector("#ledgerMessage"),
  ledgerList: document.querySelector("#ledgerList"),
  officialDocumentsPanel: document.querySelector("#officialDocumentsPanel"),
  officialDocumentReviewPanel: document.querySelector("#officialDocumentReviewPanel"),
  openOfficialDocumentFormButton: document.querySelector("#openOfficialDocumentFormButton"),
  officialDocumentForm: document.querySelector("#officialDocumentForm"),
  officialDocumentFormTitle: document.querySelector("#officialDocumentFormTitle"),
  saveOfficialDocumentButton: document.querySelector("#saveOfficialDocumentButton"),
  resetOfficialDocumentButton: document.querySelector("#resetOfficialDocumentButton"),
  officialDocumentFields: {
    id: document.querySelector("#officialDocumentId"),
    name: document.querySelector("#officialDocumentName"),
    type: document.querySelector("#officialDocumentType"),
    authority: document.querySelector("#officialDocumentAuthority"),
    expiry: document.querySelector("#officialDocumentExpiry"),
    file: document.querySelector("#officialDocumentFile"),
    notes: document.querySelector("#officialDocumentNotes")
  },
  officialDocumentMessage: document.querySelector("#officialDocumentMessage"),
  officialDocumentSearch: document.querySelector("#officialDocumentSearch"),
  officialDocumentList: document.querySelector("#officialDocumentList"),
  officialDocumentsDueSoon: document.querySelector("#officialDocumentsDueSoon"),
  officialDocumentsExpired: document.querySelector("#officialDocumentsExpired"),
  upcomingProjectForm: document.querySelector("#upcomingProjectForm"),
  upcomingProjectFormTitle: document.querySelector("#upcomingProjectFormTitle"),
  upcomingSubtaskForm: document.querySelector("#upcomingSubtaskForm"),
  openUpcomingProjectFormButton: document.querySelector("#openUpcomingProjectFormButton"),
  openUpcomingSubtaskFormButton: document.querySelector("#openUpcomingSubtaskFormButton"),
  upcomingProjectSearch: document.querySelector("#upcomingProjectSearch"),
  upcomingProjectList: document.querySelector("#upcomingProjectList"),
  upcomingProjectMessage: document.querySelector("#upcomingProjectMessage"),
  upcomingSubtaskMessage: document.querySelector("#upcomingSubtaskMessage"),
  resetUpcomingProjectButton: document.querySelector("#resetUpcomingProjectButton"),
  resetUpcomingSubtaskButton: document.querySelector("#resetUpcomingSubtaskButton"),
  statUpcomingActive: document.querySelector("#statUpcomingActive"),
  statUpcomingRisk: document.querySelector("#statUpcomingRisk"),
  statUpcomingDue: document.querySelector("#statUpcomingDue"),
  statUpcomingCompleted: document.querySelector("#statUpcomingCompleted"),
  upcomingProjectFields: {
    id: document.querySelector("#upcomingProjectId"),
    name: document.querySelector("#upcomingProjectName"),
    owner: document.querySelector("#upcomingProjectOwner"),
    startDate: document.querySelector("#upcomingProjectStartDate"),
    targetDate: document.querySelector("#upcomingProjectTargetDate"),
    stage: document.querySelector("#upcomingProjectStage"),
    priority: document.querySelector("#upcomingProjectPriority"),
    progress: document.querySelector("#upcomingProjectProgress"),
    status: document.querySelector("#upcomingProjectStatus"),
    details: document.querySelector("#upcomingProjectDetails"),
    stageNote: document.querySelector("#upcomingProjectStageNote"),
    files: document.querySelector("#upcomingProjectFiles")
  },
  upcomingSubtaskFields: {
    id: document.querySelector("#upcomingSubtaskId"),
    project: document.querySelector("#upcomingSubtaskProject"),
    owner: document.querySelector("#upcomingSubtaskOwner"),
    title: document.querySelector("#upcomingSubtaskTitle"),
    dueDate: document.querySelector("#upcomingSubtaskDueDate"),
    status: document.querySelector("#upcomingSubtaskStatus"),
    progress: document.querySelector("#upcomingSubtaskProgress"),
    note: document.querySelector("#upcomingSubtaskNote")
  },
  complaintForm: document.querySelector("#complaintForm"),
  complaintFormTitle: document.querySelector("#complaintFormTitle"),
  complaintSubtaskForm: document.querySelector("#complaintSubtaskForm"),
  openComplaintFormButton: document.querySelector("#openComplaintFormButton"),
  openComplaintSubtaskFormButton: document.querySelector("#openComplaintSubtaskFormButton"),
  complaintSearch: document.querySelector("#complaintSearch"),
  complaintList: document.querySelector("#complaintList"),
  complaintMessage: document.querySelector("#complaintMessage"),
  complaintSubtaskMessage: document.querySelector("#complaintSubtaskMessage"),
  resetComplaintButton: document.querySelector("#resetComplaintButton"),
  resetComplaintSubtaskButton: document.querySelector("#resetComplaintSubtaskButton"),
  statComplaintsOpen: document.querySelector("#statComplaintsOpen"),
  statComplaintsUrgent: document.querySelector("#statComplaintsUrgent"),
  statComplaintsDue: document.querySelector("#statComplaintsDue"),
  statComplaintsClosed: document.querySelector("#statComplaintsClosed"),
  complaintFields: {
    id: document.querySelector("#complaintId"),
    customerName: document.querySelector("#complaintCustomerName"),
    phone: document.querySelector("#complaintPhone"),
    reference: document.querySelector("#complaintReference"),
    type: document.querySelector("#complaintType"),
    owner: document.querySelector("#complaintOwner"),
    department: document.querySelector("#complaintDepartment"),
    raisedDate: document.querySelector("#complaintRaisedDate"),
    targetDate: document.querySelector("#complaintTargetDate"),
    stage: document.querySelector("#complaintStage"),
    priority: document.querySelector("#complaintPriority"),
    progress: document.querySelector("#complaintProgress"),
    status: document.querySelector("#complaintStatus"),
    details: document.querySelector("#complaintDetails"),
    stageNote: document.querySelector("#complaintStageNote"),
    files: document.querySelector("#complaintFiles")
  },
  complaintSubtaskFields: {
    id: document.querySelector("#complaintSubtaskId"),
    complaint: document.querySelector("#complaintSubtaskComplaint"),
    owner: document.querySelector("#complaintSubtaskOwner"),
    title: document.querySelector("#complaintSubtaskTitle"),
    dueDate: document.querySelector("#complaintSubtaskDueDate"),
    status: document.querySelector("#complaintSubtaskStatus"),
    progress: document.querySelector("#complaintSubtaskProgress"),
    note: document.querySelector("#complaintSubtaskNote")
  },
  reportForm: document.querySelector("#reportForm"),
  reportFormTitle: document.querySelector("#reportFormTitle"),
  reportDepartment: document.querySelector("#reportDepartment"),
  reportDate: document.querySelector("#reportDate"),
  reportFields: document.querySelector("#reportFields"),
  reportNotes: document.querySelector("#reportNotes"),
  reportFile: document.querySelector("#reportFile"),
  reportMessage: document.querySelector("#reportMessage"),
  exportDailyWorkButton: document.querySelector("#exportDailyWorkButton"),
  workReportPeriod: document.querySelector("#workReportPeriod"),
  workReportDate: document.querySelector("#workReportDate"),
  workReportFrom: document.querySelector("#workReportFrom"),
  workReportTo: document.querySelector("#workReportTo"),
  workReportDateField: document.querySelector("#workReportDateField"),
  workReportFromField: document.querySelector("#workReportFromField"),
  workReportToField: document.querySelector("#workReportToField"),
  reportList: document.querySelector("#reportList"),
  reportFilterDepartment: document.querySelector("#reportFilterDepartment"),
  reportOwnerFilter: document.querySelector("#reportOwnerFilter"),
  reportPeriodFilter: document.querySelector("#reportPeriodFilter"),
  reportDailyFilter: document.querySelector("#reportDailyFilter"),
  reportMonthFilter: document.querySelector("#reportMonthFilter"),
  reportFromFilter: document.querySelector("#reportFromFilter"),
  reportToFilter: document.querySelector("#reportToFilter"),
  reportDailyFilterField: document.querySelector("#reportDailyFilterField"),
  reportMonthFilterField: document.querySelector("#reportMonthFilterField"),
  reportFromFilterField: document.querySelector("#reportFromFilterField"),
  reportToFilterField: document.querySelector("#reportToFilterField"),
  statOutsourceOpen: document.querySelector("#statOutsourceOpen"),
  statOutsourceWaiting: document.querySelector("#statOutsourceWaiting"),
  statOutsourceDelayed: document.querySelector("#statOutsourceDelayed"),
  statOutsourceReceived: document.querySelector("#statOutsourceReceived"),
  statCatalogues: document.querySelector("#statCatalogues"),
  statPricedBrands: document.querySelector("#statPricedBrands"),
  statPriceEntries: document.querySelector("#statPriceEntries"),
  statPricesThisWeek: document.querySelector("#statPricesThisWeek"),
  productCategoryGrid: document.querySelector("#productCategoryGrid"),
  priceFridayStatus: document.querySelector("#priceFridayStatus"),
  catalogueTabButton: document.querySelector("#catalogueTabButton"),
  priceListTabButton: document.querySelector("#priceListTabButton"),
  catalogueTab: document.querySelector("#catalogueTab"),
  priceListTab: document.querySelector("#priceListTab"),
  catalogueDialog: document.querySelector("#catalogueDialog"),
  priceDialog: document.querySelector("#priceDialog"),
  openCatalogueUploadButton: document.querySelector("#openCatalogueUploadButton"),
  openPriceUpdateButton: document.querySelector("#openPriceUpdateButton"),
  catalogueForm: document.querySelector("#catalogueForm"),
  catalogueList: document.querySelector("#catalogueList"),
  catalogueMessage: document.querySelector("#catalogueMessage"),
  catalogueSearch: document.querySelector("#catalogueSearch"),
  catalogueFilterCategory: document.querySelector("#catalogueFilterCategory"),
  catalogueFields: {
    brand: document.querySelector("#catalogueBrand"),
    category: document.querySelector("#catalogueCategory"),
    date: document.querySelector("#catalogueDate"),
    file: document.querySelector("#catalogueFile"),
    notes: document.querySelector("#catalogueNotes")
  },
  priceForm: document.querySelector("#priceForm"),
  priceList: document.querySelector("#priceList"),
  priceMessage: document.querySelector("#priceMessage"),
  priceSearch: document.querySelector("#priceSearch"),
  priceFilterCategory: document.querySelector("#priceFilterCategory"),
  priceFields: {
    brand: document.querySelector("#priceBrand"),
    category: document.querySelector("#priceCategory"),
    productName: document.querySelector("#priceProductName"),
    series: document.querySelector("#priceSeries"),
    unit: document.querySelector("#priceUnit"),
    amount: document.querySelector("#priceAmount"),
    effectiveDate: document.querySelector("#priceEffectiveDate"),
    notes: document.querySelector("#priceNotes")
  },
  performanceScope: document.querySelector("#performanceScope"),
  staffReviewFilter: document.querySelector("#staffReviewFilter"),
  staffReviewPeriod: document.querySelector("#staffReviewPeriod"),
  staffReviewDateField: document.querySelector("#staffReviewDateField"),
  staffReviewMonthField: document.querySelector("#staffReviewMonthField"),
  staffReviewFromField: document.querySelector("#staffReviewFromField"),
  staffReviewToField: document.querySelector("#staffReviewToField"),
  staffReviewDate: document.querySelector("#staffReviewDate"),
  staffReviewMonth: document.querySelector("#staffReviewMonth"),
  staffReviewFrom: document.querySelector("#staffReviewFrom"),
  staffReviewTo: document.querySelector("#staffReviewTo"),
  staffReviewPendingCount: document.querySelector("#staffReviewPendingCount"),
  staffReviewCompletedCount: document.querySelector("#staffReviewCompletedCount"),
  staffReviewAttentionCount: document.querySelector("#staffReviewAttentionCount"),
  staffReviewScore: document.querySelector("#staffReviewScore"),
  staffReviewPendingList: document.querySelector("#staffReviewPendingList"),
  staffReviewCompletedList: document.querySelector("#staffReviewCompletedList"),
  statCompletedTickets: document.querySelector("#statCompletedTickets"),
  statReportSubmissions: document.querySelector("#statReportSubmissions"),
  statSoftwareActivity: document.querySelector("#statSoftwareActivity"),
  statTopScore: document.querySelector("#statTopScore"),
  performanceList: document.querySelector("#performanceList"),
  performanceDetailList: document.querySelector("#performanceDetailList"),
  fieldVisitForm: document.querySelector("#fieldVisitForm"),
  fieldVisitList: document.querySelector("#fieldVisitList"),
  fieldVisitMessage: document.querySelector("#fieldVisitMessage"),
  exportFieldVisitsButton: document.querySelector("#exportFieldVisitsButton"),
  exportCustomerDatabaseButton: document.querySelector("#exportCustomerDatabaseButton"),
  fieldPipelineSummary: document.querySelector("#fieldPipelineSummary"),
  fieldTypeFilter: document.querySelector("#fieldTypeFilter"),
  fieldScheduleFilter: document.querySelector("#fieldScheduleFilter"),
  siteVisitFields: document.querySelector("#siteVisitFields"),
  professionalVisitFields: document.querySelector("#professionalVisitFields"),
  fieldReminderBand: document.querySelector("#fieldReminderBand"),
  fieldReminderTitle: document.querySelector("#fieldReminderTitle"),
  fieldReminderText: document.querySelector("#fieldReminderText"),
  fieldReminderDialog: document.querySelector("#fieldReminderDialog"),
  fieldReminderList: document.querySelector("#fieldReminderList"),
  statFieldVisitsToday: document.querySelector("#statFieldVisitsToday"),
  statFieldFollowUps: document.querySelector("#statFieldFollowUps"),
  statHomeownerLeads: document.querySelector("#statHomeownerLeads"),
  statFieldSalesTickets: document.querySelector("#statFieldSalesTickets"),
  statUnreadMessages: document.querySelector("#statUnreadMessages"),
  statMessagesToday: document.querySelector("#statMessagesToday"),
  statLinkedMessages: document.querySelector("#statLinkedMessages"),
  statTeamChannels: document.querySelector("#statTeamChannels"),
  messageNavUnreadCount: document.querySelector("#messageNavUnreadCount"),
  messageTargetList: document.querySelector("#messageTargetList"),
  messageBackButton: document.querySelector("#messageBackButton"),
  messageConversationType: document.querySelector("#messageConversationType"),
  messageConversationTitle: document.querySelector("#messageConversationTitle"),
  messageThread: document.querySelector("#messageThread"),
  messageForm: document.querySelector("#messageForm"),
  messageText: document.querySelector("#messageText"),
  messageOrder: document.querySelector("#messageOrder"),
  messageFile: document.querySelector("#messageFile"),
  messageFormStatus: document.querySelector("#messageFormStatus"),
  fieldFields: {
    id: document.querySelector("#fieldVisitId"), type: document.querySelector("#fieldVisitType"),
    visitDate: document.querySelector("#fieldVisitDate"), contactName: document.querySelector("#fieldContactName"),
    contactPhone: document.querySelector("#fieldContactPhone"), location: document.querySelector("#fieldLocation"),
    assignedTo: document.querySelector("#fieldAssignedTo"), homeownerName: document.querySelector("#fieldHomeownerName"),
    constructionStage: document.querySelector("#fieldConstructionStage"), projectName: document.querySelector("#fieldProjectName"),
    materialDate: document.querySelector("#fieldMaterialDate"), professionalType: document.querySelector("#fieldProfessionalType"),
    organization: document.querySelector("#fieldOrganization"), nextVisitDate: document.querySelector("#fieldNextVisitDate"),
    status: document.querySelector("#fieldVisitStatus"), notes: document.querySelector("#fieldVisitNotes")
  },
  supplierForm: document.querySelector("#supplierForm"),
  openSupplierFormButton: document.querySelector("#openSupplierFormButton"),
  closeSupplierFormButton: document.querySelector("#closeSupplierFormButton"),
  supplierList: document.querySelector("#supplierList"),
  supplierMessage: document.querySelector("#supplierMessage"),
  supplierFields: {
    name: document.querySelector("#supplierName"),
    category: document.querySelector("#supplierCategory"),
    contact: document.querySelector("#supplierContact"),
    phone: document.querySelector("#supplierPhone"),
    notes: document.querySelector("#supplierNotes")
  },
  outsourceForm: document.querySelector("#outsourceForm"),
  openOutsourceFormButton: document.querySelector("#openOutsourceFormButton"),
  closeOutsourceFormButton: document.querySelector("#closeOutsourceFormButton"),
  supplierCreationTabButton: document.querySelector("#supplierCreationTabButton"),
  poCreationTabButton: document.querySelector("#poCreationTabButton"),
  salesOrderPoLinkTabButton: document.querySelector("#salesOrderPoLinkTabButton"),
  supplierCreationTab: document.querySelector("#supplierCreationTab"),
  poCreationTab: document.querySelector("#poCreationTab"),
  salesOrderPoLinkTab: document.querySelector("#salesOrderPoLinkTab"),
  outsourcingBoard: document.querySelector("#outsourcingBoard"),
  outsourceStatusFilter: document.querySelector("#outsourceStatusFilter"),
  outsourceSupplierFilter: document.querySelector("#outsourceSupplierFilter"),
  outsourceMessage: document.querySelector("#outsourceMessage"),
  procurementDocumentForm: document.querySelector("#procurementDocumentForm"),
  openProcurementDocumentFormButton: document.querySelector("#openProcurementDocumentFormButton"),
  closeProcurementDocumentFormButton: document.querySelector("#closeProcurementDocumentFormButton"),
  procurementDocumentMessage: document.querySelector("#procurementDocumentMessage"),
  linkedInvoiceSummary: document.querySelector("#linkedInvoiceSummary"),
  procurementFields: {
    batch: document.querySelector("#procurementBatch"),
    poNo: document.querySelector("#procurementPoNo"),
    invoiceNo: document.querySelector("#supplierInvoiceNo"),
    invoiceDate: document.querySelector("#supplierInvoiceDate"),
    invoiceFile: document.querySelector("#supplierInvoiceFile"),
    matchStatus: document.querySelector("#supplierMatchStatus"),
    matchReason: document.querySelector("#supplierMatchReason")
  },
  outsourceFields: {
    batchTarget: document.querySelector("#outsourceBatchTarget"),
    order: document.querySelector("#outsourceOrder"),
    supplier: document.querySelector("#outsourceSupplier"),
    category: document.querySelector("#outsourceCategory"),
    expectedDate: document.querySelector("#outsourceExpectedDate"),
    price: document.querySelector("#outsourcePrice"),
    poNo: document.querySelector("#outsourcePoNo"),
    itemDetails: document.querySelector("#outsourceItemDetails"),
    brand: document.querySelector("#outsourceBrand"),
    quantity: document.querySelector("#outsourceQuantity"),
    notes: document.querySelector("#outsourceNotes")
  },
  supplierBatchViewButton: document.querySelector("#supplierBatchViewButton"),
  salesOrderOutsourceViewButton: document.querySelector("#salesOrderOutsourceViewButton"),
  salesOrderOutsourceList: document.querySelector("#salesOrderOutsourceList"),
  dialog: document.querySelector("#orderDialog"),
  form: document.querySelector("#orderForm"),
  dialogTitle: document.querySelector("#dialogTitle"),
  stepActions: document.querySelector("#stepActions"),
  deleteButton: document.querySelector("#deleteOrderButton"),
  cancelReasonField: document.querySelector("#cancelReasonField"),
  salesOrderNumberDialog: document.querySelector("#salesOrderNumberDialog"),
  salesOrderNumberForm: document.querySelector("#salesOrderNumberForm"),
  handoffSalesOrderNo: document.querySelector("#handoffSalesOrderNo"),
  handoffSalesOrderValue: document.querySelector("#handoffSalesOrderValue"),
  salesOrderNumberMessage: document.querySelector("#salesOrderNumberMessage"),
  deliveryHandoffDialog: document.querySelector("#deliveryHandoffDialog"),
  deliveryHandoffForm: document.querySelector("#deliveryHandoffForm"),
  deliveryHandoffMessage: document.querySelector("#deliveryHandoffMessage"),
  deliveryFields: {
    driver: document.querySelector("#deliveryDriver"),
    driverPhone: document.querySelector("#deliveryDriverPhone"),
    vehicleNumber: document.querySelector("#deliveryVehicleNumber"),
    vehicleDetails: document.querySelector("#deliveryVehicleDetails"),
    collectionMode: document.querySelector("#deliveryCollectionMode"),
    collectionReference: document.querySelector("#deliveryCollectionReference"),
    invoiceValue: document.querySelector("#deliveryInvoiceValue"),
    invoiceFile: document.querySelector("#deliveryInvoiceFile")
  },
  collectionConfirmationDialog: document.querySelector("#collectionConfirmationDialog"),
  collectionConfirmationForm: document.querySelector("#collectionConfirmationForm"),
  collectionConfirmationTitle: document.querySelector("#collectionConfirmationTitle"),
  collectionConfirmationMessage: document.querySelector("#collectionConfirmationMessage"),
  collectionFields: {
    mode: document.querySelector("#confirmedCollectionMode"),
    cashAmount: document.querySelector("#confirmedCashAmount"),
    cashReference: document.querySelector("#confirmedCashReference"),
    bankAmount: document.querySelector("#confirmedBankAmount"),
    bankReference: document.querySelector("#confirmedBankReference"),
    creditAmount: document.querySelector("#confirmedCreditAmount"),
    date: document.querySelector("#confirmedCollectionDate")
  },
  documentFields: {
    quotationNo: document.querySelector("#quotationNumberField"),
    quotationFile: document.querySelector("#quotationFileField"),
    salesOrderNo: document.querySelector("#salesOrderNumberField"),
    purchaseOrderNo: document.querySelector("#purchaseOrderNumberField"),
    invoiceNo: document.querySelector("#invoiceNumberField")
  },
  userDialog: document.querySelector("#userDialog"),
  userForm: document.querySelector("#userForm"),
  userError: document.querySelector("#userError"),
  userSearch: document.querySelector("#userSearchInput"),
  userList: document.querySelector("#userList"),
  passwordDialog: document.querySelector("#passwordDialog"),
  passwordForm: document.querySelector("#passwordForm"),
  passwordMessage: document.querySelector("#passwordMessage"),
  passwordFields: {
    current: document.querySelector("#currentPassword"),
    next: document.querySelector("#newOwnPassword"),
    confirm: document.querySelector("#confirmOwnPassword")
  },
  userFields: {
    id: document.querySelector("#newStaffId"),
    password: document.querySelector("#newStaffPassword"),
    name: document.querySelector("#newStaffName"),
    phone: document.querySelector("#newStaffPhone"),
    stage: document.querySelector("#newStaffStage"),
    role: document.querySelector("#newStaffRole"),
    departmentAccess: document.querySelector("#newStaffDepartmentAccess"),
    admin: document.querySelector("#newStaffAdmin")
  },
  fields: {
    id: document.querySelector("#orderId"),
    customerName: document.querySelector("#customerName"),
    customerPhone: document.querySelector("#customerPhone"),
    materialCategory: document.querySelector("#materialCategory"),
    priority: document.querySelector("#orderPriority"),
    itemDetails: document.querySelector("#itemDetails"),
    quotationNo: document.querySelector("#quotationNo"),
    quotationFile: document.querySelector("#quotationFile"),
    salesOrderNo: document.querySelector("#salesOrderNo"),
    purchaseOrderNo: document.querySelector("#purchaseOrderNo"),
    invoiceNo: document.querySelector("#invoiceNo"),
    assignedTo: document.querySelector("#assignedTo"),
    currentStage: document.querySelector("#currentStage"),
    dueDate: document.querySelector("#dueDate"),
    preSalesNote: document.querySelector("#preSalesNote"),
    salesNote: document.querySelector("#salesNote"),
    purchaseNote: document.querySelector("#purchaseNote"),
    packingNote: document.querySelector("#packingNote"),
    billingDeliveryNote: document.querySelector("#billingDeliveryNote"),
    cancelReason: document.querySelector("#cancelReason")
  }
};

elements.loginForm.addEventListener("submit", login);
document.querySelector("#logoutButton").addEventListener("click", logout);
elements.mobileMenuButton.addEventListener("click", toggleMobileMenu);
elements.backDashboardButton.addEventListener("click", reloadToDashboard);
elements.workflowViewButton.addEventListener("click", () => {
  activeStage = "quotation";
  setActiveView("workflow");
  render();
  scrollWorkflowTicketsIntoView();
});
elements.systemViewButton.addEventListener("click", () => setActiveView("system"));
elements.officialDocumentsViewButton.addEventListener("click", () => setActiveView("officialDocuments"));
elements.creditCollectionViewButton.addEventListener("click", () => setActiveView("creditCollection"));
elements.outsourcingViewButton.addEventListener("click", () => setActiveView("outsourcing"));
elements.productsViewButton.addEventListener("click", () => setActiveView("products"));
elements.upcomingProjectsViewButton.addEventListener("click", () => setActiveView("upcomingProjects"));
elements.complaintsViewButton.addEventListener("click", () => setActiveView("complaints"));
elements.performanceViewButton.addEventListener("click", () => setActiveView("performance"));
elements.staffReviewViewButton.addEventListener("click", () => setActiveView("staffReview"));
elements.fieldViewButton.addEventListener("click", () => setActiveView("field"));
elements.messagesViewButton.addEventListener("click", () => setActiveView("messages"));
elements.dailyJobsViewButton.addEventListener("click", () => setActiveView("dailyJobs"));
elements.attendanceViewButton.addEventListener("click", () => setActiveView("attendance"));
elements.profileViewButton.addEventListener("click", () => setActiveView("profile"));
elements.eventLogViewButton.addEventListener("click", () => {
  if (hasAdminAccess()) setActiveView("eventLog");
});
elements.changePasswordButton.addEventListener("click", openPasswordDialog);
elements.enableNotificationsButton.addEventListener("click", requestBrowserNotificationPermission);
elements.manageUsersButton.addEventListener("click", openUserDialog);
elements.featureDashboardGrid.addEventListener("click", handleFeatureDashboardClick);
document.querySelector("#newOrderButton").addEventListener("click", () => openOrderDialog());
document.querySelector("#newReportButton").addEventListener("click", () => {
  setActiveView("system");
  elements.reportDepartment.focus();
});
document.querySelector("#closeDialogButton").addEventListener("click", closeDialog);
document.querySelector("#cancelDialogButton").addEventListener("click", closeDialog);
elements.search.addEventListener("input", render);
elements.staffFilter.addEventListener("change", render);
elements.priorityFilter.addEventListener("change", render);
elements.fields.currentStage.addEventListener("change", toggleCancelReason);
elements.fields.currentStage.addEventListener("change", () => updateDocumentFieldVisibility({ stage: elements.fields.currentStage.value }));
elements.fields.invoiceNo.addEventListener("input", () => {
  elements.fields.invoiceNo.setCustomValidity("");
  updateInvoiceDeliveryActionState();
});
elements.form.addEventListener("submit", saveOrder);
elements.deleteButton.addEventListener("click", cancelOrderFromDialog);
elements.stepActions.addEventListener("click", handleStepAction);
elements.salesOrderNumberForm.addEventListener("submit", confirmSalesOrderNumber);
document.querySelector("#closeSalesOrderNumberButton").addEventListener("click", closeSalesOrderNumberDialog);
document.querySelector("#cancelSalesOrderNumberButton").addEventListener("click", closeSalesOrderNumberDialog);
elements.deliveryHandoffForm.addEventListener("submit", confirmDeliveryHandoff);
document.querySelector("#closeDeliveryHandoffButton").addEventListener("click", closeDeliveryHandoff);
document.querySelector("#cancelDeliveryHandoffButton").addEventListener("click", closeDeliveryHandoff);
elements.deliveryFields.driver.addEventListener("change", populateSelectedDriverPhone);
elements.deliveryFields.vehicleNumber.addEventListener("change", populateSelectedVehicleDetails);
elements.collectionConfirmationForm.addEventListener("submit", confirmCollectionAndComplete);
document.querySelector("#closeCollectionConfirmationButton").addEventListener("click", closeCollectionConfirmation);
document.querySelector("#cancelCollectionConfirmationButton").addEventListener("click", closeCollectionConfirmation);
elements.userForm.addEventListener("submit", createUser);
document.querySelector("#closeUserDialogButton").addEventListener("click", closeUserDialog);
document.querySelector("#cancelUserDialogButton").addEventListener("click", closeUserDialog);
elements.userFields.stage.addEventListener("change", () => {
  suggestRoleFromDepartment();
  syncDepartmentAccessWithMain();
});
elements.userFields.admin.addEventListener("change", () => {
  suggestRoleFromDepartment();
  syncDepartmentAccessWithMain();
});
elements.userList.addEventListener("click", handleAdminPasswordReset);
elements.userSearch.addEventListener("input", renderUserList);
elements.passwordForm.addEventListener("submit", changeOwnPassword);
document.querySelector("#closePasswordDialogButton").addEventListener("click", closePasswordDialog);
document.querySelector("#cancelPasswordDialogButton").addEventListener("click", closePasswordDialog);
elements.reportDepartment.addEventListener("change", renderReportFields);
elements.reportFilterDepartment.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportOwnerFilter.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportPeriodFilter.addEventListener("change", () => {
  updateReportDateFilterVisibility();
  renderReportStats();
  renderReports();
});
elements.reportDailyFilter.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportMonthFilter.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportFromFilter.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportToFilter.addEventListener("change", () => { renderReportStats(); renderReports(); });
elements.reportForm.addEventListener("submit", saveReport);
elements.workReportPeriod.addEventListener("change", updateWorkReportPeriodVisibility);
elements.exportDailyWorkButton.addEventListener("click", exportDailyWorkReport);
elements.salesReportPeriod.addEventListener("change", () => { updateSalesReportFilterVisibility(); renderSalesReports(); });
elements.salesReportDate.addEventListener("change", renderSalesReports);
elements.salesReportMonth.addEventListener("change", renderSalesReports);
elements.exportSalesReportButton.addEventListener("click", exportSalesReport);
elements.creditCollectionScope.addEventListener("change", renderCreditCollection);
elements.creditHistorySearch.addEventListener("input", renderCreditCollection);
elements.openManualCreditFormButton.addEventListener("click", openManualCreditForm);
elements.closeManualCreditFormButton.addEventListener("click", closeManualCreditForm);
elements.manualCreditForm.addEventListener("submit", saveManualOldCredit);
elements.creditCollectionList.addEventListener("submit", saveCreditCollectionReceipt);
elements.creditHistoryList.addEventListener("submit", saveCreditCollectionReceipt);
elements.openLedgerFormButton.addEventListener("click", openLedgerForm);
elements.closeLedgerFormButton.addEventListener("click", closeLedgerForm);
elements.ledgerForm.addEventListener("submit", saveLedgerEntry);
elements.ledgerList.addEventListener("click", handleLedgerFileAction);
elements.officialDocumentForm.addEventListener("submit", saveOfficialDocument);
elements.openOfficialDocumentFormButton.addEventListener("click", openOfficialDocumentForm);
elements.officialDocumentSearch.addEventListener("input", renderOfficialDocuments);
elements.resetOfficialDocumentButton.addEventListener("click", resetOfficialDocumentForm);
elements.officialDocumentList.addEventListener("click", handleOfficialDocumentFileAction);
elements.openUpcomingProjectFormButton.addEventListener("click", openUpcomingProjectForm);
elements.openUpcomingSubtaskFormButton.addEventListener("click", openUpcomingSubtaskForm);
elements.upcomingProjectForm.addEventListener("submit", saveUpcomingProject);
elements.upcomingSubtaskForm.addEventListener("submit", saveUpcomingProjectSubtask);
elements.resetUpcomingProjectButton.addEventListener("click", resetUpcomingProjectForm);
elements.resetUpcomingSubtaskButton.addEventListener("click", resetUpcomingSubtaskForm);
elements.upcomingProjectSearch.addEventListener("input", renderUpcomingProjects);
elements.upcomingProjectList.addEventListener("click", handleUpcomingProjectAction);
elements.upcomingProjectFields.stage.addEventListener("change", syncUpcomingProjectStageNote);
elements.openComplaintFormButton.addEventListener("click", openComplaintForm);
elements.openComplaintSubtaskFormButton.addEventListener("click", openComplaintSubtaskForm);
elements.complaintForm.addEventListener("submit", saveComplaint);
elements.complaintSubtaskForm.addEventListener("submit", saveComplaintSubtask);
elements.resetComplaintButton.addEventListener("click", resetComplaintForm);
elements.resetComplaintSubtaskButton.addEventListener("click", resetComplaintSubtaskForm);
elements.complaintSearch.addEventListener("input", renderComplaints);
elements.complaintList.addEventListener("click", handleComplaintAction);
elements.complaintFields.stage.addEventListener("change", syncComplaintStageNote);
elements.openSupplierFormButton.addEventListener("click", openSupplierForm);
elements.closeSupplierFormButton.addEventListener("click", closeSupplierForm);
elements.openProcurementDocumentFormButton.addEventListener("click", openProcurementDocumentForm);
elements.closeProcurementDocumentFormButton.addEventListener("click", closeProcurementDocumentForm);
elements.openOutsourceFormButton.addEventListener("click", openOutsourceForm);
elements.closeOutsourceFormButton.addEventListener("click", closeOutsourceForm);
elements.supplierForm.addEventListener("submit", saveSupplier);
elements.outsourceForm.addEventListener("submit", saveOutsourceRequest);
elements.procurementDocumentForm.addEventListener("submit", saveProcurementDocuments);
elements.procurementFields.batch.addEventListener("change", renderProcurementDocuments);
elements.procurementFields.matchStatus.addEventListener("change", updateProcurementMatchReasonState);
elements.linkedInvoiceSummary.addEventListener("click", handleProformaFileAction);
elements.outsourcingBoard.addEventListener("click", handleProformaFileAction);
elements.outsourceStatusFilter.addEventListener("change", renderOutsourcing);
elements.outsourceSupplierFilter.addEventListener("change", renderOutsourcing);
elements.outsourceFields.batchTarget.addEventListener("change", toggleOutsourceBatchMode);
elements.supplierCreationTabButton.addEventListener("click", () => setOutsourceTab("supplierCreation"));
elements.poCreationTabButton.addEventListener("click", () => setOutsourceTab("poCreation"));
elements.salesOrderPoLinkTabButton.addEventListener("click", () => setOutsourceTab("salesOrderPoLink"));
elements.supplierBatchViewButton.addEventListener("click", () => setOutsourceView("supplier"));
elements.salesOrderOutsourceViewButton.addEventListener("click", () => setOutsourceView("salesOrder"));
elements.catalogueTabButton.addEventListener("click", () => setProductTab("catalogues"));
elements.priceListTabButton.addEventListener("click", () => setProductTab("prices"));
elements.openCatalogueUploadButton.addEventListener("click", openCatalogueDialog);
elements.openPriceUpdateButton.addEventListener("click", openPriceDialog);
document.querySelector("#closeCatalogueDialogButton").addEventListener("click", closeCatalogueDialog);
document.querySelector("#cancelCatalogueDialogButton").addEventListener("click", closeCatalogueDialog);
document.querySelector("#closePriceDialogButton").addEventListener("click", closePriceDialog);
document.querySelector("#cancelPriceDialogButton").addEventListener("click", closePriceDialog);
elements.catalogueForm.addEventListener("submit", saveCatalogue);
elements.priceForm.addEventListener("submit", savePrice);
elements.catalogueSearch.addEventListener("input", renderCatalogues);
elements.catalogueFilterCategory.addEventListener("change", renderCatalogues);
elements.priceSearch.addEventListener("input", renderPrices);
elements.priceFilterCategory.addEventListener("change", renderPrices);
elements.catalogueList.addEventListener("click", handleCatalogueAction);
elements.priceList.addEventListener("click", handlePriceAction);
elements.performanceScope.addEventListener("change", renderPerformance);
elements.staffReviewFilter.addEventListener("change", renderStaffWorkReview);
elements.staffReviewPeriod.addEventListener("change", () => { updateStaffReviewDateFilterVisibility(); renderStaffWorkReview(); });
elements.staffReviewDate.addEventListener("change", renderStaffWorkReview);
elements.staffReviewMonth.addEventListener("change", renderStaffWorkReview);
elements.staffReviewFrom.addEventListener("change", renderStaffWorkReview);
elements.staffReviewTo.addEventListener("change", renderStaffWorkReview);
elements.fieldVisitForm.addEventListener("submit", saveFieldVisit);
elements.fieldFields.type.addEventListener("change", toggleFieldVisitType);
elements.fieldTypeFilter.addEventListener("change", renderFieldVisits);
elements.fieldScheduleFilter.addEventListener("change", renderFieldVisits);
elements.exportFieldVisitsButton.addEventListener("click", exportFieldVisitData);
elements.exportCustomerDatabaseButton.addEventListener("click", exportFieldCustomerDatabase);
document.querySelector("#newFieldVisitButton").addEventListener("click", () => { setActiveView("field"); resetFieldVisitForm(false); elements.fieldVisitForm.scrollIntoView({ behavior: "smooth", block: "start" }); elements.fieldFields.contactName.focus(); });
document.querySelector("#resetFieldVisitButton").addEventListener("click", resetFieldVisitForm);
document.querySelector("#deleteFieldVisitButton").addEventListener("click", deleteFieldVisit);
document.querySelector("#showFieldRemindersButton").addEventListener("click", showFieldReminderDialog);
document.querySelector("#closeFieldReminderButton").addEventListener("click", () => elements.fieldReminderDialog.close());
document.querySelector("#dismissFieldRemindersButton").addEventListener("click", () => elements.fieldReminderDialog.close());
elements.fieldVisitList.addEventListener("click", handleFieldVisitAction);
elements.fieldReminderList.addEventListener("click", handleFieldVisitAction);
elements.notificationStack.addEventListener("click", dismissWorkflowNotification);
elements.messageTargetList.addEventListener("click", selectMessageTarget);
elements.messageBackButton.addEventListener("click", closeMobileMessageConversation);
elements.messageThread.addEventListener("click", handleMessageThreadAction);
elements.messageForm.addEventListener("submit", sendTeamMessage);
elements.dailyJobForm.addEventListener("submit", saveDailyJob);
elements.dailyJobList.addEventListener("click", handleDailyJobAction);
elements.dailyJobStatusFilter.addEventListener("change", renderDailyJobs);
elements.dailyJobOwnerFilter.addEventListener("change", renderDailyJobs);
document.querySelector("#focusDailyJobFormButton").addEventListener("click", () => {
  resetDailyJobForm();
  showDailyJobForm();
});
document.querySelector("#clearDailyJobFormButton").addEventListener("click", hideDailyJobForm);
elements.attendanceForm.addEventListener("submit", saveAttendance);
elements.attendanceFields.date.addEventListener("change", renderAttendance);
elements.attendanceFields.staff.addEventListener("change", loadAttendanceFormForSelection);
elements.attendanceFields.filterDate.addEventListener("change", renderAttendance);
elements.attendanceFields.filterStaff.addEventListener("change", renderAttendance);
elements.attendanceList.addEventListener("change", handleAttendanceRegisterChange);
elements.saveAttendanceRegisterButton.addEventListener("click", saveAttendanceRegister);
elements.exportAttendanceReportButton.addEventListener("click", exportAttendanceMonthlyReport);
document.querySelector("#focusMessageComposerButton").addEventListener("click", () => elements.messageText.focus());
document.querySelector("#closeExperienceToast").addEventListener("click", hideExperienceMessage);
document.querySelector("#closeCelebrationButton").addEventListener("click", hideCelebration);
elements.assistantFab.addEventListener("click", toggleAssistantPanel);
elements.assistantCloseButton.addEventListener("click", closeAssistantPanel);
elements.assistantForm.addEventListener("submit", handleAssistantQuestion);
elements.assistantSuggestions.addEventListener("click", handleAssistantSuggestion);
elements.boardTopScroll.addEventListener("scroll", syncBoardFromTopScroll);
elements.board.addEventListener("scroll", syncTopScrollFromBoard);
window.addEventListener("resize", updateBoardTopScrollWidth);

populateSelects();
registerEasyOpsServiceWorker();
showCorrectScreen();
startNotificationLiveSync();

function loadOrders() {
  const savedOrders = readSavedJson(storageKey, starterOrders);
  let migrated = false;
  const stageNormalized = savedOrders.map((order) => {
    if (order.stage === "itemReceived") {
      migrated = true;
      return {
        ...order,
        stage: "packing",
        assignedTo: "shibu",
        history: [...(order.history || []), "Moved to the new Packing step"]
      };
    }
    if (order.stage === "purchaseOrder" && order.assignedTo === "theertha") {
      migrated = true;
      return {
        ...order,
        assignedTo: "muhammed",
        history: [...(order.history || []), "Purchase order responsibility moved to Procurement"]
      };
    }
    return order;
  });
  const staffNormalized = stageNormalized.map((order) => {
    const assignedTo = migrateStaffId(order.assignedTo);
    const salesmanId = migrateStaffId(order.salesmanId);
    const driverId = migrateStaffId(order.deliveryDetails?.driverId);
    if (assignedTo !== order.assignedTo || salesmanId !== order.salesmanId || driverId !== order.deliveryDetails?.driverId) migrated = true;
    return {
      ...order,
      assignedTo,
      salesmanId,
      deliveryDetails: order.deliveryDetails ? { ...order.deliveryDetails, driverId } : order.deliveryDetails
    };
  });
  const normalized = staffNormalized.map((order) => {
    const assigned = staff.find((person) => person.id === order.assignedTo);
    if (assigned && isSalesStaff(assigned) && ["quotation", "salesOrder"].includes(order.stage) && order.salesmanId !== assigned.id) {
      migrated = true;
      return { ...order, salesmanId: assigned.id };
    }
    if (order.salesmanId) return order;
    migrated = true;
    const assignedSalesman = ["suhal", "zakariya", "ashin", "sandhya", "shalna"].includes(order.assignedTo)
      ? order.assignedTo
      : "suhal";
    return { ...order, salesmanId: assignedSalesman };
  });
  if (migrated) localStorage.setItem(storageKey, JSON.stringify(normalized));
  return normalized;
}

function migrateStaffId(id) {
  if (!id) return id;
  return staffIdMigration[id] || id;
}

function persistOrders() {
  localStorage.setItem(storageKey, JSON.stringify(orders));
}

function loadReports() {
  return readSavedJson(reportStorageKey, []);
}

function persistReports() {
  localStorage.setItem(reportStorageKey, JSON.stringify(reports));
}

function loadDailyJobs() {
  return readSavedJson(dailyJobStorageKey, []);
}

function persistDailyJobs() {
  localStorage.setItem(dailyJobStorageKey, JSON.stringify(dailyJobs));
}

function loadAttendanceRecords() {
  return readSavedJson(attendanceStorageKey, []);
}

function persistAttendanceRecords() {
  localStorage.setItem(attendanceStorageKey, JSON.stringify(attendanceRecords));
}

function loadCreditReceipts() {
  return readSavedJson(creditReceiptStorageKey, []);
}

function persistCreditReceipts() {
  localStorage.setItem(creditReceiptStorageKey, JSON.stringify(creditReceipts.slice(0, 1000)));
}

function loadManualCredits() {
  return readSavedJson(manualCreditStorageKey, []);
}

function persistManualCredits() {
  localStorage.setItem(manualCreditStorageKey, JSON.stringify(manualCredits.slice(0, 1000)));
}

function loadLedgerEntries() {
  return readSavedJson(ledgerStorageKey, []);
}

function persistLedgerEntries() {
  localStorage.setItem(ledgerStorageKey, JSON.stringify(ledgerEntries.slice(0, 500).map(compactLedgerEntry)));
}

function loadOfficialDocuments() {
  return readSavedJson(officialDocumentStorageKey, []);
}

function persistOfficialDocuments() {
  localStorage.setItem(officialDocumentStorageKey, JSON.stringify(officialDocuments.slice(0, 500).map(compactOfficialDocument)));
}

function loadUpcomingProjects() {
  return readSavedJson(upcomingProjectStorageKey, []);
}

function persistUpcomingProjects() {
  localStorage.setItem(upcomingProjectStorageKey, JSON.stringify(upcomingProjects.slice(0, 500).map(compactUpcomingProject)));
}

function loadComplaints() {
  return readSavedJson(complaintStorageKey, []);
}

function persistComplaints() {
  localStorage.setItem(complaintStorageKey, JSON.stringify(complaints.slice(0, 1000).map(compactComplaint)));
}

function compactUpcomingProject(project) {
  return {
    ...project,
    documents: Array.isArray(project.documents) ? project.documents.map(compactUpcomingProjectFileMeta) : []
  };
}

function compactComplaint(complaint) {
  return {
    ...complaint,
    documents: Array.isArray(complaint.documents) ? complaint.documents.map(compactUpcomingProjectFileMeta) : []
  };
}

function compactUpcomingProjectFileMeta(file) {
  return {
    id: file.id || "",
    name: file.name || file.fileName || "supporting-document",
    type: file.type || file.fileType || "application/octet-stream",
    size: file.size || 0,
    uploadedAt: file.uploadedAt || new Date().toISOString(),
    uploadedBy: file.uploadedBy || currentUser?.id || "",
    uploadedByName: file.uploadedByName || currentUser?.name || "",
    stored: Boolean(file.id || file.stored)
  };
}

function compactOfficialDocument(documentRecord) {
  return {
    ...documentRecord,
    file: compactOfficialDocumentFileMeta(documentRecord.file)
  };
}

function compactOfficialDocumentFileMeta(file) {
  if (!file) return null;
  return {
    id: file.id || "",
    name: file.name || file.fileName || "official-document",
    type: file.type || file.fileType || "application/pdf",
    size: file.size || 0,
    stored: Boolean(file.id || file.stored)
  };
}

function compactLedgerEntry(entry) {
  return {
    ...entry,
    cashFile: compactLedgerFileMeta(entry.cashFile),
    bankFile: compactLedgerFileMeta(entry.bankFile),
    salesFile: compactLedgerFileMeta(entry.salesFile),
    purchaseFile: compactLedgerFileMeta(entry.purchaseFile)
  };
}

function compactLedgerFileMeta(file) {
  if (!file) return null;
  if (file.id) {
    return {
      id: file.id,
      name: file.name || file.fileName || "ledger.pdf",
      type: file.type || file.fileType || "application/pdf",
      size: file.size || 0,
      stored: true
    };
  }
  if (file.dataUrl) {
    return {
      name: file.name || "Older ledger PDF",
      type: file.type || "application/pdf",
      size: file.size || 0,
      stored: false,
      legacyDataRemoved: true
    };
  }
  return file;
}

function loadEventLog() {
  return readSavedJson(eventLogStorageKey, []);
}

function persistEventLog() {
  localStorage.setItem(eventLogStorageKey, JSON.stringify(eventLog.slice(0, 500)));
}

function addEventLog(type, message, details = {}) {
  eventLog = [{
    id: `EVT-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    message,
    details,
    actorId: currentUser?.id || "",
    actorName: currentUser?.name || "System",
    createdAt: new Date().toISOString()
  }, ...eventLog];
  persistEventLog();
}

function loadSuppliers() {
  return readSavedJson(supplierStorageKey, starterSuppliers);
}

function persistSuppliers() {
  localStorage.setItem(supplierStorageKey, JSON.stringify(suppliers));
}

function loadOutsourcing() {
  const savedItems = readSavedJson(outsourceStorageKey, []);
  let migrated = false;
  const batches = savedItems.map(normalizeOutsourceBatch).map((batch) => {
    const wasAutoNumbered = batch.status === "waitingItem" &&
      !batch.invoices?.length &&
      Boolean(batch.poNo) &&
      (batch.history || []).some((entry) => entry.startsWith("Auto-created from sales order"));
    if (!wasAutoNumbered) return batch;

    (batch.items || []).forEach((line) => {
      const order = orders.find((item) => item.id === line.orderId);
      if (order?.purchaseOrderNo === batch.poNo) order.purchaseOrderNo = "";
    });
    migrated = true;
    return {
      ...batch,
      poNo: "",
      history: [...(batch.history || []), "Automatic PO placeholder removed for Procurement entry"]
    };
  });
  batches.filter((batch) => batch.status === "received").forEach((batch) => {
    (batch.items || []).forEach((line) => {
      const order = orders.find((item) => item.id === line.orderId);
      if (order?.stage === "purchaseOrder") {
        order.stage = "packing";
        order.assignedTo = "shibu";
        order.history = [...(order.history || []), `Received supplier PO reconciled to Packing`];
        migrated = true;
      }
    });
  });
  if (migrated) {
    localStorage.setItem(outsourceStorageKey, JSON.stringify(batches));
    persistOrders();
  }
  return batches;
}

function persistOutsourcing() {
  localStorage.setItem(outsourceStorageKey, JSON.stringify(outsourcing));
}

function loadFieldVisits() {
  const visits = readSavedJson(fieldVisitStorageKey, starterFieldVisits);
  let migrated = false;
  const normalized = visits.map((visit) => {
    const assignedTo = migrateStaffId(visit.assignedTo);
    const createdBy = migrateStaffId(visit.createdBy);
    if (assignedTo !== visit.assignedTo || createdBy !== visit.createdBy) migrated = true;
    return { ...visit, assignedTo, createdBy };
  });
  if (migrated) localStorage.setItem(fieldVisitStorageKey, JSON.stringify(normalized));
  return normalized;
}

function persistFieldVisits() {
  localStorage.setItem(fieldVisitStorageKey, JSON.stringify(fieldVisits));
}

function loadStaff() {
  const saved = localStorage.getItem(staffStorageKey);
  if (!saved) return defaultStaff;

  let migrated = false;
  let parsedStaff = [];
  try {
    parsedStaff = JSON.parse(saved);
  } catch (error) {
    localStorage.setItem(staffStorageKey, JSON.stringify(defaultStaff));
    return defaultStaff;
  }
  if (!Array.isArray(parsedStaff)) {
    localStorage.setItem(staffStorageKey, JSON.stringify(defaultStaff));
    return defaultStaff;
  }
  const savedStaff = parsedStaff
    .filter((person) => {
      const keep = !retiredStaffIds.has(String(person.id || "").toLowerCase());
      if (!keep) migrated = true;
      return keep;
    })
    .map((person) => {
      const normalized = normalizeStaffStructure(person);
      if (JSON.stringify(normalized) !== JSON.stringify(person)) migrated = true;
      return normalized;
    });

  // When the FastAPI bridge has hydrated users, PostgreSQL is authoritative.
  // Do NOT merge the legacy hard-coded defaultStaff list into the server list:
  // doing so sends users that do not exist in PostgreSQL back to /api/users/sync
  // without passwords and causes the whole save to fail with 422.
  const serverHydrated = sessionStorage.getItem("easyops-server-users-hydrated-v1") === "1";
  if (serverHydrated) {
    if (migrated) localStorage.setItem(staffStorageKey, JSON.stringify(savedStaff));
    return savedStaff;
  }

  const byId = new Map([...defaultStaff, ...savedStaff].map((person) => [person.id, person]));
  const activeStaff = [...byId.values()].filter((person) => !retiredStaffIds.has(person.id));
  if (migrated) localStorage.setItem(staffStorageKey, JSON.stringify(activeStaff));
  return activeStaff;
}

function normalizeStaffStructure(person) {
  const defaultPerson = defaultStaff.find((item) => item.id === person.id);
  if (defaultPerson) {
    const savedAccess = Array.isArray(person.accessDepartments) ? person.accessDepartments : [];
    const defaultAccess = Array.isArray(defaultPerson.accessDepartments) ? defaultPerson.accessDepartments : [];
    const accessDepartments = savedAccess.length <= 1 && defaultAccess.length > savedAccess.length
      ? [...defaultAccess, ...savedAccess]
      : savedAccess;
    return {
      ...person,
      role: defaultPerson.role,
      department: defaultPerson.department,
      stage: defaultPerson.stage,
      admin: defaultPerson.admin || person.admin,
      accessDepartments: normalizeAccessDepartments(accessDepartments, defaultPerson.department, defaultPerson.admin || person.admin),
      menuAccess: normalizeMenuAccess(person.menuAccess, { ...defaultPerson, ...person }),
      accessLabel: person.accessLabel || defaultPerson.accessLabel,
      phone: person.phone || defaultPerson.phone || ""
    };
  }
  if (person.admin) return { ...person, role: "Admin", department: "admin", stage: "all", menuAccess: normalizeMenuAccess(person.menuAccess, { ...person, admin: true }) };
  if (person.role === "Logistics Manager") return { ...person, department: "delivery", stage: "logisticsCheck" };
  if (person.role === "Driver") return { ...person, department: "delivery", stage: "delivery" };
  const legacyRoleMap = {
    "Sales": ["sales", "Salesman"], "Pre Sales": ["sales", "Salesman"], "Sales Order": ["sales", "Salesman"],
    "Procurement": ["purchase", "Purchase Supervisor"], "Purchase": ["purchase", "Purchase Accountant"],
    "Packing": ["packing", "Storekeeper"], "Billing": ["billing", "Billing Accountant"],
    "Delivery": ["delivery", "Driver"], "Field Sales & Marketing": ["sales", "Salesman"]
  };
  const mapped = legacyRoleMap[person.role];
  if (mapped) {
    return {
      ...person,
      department: mapped[0],
      role: mapped[1],
      accessDepartments: normalizeAccessDepartments(person.accessDepartments, mapped[0], person.admin),
      menuAccess: normalizeMenuAccess(person.menuAccess, { ...person, department: mapped[0], role: mapped[1] })
    };
  }
  const department = companyDepartments.find((item) => item.stage === person.stage) || companyDepartments[0];
  const mainDepartment = person.department || department.id;
  return {
    ...person,
    department: mainDepartment,
    role: person.role || department.designations[0],
    accessDepartments: normalizeAccessDepartments(person.accessDepartments, mainDepartment, person.admin),
    menuAccess: normalizeMenuAccess(person.menuAccess, { ...person, department: mainDepartment, role: person.role || department.designations[0] })
  };
}

function normalizeAccessDepartments(accessDepartments, mainDepartment, admin = false) {
  const validIds = companyDepartments.map((department) => department.id);
  if (admin) return [...validIds];
  const selected = Array.isArray(accessDepartments) ? accessDepartments : [];
  return [...new Set([mainDepartment, ...selected].filter((id) => validIds.includes(id)))];
}

function normalizeMenuAccess(menuAccess, person) {
  const validIds = menuAccessItems.map((item) => item.id);
  const selected = Array.isArray(menuAccess) ? menuAccess : getDefaultMenuAccess(person);
  const required = ["dashboard", "changePassword"];
  if (canUseOfficialDocumentsForPerson(person)) required.push("officialDocuments");
  return [...new Set([...selected, ...required].filter((id) => validIds.includes(id)))];
}

function getDefaultMenuAccess(person) {
  if (!person) return [];
  if (person.admin) return menuAccessItems.map((item) => item.id);
  if (isSalesMenuOnlyUser(person)) return [...salesDefaultMenuAccess];
  return menuAccessItems
    .map((item) => item.id)
    .filter((id) => {
      if (id === "reports") return canUseReportsForPerson(person);
      if (id === "officialDocuments") return canUseOfficialDocumentsForPerson(person);
      if (id === "creditCollection") return canUseCreditCollectionForPerson(person);
      if (["upcomingProjects", "performance", "staffReview", "eventLog", "users"].includes(id)) return Boolean(person.admin);
      if (id === "dailyJobs") return canUseDailyJobsForPerson(person);
      return true;
    });
}

function getMenuAccessIds(person) {
  return normalizeMenuAccess(person?.menuAccess, person);
}

function hasMenuAccess(person, menuId) {
  return Boolean(person?.admin) || getMenuAccessIds(person).includes(menuId);
}

function hasSavedMenuAccess(person, menuId) {
  return Array.isArray(person?.menuAccess) && person.menuAccess.includes(menuId);
}

function getAccessDepartmentIds(person) {
  return normalizeAccessDepartments(person?.accessDepartments, person?.department, person?.admin);
}

function hasDepartmentAccess(person, departmentId) {
  if (!person || !departmentId) return false;
  return Boolean(person.admin) || getAccessDepartmentIds(person).includes(departmentId);
}

function getPersonAccessText(person) {
  const departments = getAccessDepartmentIds(person)
    .map((departmentId) => getCompanyDepartment(departmentId).label)
    .join(" ");
  return `${person?.role || ""} ${person?.department || ""} ${departments} ${person?.accessLabel || ""}`.toLowerCase();
}

function persistStaff() {
  localStorage.setItem(staffStorageKey, JSON.stringify(staff));
}

function loadNotifications() {
  return readSavedJson(notificationStorageKey, []);
}

function persistNotifications() {
  localStorage.setItem(notificationStorageKey, JSON.stringify(notifications.slice(0, 200)));
}

function loadTeamMessages() {
  return readSavedJson(messageStorageKey, []);
}

function persistTeamMessages() {
  localStorage.setItem(messageStorageKey, JSON.stringify(teamMessages.slice(-500)));
}

function loadCatalogues() {
  return readSavedJson(catalogueStorageKey, [])
    .map((item) => ({ ...item, category: normalizeProductCategory(item.category) }));
}

function persistCatalogues() {
  localStorage.setItem(catalogueStorageKey, JSON.stringify(catalogues.slice(0, 500)));
}

function openCatalogueFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(catalogueFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(catalogueFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveCatalogueFile(id, file) {
  const db = await openCatalogueFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(catalogueFileStoreName, "readwrite");
    transaction.objectStore(catalogueFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getCatalogueFile(id) {
  const db = await openCatalogueFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(catalogueFileStoreName, "readonly");
    const request = transaction.objectStore(catalogueFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

async function deleteCatalogueFile(id) {
  const db = await openCatalogueFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(catalogueFileStoreName, "readwrite");
    transaction.objectStore(catalogueFileStoreName).delete(id);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

function openProcurementFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(procurementFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(procurementFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveProcurementFile(id, file) {
  const db = await openProcurementFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(procurementFileStoreName, "readwrite");
    transaction.objectStore(procurementFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getProcurementFile(id) {
  const db = await openProcurementFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(procurementFileStoreName, "readonly");
    const request = transaction.objectStore(procurementFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function openSalesInvoiceFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(salesInvoiceFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(salesInvoiceFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveSalesInvoiceFile(id, file) {
  const db = await openSalesInvoiceFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(salesInvoiceFileStoreName, "readwrite");
    transaction.objectStore(salesInvoiceFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/pdf",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getSalesInvoiceFile(id) {
  const db = await openSalesInvoiceFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(salesInvoiceFileStoreName, "readonly");
    const request = transaction.objectStore(salesInvoiceFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function openLedgerFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(ledgerFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(ledgerFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveLedgerFile(id, file) {
  const db = await openLedgerFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(ledgerFileStoreName, "readwrite");
    transaction.objectStore(ledgerFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/pdf",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getLedgerFile(id) {
  const db = await openLedgerFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(ledgerFileStoreName, "readonly");
    const request = transaction.objectStore(ledgerFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function openOfficialDocumentFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(officialDocumentFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(officialDocumentFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveOfficialDocumentFile(id, file) {
  const db = await openOfficialDocumentFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(officialDocumentFileStoreName, "readwrite");
    transaction.objectStore(officialDocumentFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getOfficialDocumentFile(id) {
  const db = await openOfficialDocumentFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(officialDocumentFileStoreName, "readonly");
    const request = transaction.objectStore(officialDocumentFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function openUpcomingProjectFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(upcomingProjectFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(upcomingProjectFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveUpcomingProjectFile(id, file) {
  const db = await openUpcomingProjectFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(upcomingProjectFileStoreName, "readwrite");
    transaction.objectStore(upcomingProjectFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getUpcomingProjectFile(id) {
  const db = await openUpcomingProjectFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(upcomingProjectFileStoreName, "readonly");
    const request = transaction.objectStore(upcomingProjectFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function openComplaintFileDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(complaintFileDbName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(complaintFileStoreName, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveComplaintFile(id, file) {
  const db = await openComplaintFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(complaintFileStoreName, "readwrite");
    transaction.objectStore(complaintFileStoreName).put({
      id,
      file,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      savedAt: new Date().toISOString()
    });
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getComplaintFile(id) {
  const db = await openComplaintFileDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(complaintFileStoreName, "readonly");
    const request = transaction.objectStore(complaintFileStoreName).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
}

function loadPrices() {
  return readSavedJson(priceStorageKey, [])
    .map((item) => ({ ...item, category: normalizeProductCategory(item.category) }));
}

function persistPrices() {
  localStorage.setItem(priceStorageKey, JSON.stringify(prices.slice(0, 1000)));
}

function loadSession() {
  const staffId = sessionStorage.getItem(sessionKey);
  return staff.find((person) => person.id === staffId) || null;
}

function showCorrectScreen() {
  if (currentUser) {
    elements.loginScreen.classList.add("is-hidden");
    elements.appShell.classList.remove("is-hidden");
    elements.easyopsAssistant?.classList.remove("is-hidden");
    elements.activeUserLabel.textContent = `${currentUser.name} - ${currentUser.role}`;
    configureSidebarVisibility();
    if (currentUser.stage !== "all") {
      activeStage = currentUser.stage;
      elements.staffFilter.value = "mine";
    } else if (isSalesStaff(currentUser)) {
      activeStage = "quotation";
      elements.staffFilter.value = "mine";
    } else if (isPurchaseStaff(currentUser)) {
      activeStage = "purchaseOrder";
      elements.staffFilter.value = "all";
    } else {
      activeStage = "quotation";
      elements.staffFilter.value = "all";
    }
    setActiveView(activeView);
    render();
    showWelcomeMessage();
  } else {
    elements.loginScreen.classList.remove("is-hidden");
    elements.appShell.classList.add("is-hidden");
    elements.easyopsAssistant?.classList.add("is-hidden");
    closeAssistantPanel();
    elements.notificationStack.innerHTML = "";
  }
}

function configureSidebarVisibility() {
  const buttons = {
    workflow: elements.workflowViewButton,
    reports: elements.systemViewButton,
    officialDocuments: elements.officialDocumentsViewButton,
    creditCollection: elements.creditCollectionViewButton,
    outsourcing: elements.outsourcingViewButton,
    products: elements.productsViewButton,
    upcomingProjects: elements.upcomingProjectsViewButton,
    complaints: elements.complaintsViewButton,
    performance: elements.performanceViewButton,
    staffReview: elements.staffReviewViewButton,
    field: elements.fieldViewButton,
    messages: elements.messagesViewButton,
    dailyJobs: elements.dailyJobsViewButton,
    attendance: elements.attendanceViewButton,
    profile: elements.profileViewButton,
    eventLog: elements.eventLogViewButton,
    users: elements.manageUsersButton,
    enableNotifications: elements.enableNotificationsButton,
    changePassword: elements.changePasswordButton
  };
  Object.entries(buttons).forEach(([key, button]) => {
    if (!button) return;
    const visible = hasMenuAccess(currentUser, key) &&
      (key !== "reports" || canUseReports()) &&
      (key !== "officialDocuments" || canUseOfficialDocuments()) &&
      (key !== "creditCollection" || canUseCreditCollection()) &&
      (key !== "dailyJobs" || canUseDailyJobs()) &&
      (key !== "upcomingProjects" || hasAdminAccess()) &&
      (key !== "performance" || hasAdminAccess()) &&
      (key !== "eventLog" || hasAdminAccess()) &&
      (key !== "users" || hasAdminAccess());
    button.classList.toggle("is-hidden", !visible);
    button.classList.toggle("is-visible", visible);
  });
  updateNotificationPermissionButton();
}

function updateNotificationPermissionButton() {
  if (!elements.enableNotificationsButton) return;
  const supported = "Notification" in window && "serviceWorker" in navigator;
  const accessAllowed = hasMenuAccess(currentUser, "enableNotifications");
  const alreadyAllowed = supported && Notification.permission === "granted";
  elements.enableNotificationsButton.classList.toggle("is-hidden", !supported || alreadyAllowed || !accessAllowed);
  elements.enableNotificationsButton.classList.toggle("is-visible", supported && !alreadyAllowed && accessAllowed);
  if (supported && Notification.permission === "denied") {
    elements.enableNotificationsButton.textContent = "Notifications Blocked";
    elements.enableNotificationsButton.disabled = true;
  } else {
    elements.enableNotificationsButton.textContent = "Enable Notifications";
    elements.enableNotificationsButton.disabled = false;
  }
}

function isSalesMenuOnlyUser(person) {
  if (!person || person.admin) return false;
  const role = String(person.role || "").toLowerCase();
  const mixedOperationsRole = role.includes("purchase") || role.includes("account") || role.includes("manager") || role.includes("supervisor");
  return person.department === "sales" && !mixedOperationsRole;
}

function canOpenView(view) {
  const menuId = {
    dashboard: "dashboard",
    workflow: "workflow",
    system: "reports",
    officialDocuments: "officialDocuments",
    creditCollection: "creditCollection",
    outsourcing: "outsourcing",
    products: "products",
    upcomingProjects: "upcomingProjects",
    complaints: "complaints",
    performance: "performance",
    field: "field",
    messages: "messages",
    dailyJobs: "dailyJobs",
    attendance: "attendance",
    profile: "profile",
    eventLog: "eventLog"
  }[view];
  if (!menuId) return true;
  return hasMenuAccess(currentUser, menuId);
}

async function login(event) {
  event.preventDefault();
  elements.loginError.textContent = "Signing in...";
  try {
    await window.EasyOpsServer.login(elements.loginStaffId.value.trim(), elements.loginPassword.value);
    window.location.reload();
  } catch (error) {
    elements.loginError.textContent = error.message || "Invalid staff ID or password.";
  }
}

async function logout() {
  await window.EasyOpsServer.logout();
  if (currentUser) sessionStorage.removeItem(`easyops-welcome-${currentUser.id}`);
  sessionStorage.removeItem(sessionKey);
  currentUser = null;
  activeStage = "all";
  activeView = "dashboard";
  showCorrectScreen();
}

function populateSelects() {
  elements.fields.materialCategory.innerHTML = materials.map((material) => `<option>${material}</option>`).join("");
  const productCategoryOptions = productCategories.map((material) => `<option>${material}</option>`).join("");
  elements.catalogueFields.category.innerHTML = productCategoryOptions;
  elements.priceFields.category.innerHTML = productCategoryOptions;
  elements.catalogueFilterCategory.innerHTML = `<option value="all">All categories</option>${productCategoryOptions}`;
  elements.priceFilterCategory.innerHTML = `<option value="all">All categories</option>${productCategoryOptions}`;
  elements.catalogueFields.date.value = getToday();
  elements.priceFields.effectiveDate.value = getToday();
  elements.fields.assignedTo.innerHTML = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`)
    .join("");
  elements.fields.currentStage.innerHTML = boardStages
    .map((stage) => `<option value="${stage.id}">${stage.label}</option>`)
    .join("");
  elements.upcomingProjectFields.owner.innerHTML = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`)
    .join("");
  elements.upcomingSubtaskFields.owner.innerHTML = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`)
    .join("");
  elements.upcomingProjectFields.stage.innerHTML = upcomingProjectStages
    .map((stage) => `<option value="${stage.id}">${stage.label}</option>`)
    .join("");
  refreshUpcomingSubtaskProjectOptions();
  const complaintStaffOptions = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`)
    .join("");
  elements.complaintFields.owner.innerHTML = complaintStaffOptions;
  elements.complaintSubtaskFields.owner.innerHTML = complaintStaffOptions;
  elements.complaintFields.department.innerHTML = companyDepartments
    .map((department) => `<option value="${department.id}">${department.label}</option>`)
    .join("");
  elements.complaintFields.stage.innerHTML = complaintStages
    .map((stage) => `<option value="${stage.id}">${stage.label}</option>`)
    .join("");
  refreshComplaintSubtaskOptions();
  elements.upcomingProjectFields.startDate.value = getToday();
  elements.upcomingProjectFields.targetDate.value = getToday();
  elements.upcomingSubtaskFields.dueDate.value = getToday();
  elements.complaintFields.raisedDate.value = getToday();
  elements.complaintFields.targetDate.value = getToday();
  elements.complaintSubtaskFields.dueDate.value = getToday();
  elements.userFields.stage.innerHTML = companyDepartments
    .map((department) => `<option value="${department.id}">${department.label}</option>`)
    .join("");
  elements.userFields.departmentAccess.innerHTML = companyDepartments
    .map((department) => `
      <label class="access-checkbox">
        <input type="checkbox" value="${department.id}">
        <span>${department.label}</span>
      </label>
    `)
    .join("");
  const reportOptions = reportDepartments
    .map((department) => `<option value="${department.id}">${department.label}</option>`)
    .join("");
  elements.reportDepartment.innerHTML = reportOptions;
  elements.reportFilterDepartment.innerHTML = `<option value="all">All departments</option>${reportOptions}`;
  elements.reportDate.value = getToday();
  elements.workReportDate.value = getToday();
  elements.workReportFrom.value = getToday();
  elements.workReportTo.value = getToday();
  updateWorkReportPeriodVisibility();
  elements.reportDailyFilter.value = getToday();
  elements.reportMonthFilter.value = getToday().slice(0, 7);
  elements.reportPeriodFilter.value = "daily";
  elements.salesReportDate.value = getToday();
  elements.salesReportMonth.value = getToday().slice(0, 7);
  elements.ledgerFields.date.value = getToday();
  updateSalesReportFilterVisibility();
  updateReportDateFilterVisibility();
  setDefaultReportDepartment();
  renderReportFields();
  const materialOptions = materials.map((material) => `<option>${material}</option>`).join("");
  elements.supplierFields.category.innerHTML = materialOptions;
  elements.outsourceFields.category.innerHTML = materialOptions;
  elements.outsourceStatusFilter.innerHTML = `<option value="all">All statuses</option>${
    outsourceStatuses.map((status) => `<option value="${status.id}">${status.label}</option>`).join("")
  }`;
  populateSupplierSelects();
  populateOutsourceOrderSelect();
  populateOutsourceBatchSelect();
  populateProcurementBatchSelect();
  populateDeliveryDrivers();
  populateDeliveryVehicles();
  populateMessageOrderSelect();
  elements.fieldFields.assignedTo.innerHTML = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`).join("");
  elements.dailyJobFields.assignedTo.innerHTML = staff
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`).join("");
  const activeStaffOptions = staff
    .filter((person) => person.active !== false)
    .map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`)
    .join("");
  elements.attendanceFields.staff.innerHTML = activeStaffOptions;
  elements.attendanceFields.filterStaff.innerHTML = `<option value="all">All staff</option>${activeStaffOptions}`;
  elements.staffReviewFilter.innerHTML = activeStaffOptions;
  elements.staffReviewFilter.value = currentUser?.id || staff.find((person) => person.active !== false)?.id || "";
  elements.staffReviewPeriod.value = "all";
  elements.staffReviewDate.value = getToday();
  elements.staffReviewMonth.value = getToday().slice(0, 7);
  elements.staffReviewFrom.value = getToday();
  elements.staffReviewTo.value = getToday();
  updateStaffReviewDateFilterVisibility();
  elements.attendanceFields.date.value = getToday();
  elements.attendanceFields.filterDate.value = getToday();
  elements.attendanceFields.reportMonth.value = getToday().slice(0, 7);
  resetFieldVisitForm();
  resetDailyJobForm();
}

function render() {
  const filteredOrders = getFilteredOrders();
  renderStages();
  renderFeatureDashboard();
  renderStats();
  renderFocus();
  renderDashboardPerformance();
  renderSalesDashboard();
  renderBoard(filteredOrders);
  renderReportStats();
  renderCollectionSummary();
  renderReports();
  renderSalesReports();
  renderCreditCollection();
  renderSupplierList();
  populateOutsourceBatchSelect();
  populateProcurementBatchSelect();
  renderOutsourceStats();
  renderOutsourcing();
  renderProcurementDocuments();
  setOutsourceTab(activeOutsourceTab);
  renderProductLibrary();
  renderUpcomingProjects();
  renderComplaints();
  renderPerformance();
  renderStaffWorkReview();
  renderFieldStages();
  renderFieldVisits();
  renderDailyJobs();
  renderAttendance();
  renderProfile();
  renderEventLog();
  renderWorkflowNotifications();
  renderTeamMessages();
  maybeCelebrateMilestone();
  maybeShowFieldReminders();
  elements.viewTitle.textContent = stages.find((stage) => stage.id === activeStage).label;
}

function getFeatureDashboardItems() {
  return [
    { id: "workflow", title: "Workflow", view: "workflow", accent: "blue", note: "Quotation to delivery tickets" },
    { id: "reports", title: "Reports", view: "system", accent: "teal", note: "Sales, ledgers and uploaded reports" },
    { id: "creditCollection", title: "Credit Collection", view: "creditCollection", accent: "coral", note: "Outstanding and cleared credits" },
    { id: "outsourcing", title: "Outsourcing", view: "outsourcing", accent: "purple", note: "Supplier PO and received items" },
    { id: "upcomingProjects", title: "Upcoming Projects", view: "upcomingProjects", accent: "cyan", note: "Admin project route maps" },
    { id: "complaints", title: "Complaint Register", view: "complaints", accent: "red", note: "Complaint route map and subtasks" },
    { id: "performance", title: "Performance", view: "performance", accent: "magenta", note: "Staff score and activity" },
    { id: "staffReview", title: "Staff Work Review", view: "staffReview", accent: "blue", note: "Pending and completed work by staff" },
    { id: "field", title: "Field Sales & Marketing", view: "field", accent: "green", note: "Visits, leads and follow-ups" },
    { id: "messages", title: "Team Messages", view: "messages", accent: "cyan", note: "Internal work communication" },
    { id: "dailyJobs", title: "Daily Jobs", view: "dailyJobs", accent: "amber", note: "Daily and recurring tasks" },
    { id: "attendance", title: "Attendance", view: "attendance", accent: "teal", note: "Attendance register and monthly report" }
  ].filter((item) => canShowFeatureDashboardItem(item.id));
}

function canShowFeatureDashboardItem(id) {
  if (id === "dashboard") return false;
  if (!hasMenuAccess(currentUser, id)) return false;
  if (id === "reports") return canUseReports();
  if (id === "officialDocuments") return canUseOfficialDocuments();
  if (id === "creditCollection") return canUseCreditCollection();
  if (id === "dailyJobs") return canUseDailyJobs();
  if (["upcomingProjects", "performance", "staffReview", "eventLog", "users"].includes(id)) return hasAdminAccess();
  if (id === "enableNotifications") return "Notification" in window && "serviceWorker" in navigator;
  return true;
}

function renderFeatureDashboard() {
  if (!elements.featureDashboardGrid || !currentUser) return;
  elements.dashboardWelcomeLine.textContent = `${currentUser.name}, choose a feature to continue.`;
  const items = getFeatureDashboardItems();
  elements.featureDashboardGrid.innerHTML = items.map((item) => {
    const counts = getFeatureDashboardCounts(item.id);
    return `
      <button class="feature-tile accent-${escapeHtml(item.accent)}" type="button" data-feature-id="${escapeHtml(item.id)}" data-feature-view="${escapeHtml(item.view || "")}" data-feature-action="${escapeHtml(item.action || "")}">
        <span class="feature-tile-kicker">${escapeHtml(item.title)}</span>
        <strong>${escapeHtml(String(counts.pending))}</strong>
        <span class="feature-tile-label">Pending</span>
        <div class="feature-tile-footer">
          <span>${escapeHtml(String(counts.completed))} completed</span>
          <small>${escapeHtml(item.note)}</small>
        </div>
      </button>`;
  }).join("");
}

function handleFeatureDashboardClick(event) {
  const tile = event.target.closest("[data-feature-id]");
  if (!tile) return;
  const action = tile.dataset.featureAction;
  if (action === "users") {
    openUserDialog();
    return;
  }
  if (action === "notifications") {
    requestBrowserNotificationPermission();
    return;
  }
  if (action === "password") {
    openPasswordDialog();
    return;
  }
  const view = tile.dataset.featureView;
  if (view) setActiveView(view);
}

function reloadToDashboard() {
  activeView = "dashboard";
  sessionStorage.setItem(sessionKey, currentUser?.id || "");
  window.location.reload();
}

function getFeatureDashboardCounts(id) {
  const visibleOrders = getDashboardOrders();
  if (id === "workflow") {
    return {
      pending: visibleOrders.filter((order) => !["completed", "cancelled"].includes(order.stage)).length,
      completed: visibleOrders.filter((order) => order.stage === "completed").length
    };
  }
  if (id === "reports") {
    const visibleReports = getDashboardReports();
    return { pending: canUseReports() && !visibleReports.some((report) => report.reportDate === getToday()) ? 1 : 0, completed: visibleReports.length };
  }
  if (id === "officialDocuments") {
    const allowed = getDashboardOfficialDocuments();
    return {
      pending: allowed.filter((item) => getOfficialDocumentDaysLeft(item) <= 20).length,
      completed: allowed.filter((item) => getOfficialDocumentDaysLeft(item) > 20).length
    };
  }
  if (id === "creditCollection") {
    const rows = getDashboardCreditRows();
    return {
      pending: rows.filter((row) => row.outstanding > 0 || row.pendingVerification > 0).length,
      completed: rows.filter((row) => row.outstanding <= 0 && row.pendingVerification <= 0).length
    };
  }
  if (id === "outsourcing") {
    const rows = getDashboardOutsourcing();
    return { pending: rows.filter((item) => item.status !== "received").length, completed: rows.filter((item) => item.status === "received").length };
  }
  if (id === "products") return { pending: getPriceRevisionPendingCount(), completed: catalogues.length + prices.length };
  if (id === "upcomingProjects") return { pending: upcomingProjects.filter((item) => item.status !== "completed").length, completed: upcomingProjects.filter((item) => item.status === "completed").length };
  if (id === "complaints") {
    const rows = getVisibleComplaints();
    return { pending: rows.filter((item) => item.status !== "closed").length, completed: rows.filter((item) => item.status === "closed").length };
  }
  if (id === "performance") {
    const rows = getPerformanceRows();
    return { pending: rows.reduce((sum, row) => sum + row.activeAssignments, 0), completed: rows.reduce((sum, row) => sum + row.completedTickets, 0) };
  }
  if (id === "staffReview") {
    const active = orders.filter((order) => !["completed", "cancelled"].includes(order.stage)).length + dailyJobs.filter((job) => job.status !== "completed").length + complaints.filter((item) => item.status !== "closed").length;
    const done = orders.filter((order) => order.stage === "completed").length + dailyJobs.filter((job) => job.status === "completed").length + complaints.filter((item) => item.status === "closed").length;
    return { pending: active, completed: done };
  }
  if (id === "field") {
    const rows = getDashboardFieldVisits();
    return { pending: rows.filter((visit) => visit.status !== "completed").length, completed: rows.filter((visit) => visit.status === "completed").length };
  }
  if (id === "messages") {
    const visibleMessages = getVisibleDashboardMessages();
    return { pending: visibleMessages.filter((message) => !(message.readBy || []).includes(currentUser.id)).length, completed: visibleMessages.filter((message) => (message.readBy || []).includes(currentUser.id)).length };
  }
  if (id === "dailyJobs") {
    const rows = getDashboardDailyJobs();
    return { pending: rows.filter((job) => job.status !== "completed").length, completed: rows.filter((job) => job.status === "completed").length };
  }
  if (id === "attendance") {
    const todayRecords = attendanceRecords.filter((record) => record.date === getToday() && (hasAdminAccess() || record.staffId === currentUser.id));
    return { pending: todayRecords.length ? 0 : 1, completed: todayRecords.length };
  }
  if (id === "profile") return { pending: 0, completed: 1 };
  if (id === "eventLog") return { pending: 0, completed: eventLog.length };
  if (id === "users") return { pending: staff.filter((person) => person.active === false).length, completed: staff.filter((person) => person.active !== false).length };
  if (id === "enableNotifications") return { pending: Notification.permission === "granted" ? 0 : 1, completed: Notification.permission === "granted" ? 1 : 0 };
  if (id === "changePassword") return { pending: 0, completed: 1 };
  return { pending: 0, completed: 0 };
}

function getDashboardOrders() {
  if (hasAdminAccess()) return orders;
  return orders.filter((order) =>
    order.assignedTo === currentUser.id ||
    order.createdBy === currentUser.id ||
    getResponsibleSalesmanId(order) === currentUser.id ||
    hasDepartmentAccess(currentUser, getDepartmentForOrderStage(order.stage))
  );
}

function getDepartmentForOrderStage(stageId) {
  if (["quotation", "salesOrder"].includes(stageId)) return "sales";
  if (stageId === "purchaseOrder") return "purchase";
  if (stageId === "packing") return "packing";
  if (stageId === "billing") return "billing";
  if (["logisticsCheck", "delivery", "completed"].includes(stageId)) return "delivery";
  return "";
}

function getDashboardReports() {
  if (hasAdminAccess()) return reports;
  return reports.filter((report) => report.submittedBy === currentUser.id);
}

function getDashboardOfficialDocuments() {
  return canUseOfficialDocuments() ? officialDocuments : [];
}

function getDashboardCreditRows() {
  const rows = getCreditCollectionRows();
  if (hasAdminAccess() || isAccountsStaff(currentUser)) return rows;
  return rows.filter((row) => row.salesmanId === currentUser.id);
}

function getDashboardOutsourcing() {
  if (hasAdminAccess() || isPurchaseStaff(currentUser)) return outsourcing;
  return outsourcing.filter((batch) => (batch.items || []).some((item) => {
    const order = orders.find((orderItem) => orderItem.id === item.orderId);
    return order && getResponsibleSalesmanId(order) === currentUser.id;
  }));
}

function getPriceRevisionPendingCount() {
  const today = new Date();
  const isFriday = today.getDay() === 5;
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const updatedThisWeek = prices.some((price) => {
    const date = new Date(price.effectiveDate || price.updatedAt || price.createdAt || "");
    return !Number.isNaN(date.getTime()) && date >= weekStart;
  });
  return isFriday && !updatedThisWeek ? 1 : 0;
}

function getDashboardFieldVisits() {
  if (hasAdminAccess()) return fieldVisits;
  return fieldVisits.filter((visit) => visit.assignedTo === currentUser.id || visit.createdBy === currentUser.id);
}

function getVisibleDashboardMessages() {
  return teamMessages.filter((message) =>
    String(message.target || "").startsWith("channel:") ||
    message.target === `staff:${currentUser.id}` ||
    message.senderId === currentUser.id
  );
}

function getDashboardDailyJobs() {
  if (hasAdminAccess() || isAccountsStaff(currentUser)) return dailyJobs;
  return dailyJobs.filter((job) => job.assignedTo === currentUser.id || job.createdBy === currentUser.id);
}

function setActiveView(view) {
  if (!canOpenView(view)) view = "dashboard";
  if (view === "system" && !canUseReports()) view = "dashboard";
  if (view === "officialDocuments" && !canUseOfficialDocuments()) view = "dashboard";
  if (view === "creditCollection" && !canUseCreditCollection()) view = "dashboard";
  if (["upcomingProjects", "performance", "staffReview", "eventLog"].includes(view) && !hasAdminAccess()) view = "dashboard";
  if (view === "dailyJobs" && !canUseDailyJobs()) view = "dashboard";
  activeView = view;
  closeMobileMenu();
  if (view !== "messages") closeMobileMessageConversation();
  if (view === "messages" && currentUser) markActiveConversationRead();
  elements.backDashboardButton.classList.toggle("is-hidden", view === "dashboard");
  elements.dashboardView.classList.toggle("is-hidden", view !== "dashboard");
  elements.workflowView.classList.toggle("is-hidden", view !== "workflow");
  elements.systemView.classList.toggle("is-hidden", view !== "system");
  elements.officialDocumentsView.classList.toggle("is-hidden", view !== "officialDocuments");
  elements.creditCollectionView.classList.toggle("is-hidden", view !== "creditCollection");
  elements.outsourcingView.classList.toggle("is-hidden", view !== "outsourcing");
  elements.productsView.classList.toggle("is-hidden", view !== "products");
  elements.upcomingProjectsView.classList.toggle("is-hidden", view !== "upcomingProjects" || !hasAdminAccess());
  elements.complaintsView.classList.toggle("is-hidden", view !== "complaints");
  elements.performanceView.classList.toggle("is-hidden", view !== "performance" || !hasAdminAccess());
  elements.staffReviewView.classList.toggle("is-hidden", view !== "staffReview" || !hasAdminAccess());
  elements.fieldView.classList.toggle("is-hidden", view !== "field");
  elements.messagesView.classList.toggle("is-hidden", view !== "messages");
  elements.dailyJobsView.classList.toggle("is-hidden", view !== "dailyJobs" || !canUseDailyJobs());
  elements.attendanceView.classList.toggle("is-hidden", view !== "attendance");
  elements.profileView.classList.toggle("is-hidden", view !== "profile");
  elements.eventLogView.classList.toggle("is-hidden", view !== "eventLog" || !hasAdminAccess());
  elements.workflowViewButton.classList.toggle("active", view === "workflow");
  elements.systemViewButton.classList.toggle("active", view === "system");
  elements.officialDocumentsViewButton.classList.toggle("active", view === "officialDocuments");
  elements.creditCollectionViewButton.classList.toggle("active", view === "creditCollection");
  elements.outsourcingViewButton.classList.toggle("active", view === "outsourcing");
  elements.productsViewButton.classList.toggle("active", view === "products");
  elements.upcomingProjectsViewButton.classList.toggle("active", view === "upcomingProjects" && hasAdminAccess());
  elements.complaintsViewButton.classList.toggle("active", view === "complaints");
  elements.performanceViewButton.classList.toggle("active", view === "performance" && hasAdminAccess());
  elements.staffReviewViewButton.classList.toggle("active", view === "staffReview" && hasAdminAccess());
  elements.fieldViewButton.classList.toggle("active", view === "field");
  elements.messagesViewButton.classList.toggle("active", view === "messages");
  elements.dailyJobsViewButton.classList.toggle("active", view === "dailyJobs" && canUseDailyJobs());
  elements.attendanceViewButton.classList.toggle("active", view === "attendance");
  elements.profileViewButton.classList.toggle("active", view === "profile");
  elements.eventLogViewButton.classList.toggle("active", view === "eventLog");
  if (view === "dashboard") renderFeatureDashboard();
  if (view === "messages") renderTeamMessages();
  if (view === "dailyJobs" && canUseDailyJobs()) renderDailyJobs();
  if (view === "attendance") renderAttendance();
  if (view === "profile") renderProfile();
  if (view === "system" && canUseReports()) renderSalesReports();
  if (view === "officialDocuments" && canUseOfficialDocuments()) renderOfficialDocuments();
  if (view === "creditCollection" && canUseCreditCollection()) renderCreditCollection();
  if (view === "upcomingProjects" && hasAdminAccess()) renderUpcomingProjects();
  if (view === "complaints") renderComplaints();
  if (view === "performance" && hasAdminAccess()) renderPerformance();
  if (view === "staffReview" && hasAdminAccess()) renderStaffWorkReview();
  if (view === "eventLog" && hasAdminAccess()) renderEventLog();
}

function toggleMobileMenu() {
  const open = document.body.classList.toggle("mobile-menu-open");
  elements.mobileMenuButton.setAttribute("aria-expanded", String(open));
  elements.mobileMenuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

function closeMobileMenu() {
  document.body.classList.remove("mobile-menu-open");
  elements.mobileMenuButton.setAttribute("aria-expanded", "false");
  elements.mobileMenuButton.setAttribute("aria-label", "Open menu");
}

function populateMessageOrderSelect() {
  const selected = elements.messageOrder.value;
  elements.messageOrder.innerHTML = '<option value="">No linked ticket</option>' + orders
    .filter((order) => !["cancelled"].includes(order.stage))
    .map((order) => `<option value="${order.id}">${escapeHtml(order.salesOrderNo || order.quotationNo || order.id)} - ${escapeHtml(order.customerName)}</option>`)
    .join("");
  if (orders.some((order) => order.id === selected)) elements.messageOrder.value = selected;
}

function renderTeamMessages() {
  if (!currentUser) return;
  const unread = teamMessages.filter((message) =>
    message.senderId !== currentUser.id &&
    !(message.readBy || []).includes(currentUser.id) &&
    (message.targetType === "channel" || message.recipientId === currentUser.id)
  );
  elements.statUnreadMessages.textContent = unread.length;
  elements.statMessagesToday.textContent = teamMessages.filter((message) => message.createdAt.slice(0, 10) === getToday()).length;
  elements.statLinkedMessages.textContent = teamMessages.filter((message) => message.orderId).length;
  elements.statTeamChannels.textContent = teamChannels.length;
  elements.messageNavUnreadCount.textContent = `${unread.length} unread`;

  const channelButtons = teamChannels.map((channel) => renderMessageTargetButton(
    `channel:${channel.id}`, channel.label, countUnreadForMessageTarget(`channel:${channel.id}`)
  )).join("");
  const directButtons = staff.filter((person) => person.id !== currentUser.id && person.active !== false)
    .map((person) => renderMessageTargetButton(
      `direct:${person.id}`, `${person.name} - ${person.role}`, countUnreadForMessageTarget(`direct:${person.id}`)
    )).join("");
  elements.messageTargetList.innerHTML = `
    ${channelButtons}
    <div class="message-section-label">Direct messages</div>
    ${directButtons || '<div class="empty-column">No other staff users</div>'}
  `;

  const [type, targetId] = activeMessageTarget.split(":");
  if (type === "channel") {
    elements.messageConversationType.textContent = "Team channel";
    elements.messageConversationTitle.textContent = teamChannels.find((channel) => channel.id === targetId)?.label || "Company General";
  } else {
    const person = staff.find((item) => item.id === targetId);
    elements.messageConversationType.textContent = "Direct message";
    elements.messageConversationTitle.textContent = person ? `${person.name} - ${person.role}` : "Staff conversation";
  }

  const conversation = teamMessages.filter(messageMatchesActiveTarget)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  elements.messageThread.innerHTML = conversation.length
    ? conversation.map(renderTeamMessage).join("")
    : '<div class="empty-column">No messages yet. Start the conversation.</div>';
  elements.messageThread.scrollTop = elements.messageThread.scrollHeight;
  notifyUnreadTeamMessages();
}

function renderMessageTargetButton(target, label, unread) {
  const [type, targetId] = target.split(":");
  const person = type === "direct" ? staff.find((item) => item.id === targetId) : null;
  const avatarLabel = person ? getAvatarInitials(person.name) : "EO";
  const avatarStyle = getAvatarStyle(person?.name || label);
  const subtitle = person ? [person.role, person.phone].filter(Boolean).join(" - ") : "Team channel";
  return `
    <button class="message-target-button${activeMessageTarget === target ? " active" : ""}" type="button" data-message-target="${target}">
      <span class="message-avatar" style="${avatarStyle}">${escapeHtml(avatarLabel)}</span>
      <span class="message-target-copy">
        <strong>${escapeHtml(person?.name || label)}</strong>
        <small>${escapeHtml(subtitle)}</small>
      </span>
      ${unread ? `<span class="stage-count">${unread}</span>` : ""}
    </button>`;
}

function countUnreadForMessageTarget(target) {
  return teamMessages.filter((message) =>
    message.senderId !== currentUser.id &&
    !(message.readBy || []).includes(currentUser.id) &&
    messageMatchesTarget(message, target)
  ).length;
}

function messageMatchesActiveTarget(message) {
  return messageMatchesTarget(message, activeMessageTarget);
}

function messageMatchesTarget(message, target) {
  const [type, targetId] = target.split(":");
  if (type === "channel") return message.targetType === "channel" && message.targetId === targetId;
  if (message.targetType !== "direct") return false;
  return (message.senderId === currentUser.id && message.recipientId === targetId) ||
    (message.senderId === targetId && message.recipientId === currentUser.id);
}

function renderTeamMessage(message) {
  const sender = staff.find((person) => person.id === message.senderId);
  const order = orders.find((item) => item.id === message.orderId);
  const mine = message.senderId === currentUser.id;
  const attachment = message.attachment?.dataUrl
    ? `<a class="report-link" href="${message.attachment.dataUrl}" download="${escapeHtml(message.attachment.name)}">${escapeHtml(message.attachment.name)}</a>`
    : "";
  return `
    <article class="team-message${mine ? " mine" : ""}">
      ${mine ? "" : `<span class="message-avatar" style="${getAvatarStyle(sender?.name || message.senderName || "Staff")}">${escapeHtml(getAvatarInitials(sender?.name || message.senderName || "Staff"))}</span>`}
      <div class="team-message-bubble">
        <header><strong>${escapeHtml(sender?.name || message.senderName || "Staff")}</strong><span>${formatMessageTime(message.createdAt)}</span></header>
        <div class="team-message-body">${escapeHtml(message.text)}</div>
        ${(order || attachment) ? `<div class="message-link-row">
          ${order ? `<button class="ghost-button" type="button" data-message-order-id="${order.id}">${escapeHtml(order.salesOrderNo || order.quotationNo || order.id)} - ${escapeHtml(order.customerName)}</button>` : ""}
          ${attachment}
        </div>` : ""}
      </div>
      ${mine ? `<span class="message-avatar" style="${getAvatarStyle(currentUser.name)}">${escapeHtml(getAvatarInitials(currentUser.name))}</span>` : ""}
    </article>`;
}

function getAvatarInitials(name) {
  const parts = String(name || "EO").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "EO";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts.at(-1)[0]}`.toUpperCase();
}

function getAvatarStyle(name) {
  const palettes = [
    ["#0f8a83", "#22c7b8"],
    ["#2d6cdf", "#00a3ff"],
    ["#7c3aed", "#13c2c2"],
    ["#0f5f9a", "#18b7a7"],
    ["#d97706", "#f97316"],
    ["#be185d", "#7c3aed"],
    ["#047857", "#84cc16"],
    ["#1d4ed8", "#06b6d4"]
  ];
  const source = String(name || "EasyOps");
  const hash = [...source].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  const [start, end] = palettes[hash % palettes.length];
  return `--avatar-bg: linear-gradient(135deg, ${start}, ${end});`;
}

function selectMessageTarget(event) {
  const button = event.target.closest("button[data-message-target]");
  if (!button) return;
  activeMessageTarget = button.dataset.messageTarget;
  openMobileMessageConversation();
  markActiveConversationRead();
  renderTeamMessages();
}

function openMobileMessageConversation() {
  elements.messagesView.classList.add("mobile-chat-open");
}

function closeMobileMessageConversation() {
  elements.messagesView.classList.remove("mobile-chat-open");
}

function markActiveConversationRead() {
  let changed = false;
  teamMessages.forEach((message) => {
    if (messageMatchesActiveTarget(message) && message.senderId !== currentUser.id && !(message.readBy || []).includes(currentUser.id)) {
      message.readBy = [...(message.readBy || []), currentUser.id];
      changed = true;
    }
  });
  if (changed) persistTeamMessages();
}

async function sendTeamMessage(event) {
  event.preventDefault();
  const file = elements.messageFile.files[0];
  if (file && file.size > 1500000) {
    elements.messageFormStatus.textContent = "Please attach a file below 1.5 MB in this local version.";
    elements.messageFormStatus.classList.add("is-error");
    return;
  }
  const [targetType, targetId] = activeMessageTarget.split(":");
  const message = {
    id: `MSG-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    targetType,
    targetId: targetType === "channel" ? targetId : "",
    recipientId: targetType === "direct" ? targetId : "",
    senderId: currentUser.id,
    senderName: currentUser.name,
    text: elements.messageText.value.trim(),
    orderId: elements.messageOrder.value,
    attachment: file ? await readReportFile(file) : null,
    createdAt: new Date().toISOString(),
    readBy: [currentUser.id]
  };
  teamMessages = [...teamMessages, message];
  persistTeamMessages();
  elements.messageForm.reset();
  elements.messageFormStatus.textContent = "Message sent.";
  elements.messageFormStatus.classList.remove("is-error");
  populateMessageOrderSelect();
  renderTeamMessages();
  showExperienceMessage("Message sent", elements.messageConversationTitle.textContent, "Your work update is now available to the team.");
}

function handleMessageThreadAction(event) {
  const button = event.target.closest("button[data-message-order-id]");
  if (!button) return;
  setActiveView("workflow");
  openOrderDialog(button.dataset.messageOrderId);
}

function formatMessageTime(value) {
  return new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

function renderStages() {
  elements.stageList.innerHTML = processStages
    .map((stage) => {
      const activeClass = stage.id === activeStage ? " active" : "";
      return `
        <button class="stage-button${activeClass}" type="button" data-stage="${stage.id}">
          <span>${stage.short}</span>
        </button>
      `;
    })
    .join("");

  elements.stageList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeStage = button.dataset.stage;
      render();
      scrollWorkflowTicketsIntoView();
    });
  });
}

function renderFieldStages() {
  if (!elements.fieldStageList) return;
  elements.fieldStageList.innerHTML = fieldStages
    .map((stage) => `
      <button class="stage-button${stage.id === activeFieldStage ? " active" : ""}" type="button" data-field-stage="${stage.id}">
        <span>${stage.short}</span>
      </button>
    `)
    .join("");

  elements.fieldStageList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeFieldStage = button.dataset.fieldStage;
      renderFieldVisits();
      scrollFieldVisitsIntoView();
    });
  });
}

function scrollWorkflowTicketsIntoView() {
  requestAnimationFrame(() => {
    const topScrollVisible = elements.boardTopScroll && getComputedStyle(elements.boardTopScroll).display !== "none";
    const target = topScrollVisible ? elements.boardTopScroll : elements.board;
    if (!target) return;
    const offset = window.matchMedia("(max-width: 680px)").matches ? 92 : 18;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  });
}

function scrollFieldVisitsIntoView() {
  requestAnimationFrame(() => {
    if (!elements.fieldVisitList) return;
    elements.fieldVisitList.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderStats() {
  elements.statQuotation.textContent = countStage("quotation");
  elements.statSalesOrder.textContent = countStage("salesOrder") + countStage("purchaseOrder") + countStage("packing");
  elements.statBilling.textContent = countStage("logisticsCheck") + countStage("billing");
  elements.statDelivery.textContent = countStage("delivery");
}

function renderDashboardPerformance() {
  const row = getPerformanceRows().find((item) => item.staff.id === currentUser.id);
  const totals = row || {
    completedTickets: 0,
    workflowCompleted: 0,
    activeAssignments: 0,
    reportSubmissions: 0,
    orderActivity: 0,
    outsourceActions: 0,
    fieldActions: 0,
    fieldCompleted: 0,
    complaintCompleted: 0,
    complaintSubtasksCompleted: 0,
    complaintActivity: 0,
    dailyCompleted: 0,
    dailySubtasksCompleted: 0,
    creditCollected: 0,
    overdueDailyJobs: 0,
    score: 0
  };

  const activityScore = totals.orderActivity * 5 + totals.outsourceActions * 8 + totals.fieldActions * 6 + (totals.dailyJobActivity || 0) * 2 + (totals.complaintActivity || 0) * 5;
  const segments = [
    { label: "Completed", count: totals.completedTickets, value: totals.workflowCompleted * 25 + totals.fieldCompleted * 10, color: "#0f8a83" },
    { label: "Complaints", count: (totals.complaintCompleted || 0) + (totals.complaintSubtasksCompleted || 0), value: (totals.complaintCompleted || 0) * 14 + (totals.complaintSubtasksCompleted || 0) * 4, color: "#d64a4a" },
    { label: "Daily work", count: totals.dailyCompleted + totals.dailySubtasksCompleted, value: totals.dailyCompleted * 12 + totals.dailySubtasksCompleted * 3, color: "#14b8a6" },
    { label: "Active work", count: totals.activeAssignments, value: totals.activeAssignments * 3, color: "#2d6cdf" },
    { label: "Credit", count: formatCurrency(totals.creditCollected), value: Math.floor(totals.creditCollected / 1000), color: "#c78522" },
    { label: "Activity", count: totals.orderActivity + totals.outsourceActions + totals.fieldActions + (totals.complaintActivity || 0), value: activityScore, color: "#7c5cc4" }
  ];
  const chartTotal = segments.reduce((sum, segment) => sum + segment.value, 0);

  elements.dashboardPerformanceKicker.textContent = "Individual performance";
  elements.dashboardPerformanceTitle.textContent = `${currentUser.name} score overview`;
  elements.dashboardPerformanceNote.textContent = "Completed workflow, complaints, daily jobs, subtasks, credit collection, and activity from this staff account.";
  elements.dashboardPerformanceTotal.textContent = totals.score;
  elements.dashboardPerformancePie.setAttribute("aria-label", `${elements.dashboardPerformanceTitle.textContent}: total score ${totals.score}`);

  if (!chartTotal) {
    elements.dashboardPerformancePie.style.background = "#e7eef3";
  } else {
    let cursor = 0;
    const gradientStops = segments
      .filter((segment) => segment.value > 0)
      .map((segment) => {
        const start = cursor;
        const end = cursor + (segment.value / chartTotal) * 100;
        cursor = end;
        return `${segment.color} ${start}% ${end}%`;
      })
      .join(", ");
    elements.dashboardPerformancePie.style.background = `conic-gradient(${gradientStops})`;
  }

  elements.dashboardPerformanceLegend.innerHTML = segments.map((segment) => `
    <div class="performance-pie-key">
      <i style="background: ${segment.color}"></i>
      <span>${segment.label}</span>
      <strong>${segment.count}</strong>
    </div>
  `).join("");
}

function renderSalesDashboard() {
  const records = getSalesInvoiceRecords(currentUser.id);
  const currentMonth = localMonthKey();
  const monthlyTotal = records
    .filter((record) => record.monthKey === currentMonth)
    .reduce((sum, record) => sum + record.amount, 0);
  const overallTotal = records.reduce((sum, record) => sum + record.amount, 0);
  const months = getRecentMonthKeys(6);
  const monthlyValues = months.map((monthKey) => ({
    monthKey,
    label: formatMonthLabel(monthKey),
    total: records
      .filter((record) => record.monthKey === monthKey)
      .reduce((sum, record) => sum + record.amount, 0)
  }));
  const maxValue = Math.max(...monthlyValues.map((item) => item.total), 1);

  elements.salesDashboardTitle.textContent = `${currentUser.name} sales graph`;
  elements.salesMonthlyTotal.textContent = formatCurrency(monthlyTotal);
  elements.salesOverallTotal.textContent = formatCurrency(overallTotal);
  elements.salesGraphBars.innerHTML = monthlyValues.map((item) => {
    const height = item.total ? Math.max(8, Math.round((item.total / maxValue) * 100)) : 0;
    return `
      <div class="sales-bar-item">
        <div class="sales-bar-track"><span style="height: ${height}%"></span></div>
        <strong>${escapeHtml(formatShortCurrency(item.total))}</strong>
        <em>${escapeHtml(item.label)}</em>
      </div>
    `;
  }).join("");

  const recent = records.slice(0, 5);
  elements.salesInvoiceList.innerHTML = recent.length
    ? recent.map((record) => `
        <article>
          <div>
            <strong>${escapeHtml(record.invoiceNo)}</strong>
            <span>${escapeHtml(record.customerName)} - ${escapeHtml(formatDate(record.date))}</span>
          </div>
          <strong>${formatCurrency(record.amount)}</strong>
        </article>
      `).join("")
    : `<div class="empty-column">No invoice sales uploaded yet</div>`;
}

function getSalesInvoiceRecords(staffId) {
  return orders
    .map((order) => {
      const amount = Number(order.deliveryDetails?.invoiceValue || order.invoiceValue || 0);
      const invoiceNo = order.invoiceNo || order.deliveryDetails?.invoiceNo || "";
      const ownerId = getResponsibleSalesmanId(order);
      const hasInvoicePdf = Boolean(order.deliveryDetails?.invoiceFileStored);
      const date = localDateKey(order.deliveryDetails?.invoiceUploadedAt || order.deliveryDetails?.assignedAt || order.completedAt || order.createdAt || getToday());
      return {
        order,
        ownerId,
        invoiceNo,
        amount,
        date,
        monthKey: date.slice(0, 7),
        customerName: order.customerName || "Customer",
        hasInvoicePdf
      };
    })
    .filter((record) => record.ownerId === staffId && record.invoiceNo && record.amount > 0 && record.hasInvoicePdf)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function getRecentMonthKeys(count) {
  const base = new Date();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(base.getFullYear(), base.getMonth() - (count - 1 - index), 1);
    return localMonthKey(date);
  });
}

function localDateKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return getToday();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function localMonthKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return getToday().slice(0, 7);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short" }).format(new Date(year, month - 1, 1));
}

function formatShortCurrency(value) {
  const amount = Number(value) || 0;
  if (amount >= 10000000) return `${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `${Math.round(amount / 1000)}K`;
  return `${Math.round(amount)}`;
}

function countStage(stageId) {
  return orders.filter((order) => order.stage === stageId).length;
}

function renderFocus() {
  if (hasAdminAccess()) {
    const active = orders.filter((order) => !["completed", "cancelled"].includes(order.stage)).length;
    const purchase = orders.filter((order) => ["purchaseOrder", "packing"].includes(order.stage)).length;
    const cancelled = orders.filter((order) => order.stage === "cancelled").length;
    elements.focusList.innerHTML = `
      <div class="focus-item"><span>Active work</span><strong>${active}</strong></div>
      <div class="focus-item"><span>Purchase follow-up</span><strong>${purchase}</strong></div>
      <div class="focus-item"><span>Cancelled</span><strong>${cancelled}</strong></div>
    `;
    return;
  }

  const mine = orders.filter((order) => order.assignedTo === currentUser.id && !["completed", "cancelled"].includes(order.stage));
  const urgent = mine.filter((order) => order.priority === "Urgent").length;
  const today = new Date().toISOString().slice(0, 10);
  const due = mine.filter((order) => order.dueDate && order.dueDate <= today).length;

  elements.focusList.innerHTML = `
    <div class="focus-item"><span>Assigned to me</span><strong>${mine.length}</strong></div>
    <div class="focus-item"><span>Urgent</span><strong>${urgent}</strong></div>
    <div class="focus-item"><span>Due now</span><strong>${due}</strong></div>
    ${mine.slice(0, 4).map((order) => `
      <button class="focus-job" type="button" data-focus-order="${order.id}">
        <strong>${escapeHtml(order.salesOrderNo || order.quotationNo || order.id)}</strong>
        <span>${escapeHtml(order.customerName)} - ${escapeHtml(stageLabel(order.stage))}</span>
      </button>
    `).join("")}
  `;
  elements.focusList.querySelectorAll("[data-focus-order]").forEach((button) => {
    button.addEventListener("click", () => openOrderDialog(button.dataset.focusOrder));
  });
}

function renderProfile() {
  if (!currentUser) return;
  const departments = getAccessDepartmentIds(currentUser)
    .map((id) => getCompanyDepartment(id).label)
    .join(", ");
  const assigned = orders.filter((order) => order.assignedTo === currentUser.id && !["completed", "cancelled"].includes(order.stage)).length;
  const completed = countCompletedTickets(currentUser);
  elements.profileDetails.innerHTML = `
    <div class="profile-detail"><span>Name</span><strong>${escapeHtml(currentUser.name)}</strong></div>
    <div class="profile-detail"><span>Staff ID</span><strong>${escapeHtml(currentUser.id)}</strong></div>
    <div class="profile-detail"><span>Designation</span><strong>${escapeHtml(currentUser.role)}</strong></div>
    <div class="profile-detail"><span>Department access</span><strong>${escapeHtml(departments || currentUser.accessLabel || "Not set")}</strong></div>
    <div class="profile-detail"><span>Current active work</span><strong>${assigned}</strong></div>
    <div class="profile-detail"><span>Completed tickets</span><strong>${completed}</strong></div>
    <div class="profile-detail"><span>Admin access</span><strong>${currentUser.admin ? "Yes" : "No"}</strong></div>
  `;
  elements.sidebarProfile.innerHTML = `
    <strong>${escapeHtml(currentUser.name)}</strong>
    <span>${escapeHtml(currentUser.role)}</span>
  `;
}

function canUseDailyJobs() {
  return canUseDailyJobsForPerson(currentUser) || hasSavedMenuAccess(currentUser, "dailyJobs");
}

function canUseDailyJobsForPerson(person) {
  if (!person) return false;
  const text = getPersonAccessText(person);
  return Boolean(person.admin) ||
    text.includes("account") ||
    text.includes("billing") ||
    text.includes("purchase") ||
    text.includes("procurement");
}

function resetDailyJobForm() {
  if (!elements.dailyJobForm) return;
  elements.dailyJobForm.reset();
  elements.dailyJobFields.id.value = "";
  elements.dailyJobFields.dueDate.value = getToday();
  elements.dailyJobFields.assignedTo.value = currentUser?.id || staff[0]?.id || "";
  elements.dailyJobFields.repeatMode.value = "none";
  elements.dailyJobFields.subtasks.value = "";
  elements.dailyJobMessage.textContent = "";
  elements.dailyJobMessage.classList.remove("is-error");
}

function showDailyJobForm() {
  elements.dailyJobForm.classList.remove("is-hidden");
  requestAnimationFrame(() => elements.dailyJobFields.title.focus());
}

function hideDailyJobForm() {
  resetDailyJobForm();
  elements.dailyJobForm.classList.add("is-hidden");
}

function saveDailyJob(event) {
  event.preventDefault();
  if (!canUseDailyJobs()) return;
  const existing = dailyJobs.find((job) => job.id === elements.dailyJobFields.id.value);
  const subtasks = buildDailyJobSubtasksFromInput(elements.dailyJobFields.subtasks.value, existing?.subtasks || []);
  const repeatMode = elements.dailyJobFields.repeatMode.value || "none";
  const shouldRepeat = ["daily", "monthly"].includes(repeatMode);
  const templateId = existing?.recurrence?.templateId || (shouldRepeat ? `DJT-${Date.now()}-${Math.random().toString(16).slice(2)}` : "");
  const job = {
    id: existing?.id || createDailyJobId(),
    title: elements.dailyJobFields.title.value.trim(),
    department: elements.dailyJobFields.department.value,
    dueDate: elements.dailyJobFields.dueDate.value,
    dueTime: elements.dailyJobFields.dueTime.value,
    priority: elements.dailyJobFields.priority.value,
    assignedTo: elements.dailyJobFields.assignedTo.value,
    description: elements.dailyJobFields.description.value.trim(),
    subtasks,
    recurrence: {
      type: shouldRepeat ? repeatMode : "none",
      templateId,
      sourceJobId: existing?.recurrence?.sourceJobId || "",
      generatedForDate: existing?.recurrence?.generatedForDate || elements.dailyJobFields.dueDate.value,
      active: shouldRepeat
    },
    status: existing?.status || "open",
    createdBy: existing?.createdBy || currentUser.id,
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completedAt: existing?.completedAt || "",
    completedBy: existing?.completedBy || "",
    history: existing?.history ? [...existing.history, `Updated by ${currentUser.name}`] : [`Created by ${currentUser.name}`]
  };
  const index = dailyJobs.findIndex((item) => item.id === job.id);
  if (index >= 0) dailyJobs[index] = job;
  else dailyJobs = [job, ...dailyJobs];
  if (existing?.recurrence?.templateId && !shouldRepeat) {
    dailyJobs = dailyJobs.map((item) => item.recurrence?.templateId === existing.recurrence.templateId
      ? { ...item, recurrence: { ...(item.recurrence || {}), active: false, type: "none" } }
      : item);
  }
  persistDailyJobs();
  resetDailyJobForm();
  elements.dailyJobForm.classList.add("is-hidden");
  renderDailyJobs();
  showExperienceMessage("Daily job saved", job.title, "Reminder and work ticket saved.");
}

function renderDailyJobs() {
  if (!elements.dailyJobList || !canUseDailyJobs()) return;
  ensureDailyRecurringJobs();
  const today = getToday();
  const visibleBase = dailyJobs.filter((job) =>
    hasAdminAccess() ||
    job.assignedTo === currentUser.id ||
    job.createdBy === currentUser.id ||
    isAccountsDepartmentMatch(job.department)
  );
  const open = visibleBase.filter((job) => job.status !== "completed");
  elements.statDailyJobsOpen.textContent = open.length;
  elements.statDailyJobsDue.textContent = open.filter((job) => job.dueDate && job.dueDate <= today).length;
  elements.statDailyJobsCompleted.textContent = visibleBase.filter((job) => job.status === "completed" && job.completedAt?.slice(0, 10) === today).length;
  elements.statDailyJobsHigh.textContent = open.filter((job) => ["High", "Urgent"].includes(job.priority)).length;

  const statusFilter = elements.dailyJobStatusFilter.value;
  const ownerFilter = elements.dailyJobOwnerFilter.value;
  const jobs = visibleBase
    .filter((job) => {
      if (ownerFilter === "mine" && job.assignedTo !== currentUser.id && job.createdBy !== currentUser.id) return false;
      if (statusFilter === "completed") return job.status === "completed";
      if (statusFilter === "due") return job.status !== "completed" && job.dueDate && job.dueDate <= today;
      if (statusFilter === "all") return true;
      return job.status !== "completed";
    })
    .sort((a, b) => {
      if (statusFilter === "completed") {
        return String(b.completedAt || b.updatedAt || "").localeCompare(String(a.completedAt || a.updatedAt || ""));
      }
      return `${a.dueDate || "9999-12-31"} ${a.dueTime || ""}`.localeCompare(`${b.dueDate || "9999-12-31"} ${b.dueTime || ""}`);
    });

  elements.dailyJobList.innerHTML = jobs.length
    ? jobs.map(renderDailyJobRow).join("")
    : `<div class="empty-column">No daily jobs in this view</div>`;
}

function isAccountsDepartmentMatch(department) {
  const access = getPersonAccessText(currentUser);
  return access.includes(department) || (department === "accounts" && access.includes("account"));
}

function renderDailyJobRow(job) {
  const assigned = staff.find((person) => person.id === job.assignedTo);
  const creator = staff.find((person) => person.id === job.createdBy);
  const dueText = [job.dueDate ? formatDate(job.dueDate) : "No date", job.dueTime].filter(Boolean).join(" ");
  const subtasks = Array.isArray(job.subtasks) ? job.subtasks : [];
  const completedSubtasks = subtasks.filter((task) => task.completed).length;
  const recurrenceType = job.recurrence?.active ? job.recurrence?.type : "none";
  const recurring = ["daily", "monthly"].includes(recurrenceType);
  const recurrenceLabel = recurrenceType === "monthly" ? "Monthly repeat" : recurrenceType === "daily" ? "Daily repeat" : "";
  return `
    <article class="daily-job-row priority-${escapeHtml(job.priority)}${job.status === "completed" ? " is-completed" : ""}" data-daily-job-id="${escapeHtml(job.id)}">
      <div class="ticket-row-main">
        <h3>${escapeHtml(job.title)}</h3>
        <div class="sales-order-number">${escapeHtml(job.id)}${recurring ? ` / ${escapeHtml(recurrenceLabel)}` : ""}</div>
      </div>
      <div class="ticket-row-cell"><span>Department</span><strong>${escapeHtml(dailyJobDepartmentLabel(job.department))}</strong><small>${escapeHtml(job.priority)} priority</small></div>
      <div class="ticket-row-cell"><span>Reminder</span><strong>${escapeHtml(dueText)}</strong><small>${job.status === "completed" ? "Completed" : "Pending"}</small></div>
      <div class="ticket-row-cell"><span>Assigned</span><strong>${escapeHtml(assigned?.name || "Unassigned")}</strong><small>${escapeHtml(creator ? `By ${creator.name}` : "Creator missing")}</small></div>
      <div class="ticket-row-cell"><span>Description</span><strong>${escapeHtml(job.description || "No description")}</strong><small>${escapeHtml(subtasks.length ? `${completedSubtasks}/${subtasks.length} subtasks completed` : (job.history?.at(-1) || "No activity"))}</small></div>
      ${subtasks.length ? `
        <div class="daily-subtask-list">
          ${subtasks.map((task) => `
            <label class="daily-subtask-item ${task.completed ? "is-completed" : ""}">
              <input type="checkbox" data-daily-job-action="toggle-subtask" data-subtask-id="${escapeHtml(task.id)}" ${task.completed ? "checked" : ""}>
              <span>${escapeHtml(task.title)}</span>
            </label>
          `).join("")}
        </div>
      ` : ""}
      <div class="field-visit-actions">
        <button class="ghost-button" type="button" data-daily-job-action="edit">Edit</button>
        ${job.status === "completed"
          ? '<button class="ghost-button" type="button" data-daily-job-action="reopen">Reopen</button>'
          : '<button class="primary-button" type="button" data-daily-job-action="complete">Complete</button>'}
      </div>
    </article>`;
}

function handleDailyJobAction(event) {
  const button = event.target.closest("[data-daily-job-action]");
  if (!button) return;
  const row = button.closest("[data-daily-job-id]");
  const job = dailyJobs.find((item) => item.id === row?.dataset.dailyJobId);
  if (!job) return;
  if (button.dataset.dailyJobAction === "toggle-subtask") {
    toggleDailyJobSubtask(job, button.dataset.subtaskId, button.checked);
    return;
  }
  if (button.dataset.dailyJobAction === "edit") {
    fillDailyJobForm(job);
    return;
  }
  if (button.dataset.dailyJobAction === "complete") {
    job.status = "completed";
    job.completedAt = new Date().toISOString();
    job.completedBy = currentUser.id;
    job.history = [...(job.history || []), `Completed by ${currentUser.name}`];
  }
  if (button.dataset.dailyJobAction === "reopen") {
    job.status = "open";
    job.completedAt = "";
    job.completedBy = "";
    job.history = [...(job.history || []), `Reopened by ${currentUser.name}`];
  }
  persistDailyJobs();
  renderDailyJobs();
}

function fillDailyJobForm(job) {
  elements.dailyJobFields.id.value = job.id;
  elements.dailyJobFields.title.value = job.title || "";
  elements.dailyJobFields.department.value = job.department || "accounts";
  elements.dailyJobFields.dueDate.value = job.dueDate || getToday();
  elements.dailyJobFields.dueTime.value = job.dueTime || "";
  elements.dailyJobFields.priority.value = job.priority || "Medium";
  elements.dailyJobFields.assignedTo.value = job.assignedTo || currentUser.id;
  elements.dailyJobFields.description.value = job.description || "";
  elements.dailyJobFields.repeatMode.value = job.recurrence?.active ? (job.recurrence?.type || "none") : "none";
  elements.dailyJobFields.subtasks.value = (job.subtasks || []).map((task) => task.title).join("\n");
  elements.dailyJobMessage.textContent = `Editing ${job.id}`;
  showDailyJobForm();
  elements.dailyJobForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildDailyJobSubtasksFromInput(value, existingSubtasks = []) {
  const existingByTitle = new Map(existingSubtasks.map((task) => [normalizeSearchText(task.title), task]));
  return String(value || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((title, index) => {
      const existing = existingByTitle.get(normalizeSearchText(title));
      return {
        id: existing?.id || `DST-${Date.now()}-${index}-${Math.random().toString(16).slice(2)}`,
        title,
        completed: Boolean(existing?.completed),
        completedAt: existing?.completedAt || "",
        completedBy: existing?.completedBy || ""
      };
    });
}

function resetDailyJobSubtasksForNextDay(subtasks = []) {
  return subtasks.map((task, index) => ({
    id: `DST-${Date.now()}-${index}-${Math.random().toString(16).slice(2)}`,
    title: task.title,
    completed: false,
    completedAt: "",
    completedBy: ""
  }));
}

function toggleDailyJobSubtask(job, subtaskId, completed) {
  job.subtasks = (job.subtasks || []).map((task) => task.id === subtaskId
    ? {
        ...task,
        completed,
        completedAt: completed ? new Date().toISOString() : "",
        completedBy: completed ? currentUser.id : ""
      }
    : task);
  job.history = [...(job.history || []), `Subtask ${completed ? "completed" : "reopened"} by ${currentUser.name}`];
  persistDailyJobs();
  renderDailyJobs();
}

function ensureDailyRecurringJobs() {
  const today = getToday();
  let changed = false;
  const recurringJobs = dailyJobs
    .filter((job) => ["daily", "monthly"].includes(job.recurrence?.type) && job.recurrence?.active)
    .sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
  recurringJobs.forEach((job) => {
    const templateId = job.recurrence.templateId || job.id;
    const recurrenceType = job.recurrence.type;
    const latestForTemplate = dailyJobs
      .filter((item) => (item.recurrence?.templateId || item.id) === templateId)
      .sort((a, b) => String(b.dueDate || "").localeCompare(String(a.dueDate || "")))[0] || job;
    const nextDate = getNextDailyJobRepeatDate(latestForTemplate.dueDate || today, recurrenceType);
    if (nextDate > today) return;
    if (dailyJobs.some((item) => (item.recurrence?.templateId || item.id) === templateId && item.dueDate === nextDate)) return;
    const nextJob = {
      ...latestForTemplate,
      id: createDailyJobId(dailyJobs.length + 1),
      dueDate: nextDate,
      status: "open",
      subtasks: resetDailyJobSubtasksForNextDay(latestForTemplate.subtasks || []),
      completedAt: "",
      completedBy: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      recurrence: {
        ...latestForTemplate.recurrence,
        type: recurrenceType,
        active: true,
        templateId,
        sourceJobId: latestForTemplate.id,
        generatedForDate: nextDate
      },
      history: [`Auto-created ${recurrenceType} ticket for ${formatDate(nextDate)}`]
    };
    dailyJobs = [nextJob, ...dailyJobs];
    changed = true;
  });
  if (changed) persistDailyJobs();
}

function getNextDailyJobRepeatDate(dateValue, recurrenceType) {
  if (recurrenceType === "monthly") return addMonthsToDate(dateValue, 1);
  return addDaysToDate(dateValue, 1);
}

function addDaysToDate(dateValue, days) {
  const date = new Date(dateValue || getToday());
  if (Number.isNaN(date.getTime())) return getToday();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function addMonthsToDate(dateValue, months) {
  const date = new Date(dateValue || getToday());
  if (Number.isNaN(date.getTime())) return getToday();
  const originalDay = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(originalDay, lastDay));
  return date.toISOString().slice(0, 10);
}

function dailyJobDepartmentLabel(value) {
  return {
    admin: "Admin",
    billing: "Billing accounts",
    purchase: "Purchase accounts",
    procurement: "Procurement",
    accounts: "Accounts"
  }[value] || value || "Accounts";
}

function createDailyJobId(offset = 0) {
  const largest = dailyJobs.map((job) => Number(String(job.id).replace("JOB-", ""))).filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `JOB-${largest + 1 + offset}`;
}

function saveAttendance(event) {
  event.preventDefault();
  const staffId = hasAdminAccess() ? elements.attendanceFields.staff.value : currentUser.id;
  const date = elements.attendanceFields.date.value || getToday();
  const person = staff.find((item) => item.id === staffId);
  if (!person) {
    setAttendanceMessage("Select a valid staff member.", true);
    return;
  }
  const existing = attendanceRecords.find((record) => record.staffId === staffId && record.date === date);
  const record = {
    id: existing?.id || `ATT-${Date.now()}`,
    staffId,
    staffName: person.name,
    role: person.role,
    department: person.department,
    date,
    status: elements.attendanceFields.status.value,
    inTime: elements.attendanceFields.inTime.value,
    outTime: elements.attendanceFields.outTime.value,
    remarks: elements.attendanceFields.remarks.value.trim(),
    markedBy: currentUser.id,
    markedByName: currentUser.name,
    markedAt: existing?.markedAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (existing) Object.assign(existing, record);
  else attendanceRecords = [record, ...attendanceRecords];
  persistAttendanceRecords();
  renderAttendance();
  setAttendanceMessage(`Attendance saved for ${person.name}.`);
  showExperienceMessage("Attendance saved", person.name, attendanceStatusLabel(record.status));
}

function renderAttendance() {
  if (!elements.attendanceList || !currentUser) return;
  const admin = hasAdminAccess();
  elements.attendanceForm.classList.add("is-hidden");
  elements.attendanceStaffField.classList.toggle("is-visible", admin);
  elements.attendanceFilterStaffField.classList.toggle("is-visible", admin);
  if (!admin) elements.attendanceFields.staff.value = currentUser.id;
  elements.attendanceFormTitle.textContent = admin ? "Mark or correct attendance" : "My today status";

  const date = elements.attendanceFields.filterDate.value || getToday();
  const selectedStaff = elements.attendanceFields.filterStaff.value || "all";
  const activeStaff = staff.filter((person) => person.active !== false);
  const recordsForDate = attendanceRecords.filter((record) => record.date === date);
  const visibleStaff = activeStaff.filter((person) => admin
    ? selectedStaff === "all" || person.id === selectedStaff
    : person.id === currentUser.id);

  elements.statAttendancePresent.textContent = recordsForDate.filter((record) => record.status === "present").length;
  elements.statAttendanceHalfDay.textContent = recordsForDate.filter((record) => record.status === "halfDay").length;
  elements.statAttendanceLeave.textContent = recordsForDate.filter((record) => ["leave", "absent"].includes(record.status)).length;
  elements.statAttendancePending.textContent = Math.max(0, activeStaff.length - new Set(recordsForDate.map((record) => record.staffId)).size);
  elements.attendanceListTitle.textContent = `${formatDate(date)} register`;

  elements.attendanceList.innerHTML = visibleStaff.length
    ? visibleStaff
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((person) => renderAttendanceRegisterRow(person, recordsForDate.find((record) => record.staffId === person.id), date))
      .join("")
    : `<div class="empty-column">No attendance marked for this view</div>`;
}

function loadAttendanceFormForSelection(keepMessage = true) {
  if (!currentUser) return;
  const staffId = hasAdminAccess() ? elements.attendanceFields.staff.value : currentUser.id;
  const date = elements.attendanceFields.date.value || getToday();
  const record = attendanceRecords.find((item) => item.staffId === staffId && item.date === date);
  elements.attendanceFields.status.value = record?.status || "present";
  elements.attendanceFields.inTime.value = record?.inTime || "";
  elements.attendanceFields.outTime.value = record?.outTime || "";
  elements.attendanceFields.remarks.value = record?.remarks || "";
  if (!keepMessage) return;
  setAttendanceMessage(record ? `Editing ${record.staffName} attendance.` : "");
}

function renderAttendanceRegisterRow(person, record, date) {
  const status = record?.status || "";
  const isPresent = status === "present";
  return `
    <article class="daily-job-row attendance-row priority-${status === "absent" ? "Urgent" : status === "halfDay" ? "High" : "Low"}" data-attendance-staff-id="${escapeHtml(person.id)}" data-attendance-date="${escapeHtml(date)}">
      <div class="ticket-row-main">
        <h3>${escapeHtml(person.name)}</h3>
        <div class="sales-order-number">${escapeHtml(person.role || "Staff")}</div>
      </div>
      <label class="attendance-tick-cell"><span>Present</span><input data-attendance-field="present" type="checkbox"${isPresent ? " checked" : ""}></label>
      <label class="ticket-row-cell"><span>Status</span><select data-attendance-field="status">
        <option value=""${!status ? " selected" : ""}>Not marked</option>
        <option value="present"${status === "present" ? " selected" : ""}>Present</option>
        <option value="halfDay"${status === "halfDay" ? " selected" : ""}>Half day</option>
        <option value="leave"${status === "leave" ? " selected" : ""}>Leave</option>
        <option value="absent"${status === "absent" ? " selected" : ""}>Absent</option>
      </select><small>${escapeHtml(person.department || "Department")}</small></label>
      <label class="ticket-row-cell"><span>In time</span><input data-attendance-field="inTime" type="time" value="${escapeHtml(record?.inTime || "")}"><small>Manual entry</small></label>
      <label class="ticket-row-cell"><span>Out time</span><input data-attendance-field="outTime" type="time" value="${escapeHtml(record?.outTime || "")}"><small>Manual entry</small></label>
      <label class="ticket-row-cell"><span>Remarks</span><input data-attendance-field="remarks" maxlength="140" value="${escapeHtml(record?.remarks || "")}" placeholder="Note"></label>
    </article>`;
}

function attendanceStatusLabel(status) {
  return {
    present: "Present",
    halfDay: "Half day",
    leave: "Leave",
    absent: "Absent"
  }[status] || "Present";
}

function handleAttendanceRegisterChange(event) {
  const row = event.target.closest("[data-attendance-staff-id]");
  if (!row) return;
  if (event.target.dataset.attendanceField === "present") {
    row.querySelector('[data-attendance-field="status"]').value = event.target.checked ? "present" : "";
  }
  if (event.target.dataset.attendanceField === "status") {
    row.querySelector('[data-attendance-field="present"]').checked = event.target.value === "present";
  }
}

function saveAttendanceRegister() {
  const rows = [...elements.attendanceList.querySelectorAll("[data-attendance-staff-id]")];
  const date = elements.attendanceFields.filterDate.value || getToday();
  let savedCount = 0;
  rows.forEach((row) => {
    const staffId = row.dataset.attendanceStaffId;
    const person = staff.find((item) => item.id === staffId);
    const status = row.querySelector('[data-attendance-field="status"]').value;
    const inTime = row.querySelector('[data-attendance-field="inTime"]').value;
    const outTime = row.querySelector('[data-attendance-field="outTime"]').value;
    const remarks = row.querySelector('[data-attendance-field="remarks"]').value.trim();
    const existingIndex = attendanceRecords.findIndex((record) => record.staffId === staffId && record.date === date);
    if (!status && existingIndex < 0 && !inTime && !outTime && !remarks) return;
    if (!status && existingIndex >= 0) {
      attendanceRecords.splice(existingIndex, 1);
      savedCount += 1;
      return;
    }
    const existing = attendanceRecords[existingIndex];
    const record = {
      id: existing?.id || `ATT-${Date.now()}-${staffId}`,
      staffId,
      staffName: person?.name || staffId,
      role: person?.role || "",
      department: person?.department || "",
      date,
      status,
      inTime,
      outTime,
      remarks,
      markedBy: currentUser.id,
      markedByName: currentUser.name,
      markedAt: existing?.markedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    if (existingIndex >= 0) attendanceRecords[existingIndex] = record;
    else attendanceRecords = [record, ...attendanceRecords];
    savedCount += 1;
  });
  persistAttendanceRecords();
  renderAttendance();
  showExperienceMessage("Attendance saved", formatDate(date), `${savedCount} row${savedCount === 1 ? "" : "s"} updated.`);
}

function exportAttendanceMonthlyReport() {
  const month = elements.attendanceFields.reportMonth.value || getToday().slice(0, 7);
  const records = attendanceRecords.filter((record) => record.date?.startsWith(month));
  const activeStaff = staff.filter((person) => person.active !== false);
  const summaryRows = activeStaff.map((person) => {
    const mine = records.filter((record) => record.staffId === person.id);
    return [
      person.name,
      person.role,
      getCompanyDepartment(person.department).label,
      mine.filter((record) => record.status === "present").length,
      mine.filter((record) => record.status === "halfDay").length,
      mine.filter((record) => record.status === "leave").length,
      mine.filter((record) => record.status === "absent").length,
      mine.length
    ];
  });
  const detailRows = records
    .sort((a, b) => a.date.localeCompare(b.date) || a.staffName.localeCompare(b.staffName))
    .map((record) => [
      record.date,
      record.staffName,
      record.role,
      attendanceStatusLabel(record.status),
      record.inTime || "",
      record.outTime || "",
      record.remarks || "",
      record.markedByName || ""
    ]);
  const html = `
    <html><head><meta charset="utf-8"></head><body>
      ${buildExcelSection("Monthly Attendance Summary", ["Staff", "Designation", "Department", "Present", "Half day", "Leave", "Absent", "Marked days"], summaryRows)}
      ${buildExcelSection("Daily Attendance Details", ["Date", "Staff", "Designation", "Status", "In time", "Out time", "Remarks", "Marked by"], detailRows)}
    </body></html>
  `;
  downloadExcelFile(html, `EasyOps-attendance-${month}.xls`);
  showExperienceMessage("Attendance report", month, "Monthly attendance Excel downloaded.");
}

function setAttendanceMessage(message, isError = false) {
  elements.attendanceMessage.textContent = message;
  elements.attendanceMessage.classList.toggle("is-error", isError);
}

function renderEventLog() {
  if (!hasAdminAccess()) {
    elements.eventLogList.innerHTML = `<div class="empty-column">Admin access required</div>`;
    return;
  }
  elements.eventLogList.innerHTML = eventLog.length
    ? eventLog.map((event) => `
        <article class="report-card">
          <header>
            <div>
              <h3>${escapeHtml(event.message)}</h3>
              <p>${formatMessageTime(event.createdAt)} - ${escapeHtml(event.actorName)}</p>
            </div>
            <span class="pill">${escapeHtml(event.type)}</span>
          </header>
          <div class="report-values">
            ${Object.entries(event.details || {}).map(([key, value]) => `<span><strong>${escapeHtml(key)}:</strong> ${escapeHtml(value)}</span>`).join("")}
          </div>
        </article>
      `).join("")
    : `<div class="empty-column">No events recorded yet</div>`;
}

function openUserDialog() {
  if (!hasAdminAccess()) return;
  elements.userForm.reset();
  setUserMessage("");
  elements.userFields.stage.value = "sales";
  suggestRoleFromDepartment();
  syncDepartmentAccessWithMain();
  renderUserList();
  elements.userDialog.showModal();
}

function closeUserDialog() {
  elements.userDialog.close();
}

function openPasswordDialog() {
  if (!currentUser) return;
  elements.passwordForm.reset();
  setPasswordMessage("");
  elements.passwordDialog.showModal();
}

function closePasswordDialog() {
  elements.passwordDialog.close();
}

function getSelectedDepartmentAccess() {
  return Array.from(elements.userFields.departmentAccess.querySelectorAll("input:checked"))
    .map((input) => input.value);
}

function syncDepartmentAccessWithMain() {
  const mainDepartmentId = elements.userFields.admin.checked ? "admin" : elements.userFields.stage.value;
  elements.userFields.departmentAccess.querySelectorAll("input").forEach((input) => {
    input.checked = elements.userFields.admin.checked || input.value === mainDepartmentId || input.checked;
    input.disabled = elements.userFields.admin.checked || input.value === mainDepartmentId;
  });
}

async function changeOwnPassword(event) {
  event.preventDefault();
  if (!currentUser) return;
  const current = elements.passwordFields.current.value;
  const next = elements.passwordFields.next.value.trim();
  const confirm = elements.passwordFields.confirm.value.trim();
  if (next.length < 10) {
    setPasswordMessage("New password must have at least 10 characters.", true);
    return;
  }
  if (next !== confirm) {
    setPasswordMessage("New password and confirm password do not match.", true);
    return;
  }
  try {
    await window.EasyOpsServer.changePassword(current, next);
    elements.passwordForm.reset();
    setPasswordMessage("Password updated.");
    showExperienceMessage("Password changed", currentUser.name, "Your new password is saved securely.");
  } catch (error) {
    setPasswordMessage(error.message, true);
  }
}

function setPasswordMessage(message, isError = false) {
  elements.passwordMessage.textContent = message;
  elements.passwordMessage.classList.toggle("is-error", isError);
}

function nativeStaffCache(users) {
  // Cache only the sanitized server response; never persist the plaintext password.
  if (window.EasyOpsServer?.setStaffCache) {
    window.EasyOpsServer.setStaffCache(users);
  } else {
    localStorage.setItem(staffStorageKey, JSON.stringify(users));
  }
}

async function createUser(event) {
  event.preventDefault();
  if (!hasAdminAccess()) return;

  const id = elements.userFields.id.value.trim();
  const password = elements.userFields.password.value.trim();

  if (!id) {
    setUserMessage("Staff ID is required.", true);
    return;
  }
  if (password.length < 10) {
    setUserMessage("Password must have at least 10 characters.", true);
    return;
  }
  if (staff.some((person) => person.id.toLowerCase() === id.toLowerCase())) {
    setUserMessage("A staff user with this ID already exists.", true);
    return;
  }

  const department = elements.userFields.admin.checked
    ? getCompanyDepartment("admin")
    : getCompanyDepartment(elements.userFields.stage.value);
  const role = elements.userFields.role.value;
  const stage = getStageForDesignation(role, department.stage);
  const accessDepartments = normalizeAccessDepartments(
    getSelectedDepartmentAccess(),
    department.id,
    elements.userFields.admin.checked
  );
  const newUser = {
    id,
    password,
    name: elements.userFields.name.value.trim(),
    phone: elements.userFields.phone.value.trim(),
    role,
    department: department.id,
    stage,
    admin: elements.userFields.admin.checked,
    accessDepartments
  };
  newUser.menuAccess = normalizeMenuAccess(null, newUser);

  setUserMessage("Creating user...");
  try {
    // PostgreSQL is authoritative. Create only this user through the dedicated
    // endpoint; do not send the entire browser user list back to the server.
    // Existing users never carry plaintext passwords in the browser.
    const createdUser = await window.EasyOpsServer.createUser(newUser);
    staff = [...staff, createdUser];
    nativeStaffCache(staff);
    populateSelects();
    renderUserList();
    render();
    elements.userForm.reset();
    elements.userFields.stage.value = department.id;
    suggestRoleFromDepartment();
    syncDepartmentAccessWithMain();
    setUserMessage(`User ${id.toLowerCase()} created successfully.`);
  } catch (error) {
    setUserMessage(error.message || "Unable to create user.", true);
  }
}

function renderUserList() {
  const ownerAccess = canManageStaffAccess();
  const ownerDelete = canDeleteStaffUsers();
  const query = elements.userSearch.value.trim().toLowerCase();
  const visibleStaff = staff.filter((person) => userMatchesSearch(person, query));
  elements.userList.innerHTML = visibleStaff.length ? visibleStaff
    .map((person) => {
      const accessDepartments = getAccessDepartmentIds(person);
      const mainDepartmentId = person.admin ? "admin" : person.department;
      const accessControls = companyDepartments.map((department) => {
        const locked = person.admin || department.id === mainDepartmentId;
        const checked = person.admin || accessDepartments.includes(department.id);
        return `
          <label class="access-checkbox">
            <input type="checkbox" data-access-department-user-id="${escapeHtml(person.id)}" value="${escapeHtml(department.id)}"${checked ? " checked" : ""}${locked || !ownerAccess ? " disabled" : ""}>
            <span>${escapeHtml(department.label)}</span>
          </label>`;
      }).join("");
      const menuAccess = getMenuAccessIds(person);
      const menuControls = menuAccessItems.map((item) => {
        const locked = person.admin || item.id === "changePassword";
        const checked = person.admin || menuAccess.includes(item.id);
        return `
          <label class="access-checkbox">
            <input type="checkbox" data-menu-access-user-id="${escapeHtml(person.id)}" value="${escapeHtml(item.id)}"${checked ? " checked" : ""}${locked || !ownerAccess ? " disabled" : ""}>
            <span>${escapeHtml(item.label)}</span>
          </label>`;
      }).join("");
      const deleteDisabledReason = !ownerDelete
        ? "Only SUSMITH can delete users"
        : person.id === currentUser?.id
          ? "You cannot delete your own logged-in user"
          : "";
      const deleteButton = `<button class="danger-button visible" type="button" data-delete-user-id="${escapeHtml(person.id)}"${deleteDisabledReason ? " disabled" : ""} title="${escapeHtml(deleteDisabledReason || "Delete this user")}">Delete user</button>`;
      const accessButton = ownerAccess
        ? `<button class="ghost-button" type="button" data-save-access-user-id="${escapeHtml(person.id)}">Save access</button>`
        : `<button class="ghost-button" type="button" disabled title="Only SUSMITH can change access">Save access</button>`;
      const menuButton = ownerAccess
        ? `<button class="ghost-button" type="button" data-save-menu-access-user-id="${escapeHtml(person.id)}">Save menu</button>`
        : `<button class="ghost-button" type="button" disabled title="Only SUSMITH can change menu access">Save menu</button>`;
      return `
      <article class="user-list-item">
        <div class="user-list-main">
          <div class="user-card-heading">
            <strong>${escapeHtml(person.name)}</strong>
            ${deleteButton}
          </div>
          <span>${escapeHtml(person.id)} - ${escapeHtml(person.role)}</span>
          <span>${escapeHtml(getAccessSummary(person))}</span>
          <span>${person.phone ? `WhatsApp: ${escapeHtml(person.phone)}` : "WhatsApp mobile not saved"}</span>
        </div>
        <div class="admin-password-reset">
          <input type="tel" data-phone-user-id="${escapeHtml(person.id)}" maxlength="20" placeholder="Mobile number" value="${escapeHtml(person.phone || "")}">
          <button class="ghost-button" type="button" data-update-phone-user-id="${escapeHtml(person.id)}">Save mobile</button>
          <input type="password" data-password-user-id="${escapeHtml(person.id)}" maxlength="32" placeholder="New password">
          <button class="ghost-button" type="button" data-reset-password-user-id="${escapeHtml(person.id)}">Reset</button>
        </div>
        <div class="user-access-editor">
          <span>Extra department access</span>
          <div class="department-access-grid">${accessControls}</div>
          ${accessButton}
        </div>
        <div class="user-access-editor">
          <span>Menu access</span>
          <div class="department-access-grid">${menuControls}</div>
          ${menuButton}
        </div>
      </article>
    `;
    })
    .join("") : '<div class="empty-column">No users matched your search</div>';
}

function userMatchesSearch(person, query) {
  if (!query) return true;
  return [
    person.id,
    person.name,
    person.role,
    person.phone,
    person.admin ? "admin" : "",
    getAccessSummary(person),
    getPersonAccessText(person)
  ].join(" ").toLowerCase().includes(query);
}

function getAccessSummary(person) {
  return getAccessDepartmentIds(person)
    .map((departmentId) => getCompanyDepartment(departmentId).label)
    .join(", ");
}

async function handleAdminPasswordReset(event) {
  const deleteButton = event.target.closest("[data-delete-user-id]");
  if (deleteButton) {
    deleteStaffUser(deleteButton.dataset.deleteUserId);
    return;
  }

  const menuButton = event.target.closest("[data-save-menu-access-user-id]");
  if (menuButton && hasAdminAccess()) {
    if (!canManageStaffAccess()) {
      setUserMessage("Only SUSMITH can change staff menu access.", true);
      return;
    }
    const userId = menuButton.dataset.saveMenuAccessUserId;
    const person = staff.find((item) => item.id === userId);
    if (!person) {
      setUserMessage("User not found.", true);
      return;
    }
    const checkedMenus = Array.from(elements.userList.querySelectorAll(`[data-menu-access-user-id="${CSS.escape(userId)}"]:checked`))
      .map((input) => input.value);
    const menuAccess = normalizeMenuAccess(checkedMenus, person);
    try {
      const updated = await window.EasyOpsServer.updateUser(userId, { menuAccess });
      staff = staff.map((item) => item.id === userId ? { ...item, ...updated } : item);
      nativeStaffCache(staff);
      if (currentUser?.id === person.id) {
        currentUser = staff.find((item) => item.id === person.id) || currentUser;
        configureSidebarVisibility();
      }
      addEventLog("user-access", `Menu access updated for ${person.name}`, { userId: person.id, userName: person.name });
      renderUserList();
      setUserMessage(`Menu access updated for ${person.name}.`);
    } catch (error) {
      setUserMessage(error.message || "Unable to save menu access.", true);
    }
    return;
  }

  const accessButton = event.target.closest("[data-save-access-user-id]");
  if (accessButton && hasAdminAccess()) {
    if (!canManageStaffAccess()) {
      setUserMessage("Only SUSMITH can change staff department access.", true);
      return;
    }
    const userId = accessButton.dataset.saveAccessUserId;
    const person = staff.find((item) => item.id === userId);
    if (!person) {
      setUserMessage("User not found.", true);
      return;
    }
    const checkedDepartments = Array.from(elements.userList.querySelectorAll(`[data-access-department-user-id="${CSS.escape(userId)}"]:checked`))
      .map((input) => input.value);
    const accessDepartments = normalizeAccessDepartments(checkedDepartments, person.department, person.admin);
    try {
      const updated = await window.EasyOpsServer.updateUser(userId, { accessDepartments });
      staff = staff.map((item) => item.id === userId ? { ...item, ...updated } : item);
      nativeStaffCache(staff);
      if (currentUser?.id === person.id) currentUser = staff.find((item) => item.id === person.id) || currentUser;
      addEventLog("user-access", `Department access updated for ${person.name}`, { userId: person.id, userName: person.name });
      populateSelects();
      renderUserList();
      render();
      setUserMessage(`Department access updated for ${person.name}.`);
    } catch (error) {
      setUserMessage(error.message || "Unable to save department access.", true);
    }
    return;
  }

  const phoneButton = event.target.closest("[data-update-phone-user-id]");
  if (phoneButton && hasAdminAccess()) {
    const userId = phoneButton.dataset.updatePhoneUserId;
    const input = elements.userList.querySelector(`[data-phone-user-id="${CSS.escape(userId)}"]`);
    const person = staff.find((item) => item.id === userId);
    if (!person) {
      setUserMessage("User not found.", true);
      return;
    }
    const phone = input?.value.trim() || "";
    try {
      const updated = await window.EasyOpsServer.updateUser(userId, { phone });
      staff = staff.map((item) => item.id === userId ? { ...item, ...updated } : item);
      nativeStaffCache(staff);
      if (currentUser?.id === person.id) currentUser = staff.find((item) => item.id === person.id) || currentUser;
      renderUserList();
      setUserMessage(`Mobile number updated for ${person.name}.`);
    } catch (error) {
      setUserMessage(error.message || "Unable to save mobile number.", true);
    }
    return;
  }

  const button = event.target.closest("[data-reset-password-user-id]");
  if (!button || !hasAdminAccess()) return;
  const userId = button.dataset.resetPasswordUserId;
  const input = elements.userList.querySelector(`[data-password-user-id="${CSS.escape(userId)}"]`);
  const nextPassword = input?.value.trim();
  if (!nextPassword || nextPassword.length < 10) {
    setUserMessage("Enter a new password with at least 10 characters.", true);
    return;
  }
  const person = staff.find((item) => item.id === userId);
  if (!person) {
    setUserMessage("User not found.", true);
    return;
  }
  setUserMessage("Saving password...");
  window.EasyOpsServer.resetUserPassword(userId, nextPassword)
    .then(() => {
      input.value = "";
      renderUserList();
      setUserMessage(`Password changed for ${person.name}.`);
    })
    .catch((error) => {
      setUserMessage(error.message || "Unable to change password.", true);
    });
}

function canManageStaffAccess() {
  return currentUser?.id === "susmith";
}

function canDeleteStaffUsers() {
  return currentUser?.id === "susmith";
}

function deleteStaffUser(userId) {
  if (!canDeleteStaffUsers()) {
    setUserMessage("Only SUSMITH can delete users.", true);
    return;
  }
  if (userId === currentUser?.id) {
    setUserMessage("You cannot delete your own logged-in user.", true);
    return;
  }
  const person = staff.find((item) => item.id === userId);
  if (!person) {
    setUserMessage("User not found.", true);
    return;
  }
  if (!confirm(`Delete user ${person.name}? This removes the login, but old ticket history remains for audit.`)) return;
  setUserMessage("Deleting user...");
  window.EasyOpsServer.deleteUser(userId)
    .then(() => {
      staff = staff.filter((item) => item.id !== userId);
      nativeStaffCache(staff);
      addEventLog("user-delete", `User deleted: ${person.name}`, {
        userId: person.id,
        userName: person.name,
        role: person.role
      });
      populateSelects();
      renderUserList();
      render();
      setUserMessage(`${person.name} deleted. Existing work history is kept.`);
    })
    .catch((error) => {
      setUserMessage(error.message || "Unable to delete user.", true);
    });
}

function suggestRoleFromDepartment() {
  const department = getCompanyDepartment(elements.userFields.stage.value);
  if (elements.userFields.admin.checked) {
    elements.userFields.role.innerHTML = '<option value="Admin">Admin</option>';
    return;
  }
  elements.userFields.role.innerHTML = department.designations
    .map((designation) => `<option value="${designation}">${designation}</option>`).join("");
}

function getCompanyDepartment(id) {
  return companyDepartments.find((department) => department.id === id) || companyDepartments[0];
}

function getStageForDesignation(designation, fallbackStage) {
  if (designation === "Logistics Manager") return "logisticsCheck";
  if (designation === "Driver") return "delivery";
  return fallbackStage;
}

function setUserMessage(message, isError = false) {
  elements.userError.textContent = message;
  elements.userError.classList.toggle("is-error", isError);
}

function setDefaultReportDepartment() {
  const role = currentUser?.role || "";
  const preferred = reportDepartments.find((department) => department.ownerRoles.includes(role));
  elements.reportDepartment.value = preferred ? preferred.id : "sales";
}

function renderReportFields() {
  const department = getReportDepartment(elements.reportDepartment.value);
  elements.reportFormTitle.textContent = department.label;
  elements.reportFields.innerHTML = department.fields
    .map((field) => {
      if (field.type === "textarea") {
        return `
          <label>
            <span>${field.label}</span>
            <textarea data-report-field="${field.id}" rows="3"></textarea>
          </label>
        `;
      }

      return `
        <label>
          <span>${field.label}</span>
          <input data-report-field="${field.id}" type="${field.type}" ${field.type === "number" ? 'min="0" step="0.01"' : ""}>
        </label>
      `;
    })
    .join("");
}

async function saveReport(event) {
  event.preventDefault();
  const department = getReportDepartment(elements.reportDepartment.value);
  const file = elements.reportFile.files[0];
  if (file && file.size > 1500000) {
    setReportMessage("Please upload a file below 1.5 MB for this local version.", true);
    return;
  }

  const attachment = file ? await readReportFile(file) : null;
  const values = {};

  elements.reportFields.querySelectorAll("[data-report-field]").forEach((field) => {
    values[field.dataset.reportField] = field.value.trim();
  });

  const report = {
    id: createReportId(),
    department: department.id,
    reportDate: elements.reportDate.value,
    values,
    notes: elements.reportNotes.value.trim(),
    attachment,
    submittedBy: currentUser.id,
    submittedByName: currentUser.name,
    submittedAt: new Date().toISOString()
  };

  reports = [report, ...reports];
  persistReports();
  elements.reportForm.reset();
  elements.reportDate.value = getToday();
  elements.reportDepartment.value = department.id;
  renderReportFields();
  renderReportStats();
  renderReports();
  setReportMessage("Report submitted.");
}

function exportDailyWorkReport() {
  if (!currentUser) return;
  const dateFilter = getWorkReportDateFilter();
  const report = buildDailyWorkReport(currentUser, dateFilter);
  const html = buildExcelHtml(report);
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${currentUser.name.replace(/\s+/g, "-")}-work-report-${dateFilter.label.replace(/\s+/g, "-")}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setReportMessage("Excel work report exported.");
  showExperienceMessage("Report exported", currentUser.name, "Your pending work, completed work, and score file is ready to upload.");
}

function updateWorkReportPeriodVisibility() {
  const period = elements.workReportPeriod.value;
  elements.workReportDateField.classList.toggle("is-hidden", !["today", "date"].includes(period));
  elements.workReportFromField.classList.toggle("is-hidden", period !== "range");
  elements.workReportToField.classList.toggle("is-hidden", period !== "range");
}

function getWorkReportDateFilter() {
  const period = elements.workReportPeriod.value;
  if (period === "today") {
    return { mode: "date", from: getToday(), to: getToday(), label: getToday() };
  }
  if (period === "date") {
    const date = elements.workReportDate.value || getToday();
    return { mode: "date", from: date, to: date, label: date };
  }
  if (period === "range") {
    const from = elements.workReportFrom.value || getToday();
    const to = elements.workReportTo.value || from;
    return { mode: "range", from, to, label: `${from}-to-${to}` };
  }
  return { mode: "all", from: "", to: "", label: "all-dates" };
}

function buildDailyWorkReport(person, dateFilter) {
  const pendingTickets = orders
    .filter((order) => order.assignedTo === person.id && !["completed", "cancelled"].includes(order.stage))
    .sort((a, b) => stageLabel(a.stage).localeCompare(stageLabel(b.stage)) || (a.dueDate || "").localeCompare(b.dueDate || ""));
  const completedTickets = orders
    .filter((order) => order.stage === "completed" && (order.assignedTo === person.id || (order.history || []).some((entry) => mentionsStaff(entry, person))) && dateMatchesWorkReport(getOrderCompletedDate(order), dateFilter))
    .sort((a, b) => (a.salesOrderNo || a.id).localeCompare(b.salesOrderNo || b.id));
  const fieldPending = fieldVisits.filter((visit) => visit.assignedTo === person.id && visit.status !== "completed");
  const fieldCompleted = fieldVisits.filter((visit) =>
    visit.assignedTo === person.id && visit.status === "completed" && dateMatchesWorkReport(getFieldVisitCompletedDate(visit), dateFilter)
  );
  const performance = getPerformanceRows().find((row) => row.staff.id === person.id) || {
    score: 0,
    completedTickets: completedTickets.length,
    activeAssignments: pendingTickets.length,
    reportSubmissions: reports.filter((item) => item.submittedBy === person.id).length,
    softwareActivity: 0
  };

  return {
    staff: person,
    date: dateFilter.label,
    dateFilter,
    pendingTickets,
    completedTickets,
    fieldPending,
    fieldCompleted,
    performance,
    salesPendingQuotations: pendingTickets.filter((order) => order.stage === "quotation").length,
    salesPendingOrders: pendingTickets.filter((order) => order.stage === "salesOrder").length
  };
}

function dateMatchesWorkReport(dateValue, dateFilter) {
  if (dateFilter.mode === "all") return true;
  if (!dateValue) return false;
  if (dateFilter.mode === "date") return dateValue === dateFilter.from;
  return dateValue >= dateFilter.from && dateValue <= dateFilter.to;
}

function getOrderCompletedDate(order) {
  return order.completedAt?.slice(0, 10) ||
    order.deliveryDetails?.collection?.confirmedAt?.slice(0, 10) ||
    "";
}

function getFieldVisitCompletedDate(visit) {
  return visit.completedAt?.slice(0, 10) || "";
}

function buildExcelHtml(report) {
  const summaryRows = [
    ["Staff", report.staff.name],
    ["Designation", report.staff.role],
    ["Department", getCompanyDepartment(report.staff.department).label],
    ["Report period", report.date],
    ["Pending tickets", report.pendingTickets.length],
    ["Completed tickets", report.completedTickets.length],
    ["Pending field visits", report.fieldPending.length],
    ["Completed field visits", report.fieldCompleted.length],
    ["Score", report.performance.score],
    ["Report submissions", report.performance.reportSubmissions],
    ["Software activity", report.performance.softwareActivity]
  ];
  if (isSalesStaff(report.staff)) {
    summaryRows.push(["Pending quotations", report.salesPendingQuotations]);
    summaryRows.push(["Pending Sales Orders", report.salesPendingOrders]);
  }

  return `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        ${buildExcelSection("Summary", ["Metric", "Value"], summaryRows)}
        ${buildExcelSection("Pending Tickets", ticketHeaders(), report.pendingTickets.map(ticketRow))}
        ${buildExcelSection("Completed Tickets", ticketHeaders(), report.completedTickets.map(ticketRow))}
        ${buildExcelSection("Pending Field Work", fieldHeaders(), report.fieldPending.map(fieldVisitRow))}
        ${buildExcelSection("Completed Field Work", fieldHeaders(), report.fieldCompleted.map(fieldVisitRow))}
      </body>
    </html>
  `;
}

function buildExcelSection(title, headers, rows) {
  const bodyRows = rows.length ? rows : [["No records"]];
  return `
    <h2>${escapeHtml(title)}</h2>
    <table border="1">
      <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
      <tbody>${bodyRows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(String(cell ?? ""))}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <br>
  `;
}

function ticketHeaders() {
  return ["Ticket ID", "Customer", "Quotation No", "Sales Order No", "Stage", "Material", "Priority", "Due date", "Assigned to", "Notes"];
}

function ticketRow(order) {
  return [
    order.id,
    order.customerName,
    order.quotationNo,
    order.salesOrderNo,
    stageLabel(order.stage),
    order.materialCategory,
    order.priority,
    order.dueDate,
    getStaffName(order.assignedTo),
    [order.notes?.preSales, order.notes?.sales, order.notes?.purchase, order.notes?.packing, order.notes?.billingDelivery].filter(Boolean).join(" | ")
  ];
}

function fieldHeaders() {
  return ["Visit ID", "Type", "Contact", "Phone", "Location", "Next visit", "Status", "Details"];
}

function fieldVisitRow(visit) {
  return [
    visit.id,
    visit.type === "site" ? "Construction site" : "Engineer / architect",
    visit.contactName,
    visit.contactPhone,
    visit.location,
    visit.nextVisitDate,
    visit.status,
    visit.notes
  ];
}

function exportFieldVisitData() {
  const visits = getFieldExportVisits();
  const rows = visits.map((visit) => [
    visit.id,
    visit.type === "site" ? "Construction site / homeowner" : "Engineer / architect office",
    visit.visitDate,
    visit.contactName,
    visit.contactPhone,
    visit.location,
    visit.assignedTo ? getStaffName(visit.assignedTo) : "",
    visit.homeownerName,
    visit.constructionStage,
    visit.projectName,
    visit.materialDate,
    visit.professionalType,
    visit.organization,
    visit.nextVisitDate,
    visit.status,
    visit.linkedOrderId,
    visit.notes
  ]);
  const html = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        ${buildExcelSection("Field Visit Data", [
          "Visit ID", "Type", "Visit date", "Contact name", "Mobile number", "Location", "Assigned staff",
          "Homeowner", "Construction stage", "Project / site", "Expected material date", "Professional type",
          "Office / firm", "Next visit date", "Status", "Linked ticket", "Notes"
        ], rows)}
      </body>
    </html>
  `;
  downloadExcelFile(html, `${currentUser.name.replace(/\s+/g, "-")}-field-visits.xls`);
  elements.fieldVisitMessage.textContent = "Field visit Excel exported.";
  showExperienceMessage("Field export ready", currentUser.name, "Visit data Excel file has been downloaded.");
}

function exportFieldCustomerDatabase() {
  const contacts = new Map();
  getFieldExportVisits().forEach((visit) => {
    const key = `${visit.contactPhone || ""}-${visit.contactName || ""}`.toLowerCase();
    if (!contacts.has(key)) {
      contacts.set(key, {
        contactName: visit.contactName,
        contactPhone: visit.contactPhone,
        customerType: visit.type === "site" ? "Home owner / site" : visit.professionalType || "Professional",
        homeownerName: visit.homeownerName,
        organization: visit.organization,
        location: visit.location,
        constructionStage: visit.constructionStage,
        projectName: visit.projectName,
        materialDate: visit.materialDate,
        firstVisit: visit.visitDate,
        lastVisit: visit.visitDate,
        nextVisitDate: visit.nextVisitDate,
        status: visit.status,
        assignedTo: visit.assignedTo,
        notes: visit.notes
      });
      return;
    }
    const contact = contacts.get(key);
    if (visit.visitDate && (!contact.firstVisit || visit.visitDate < contact.firstVisit)) contact.firstVisit = visit.visitDate;
    if (visit.visitDate && (!contact.lastVisit || visit.visitDate > contact.lastVisit)) contact.lastVisit = visit.visitDate;
    if (visit.nextVisitDate && (!contact.nextVisitDate || visit.nextVisitDate < contact.nextVisitDate)) contact.nextVisitDate = visit.nextVisitDate;
    contact.notes = [contact.notes, visit.notes].filter(Boolean).join(" | ");
  });

  const rows = [...contacts.values()].map((contact) => [
    contact.contactName,
    contact.contactPhone,
    contact.customerType,
    contact.homeownerName,
    contact.organization,
    contact.location,
    contact.constructionStage,
    contact.projectName,
    contact.materialDate,
    contact.firstVisit,
    contact.lastVisit,
    contact.nextVisitDate,
    contact.status,
    contact.assignedTo ? getStaffName(contact.assignedTo) : "",
    contact.notes
  ]);
  const html = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        ${buildExcelSection("Field Customer Database", [
          "Contact name", "Mobile number", "Customer type", "Homeowner", "Office / firm", "Location",
          "Construction stage", "Project / site", "Expected material date", "First visit", "Last visit",
          "Next visit", "Status", "Assigned staff", "Notes"
        ], rows)}
      </body>
    </html>
  `;
  downloadExcelFile(html, `${currentUser.name.replace(/\s+/g, "-")}-customer-database.xls`);
  elements.fieldVisitMessage.textContent = "Customer database Excel exported.";
  showExperienceMessage("Customer database ready", currentUser.name, "Customer database Excel file has been downloaded.");
}

function getFieldExportVisits() {
  return fieldVisits
    .filter((visit) => hasAdminAccess() || visit.assignedTo === currentUser.id || visit.createdBy === currentUser.id)
    .sort((a, b) => (b.visitDate || "").localeCompare(a.visitDate || ""));
}

function downloadExcelFile(html, fileName) {
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function readReportFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        dataUrl: reader.result
      });
    };
    reader.onerror = () => {
      resolve({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        dataUrl: ""
      });
    };
    reader.readAsDataURL(file);
  });
}

function renderReportStats() {
  if (!elements.statReportsToday) return;
  const today = getToday();
  const visibleReports = getVisibleReports();
  elements.statReportsToday.textContent = visibleReports.filter((report) => report.reportDate === today).length;
  elements.statBillingReports.textContent = visibleReports.filter((report) => report.department === "billing").length;
  elements.statPurchaseReports.textContent = visibleReports.filter((report) => ["purchase", "procurement"].includes(report.department)).length;
  elements.statSalesReports.textContent = visibleReports.filter((report) => report.department === "sales").length;
}

function updateReportDateFilterVisibility() {
  const period = elements.reportPeriodFilter.value;
  elements.reportDailyFilterField.classList.toggle("is-hidden", period !== "daily");
  elements.reportMonthFilterField.classList.toggle("is-hidden", period !== "monthly");
  elements.reportFromFilterField.classList.toggle("is-hidden", period !== "range");
  elements.reportToFilterField.classList.toggle("is-hidden", period !== "range");
}

function renderCollectionSummary() {
  elements.accountsCollectionSummary?.classList.add("is-hidden");
}

function updateSalesReportFilterVisibility() {
  const period = elements.salesReportPeriod.value;
  elements.salesReportDateField.classList.toggle("is-hidden", period !== "daily");
  elements.salesReportMonthField.classList.toggle("is-hidden", period !== "monthly");
}

function renderSalesReports() {
  if (!canUseReports()) return;
  const records = getSalesReportRecords();
  const filtered = records.filter((record) => salesReportDateMatches(record));
  const cashTotal = sumRecords(filtered, "cashAmount");
  const bankTotal = sumRecords(filtered, "bankAmount");
  const creditTotal = sumRecords(filtered, "creditAmount");
  const grandTotal = cashTotal + bankTotal;

  elements.reportCashSales.textContent = formatCurrency(cashTotal);
  elements.reportBankSales.textContent = formatCurrency(bankTotal);
  elements.reportCreditSales.textContent = formatCurrency(creditTotal);
  elements.reportTotalSales.textContent = formatCurrency(grandTotal);
  elements.accountsEntryPanel.classList.toggle("is-hidden", !isAccountsStaff(currentUser) && !hasAdminAccess());
  renderReportMonthlyGraph(records);
  renderStaffSalesReport(filtered);
  renderLedgerList();
  renderOfficialDocuments();
}

function getSalesReportRecords() {
  const invoiceRecords = orders
    .map((order) => {
      const collection = order.deliveryDetails?.collection;
      if (!collection?.confirmed) return null;
      const date = localDateKey(collection.receivedDate || collection.confirmedAt || order.completedAt || order.updatedAt || order.createdAt);
      const cashAmount = Number(collection.cashAmount ?? (collection.mode === "Cash" ? collection.amount : 0)) || 0;
      const bankAmount = Number(collection.bankAmount ?? (["Bank", "Cheque"].includes(collection.mode) ? collection.amount : 0)) || 0;
      const creditAmount = Number(collection.creditAmount || 0) || 0;
      return {
        order,
        date,
        monthKey: date.slice(0, 7),
        staffId: getResponsibleSalesmanId(order),
        customerName: order.customerName || "Customer",
        invoiceNo: order.deliveryDetails?.invoiceNo || order.invoiceNo || "",
        cashAmount,
        bankAmount,
        creditAmount,
        total: cashAmount + bankAmount + creditAmount
      };
    })
    .filter(Boolean);
  const olderCreditRecords = creditReceipts.filter(hasValidAccountsReference).map((receipt) => {
    const isBank = ["Bank", "Cheque"].includes(receipt.mode);
    const amount = Number(receipt.amount) || 0;
    const order = orders.find((item) => item.id === receipt.orderId);
    const manualCredit = manualCredits.find((item) => item.id === receipt.manualCreditId);
    return {
      receipt,
      date: receipt.date,
      monthKey: receipt.date.slice(0, 7),
      staffId: order ? getResponsibleSalesmanId(order) : manualCredit?.salesmanId || receipt.receivedBy || "",
      customerName: receipt.customerName || "Older credit",
      invoiceNo: receipt.against || receipt.reference || "",
      cashAmount: receipt.mode === "Cash" ? amount : 0,
      bankAmount: isBank ? amount : 0,
      creditAmount: 0,
      total: amount,
      olderCredit: true
    };
  });
  return [...invoiceRecords, ...olderCreditRecords]
    .sort((a, b) => b.date.localeCompare(a.date));
}

function salesReportDateMatches(record) {
  if (elements.salesReportPeriod.value === "monthly") {
    return record.monthKey === (elements.salesReportMonth.value || getToday().slice(0, 7));
  }
  return record.date === (elements.salesReportDate.value || getToday());
}

function sumRecords(records, field) {
  return records.reduce((sum, record) => sum + Number(record[field] || 0), 0);
}

function renderReportMonthlyGraph(records) {
  const months = getRecentMonthKeys(6);
  const monthlyValues = months.map((monthKey) => ({
    monthKey,
    label: formatMonthLabel(monthKey),
    total: records.filter((record) => record.monthKey === monthKey).reduce((sum, record) => sum + record.total, 0)
  }));
  const maxValue = Math.max(...monthlyValues.map((item) => item.total), 1);
  elements.reportMonthlySalesGraph.innerHTML = monthlyValues.map((item) => {
    const height = item.total ? Math.max(8, Math.round((item.total / maxValue) * 100)) : 0;
    return `
      <div class="sales-bar-item">
        <div class="sales-bar-track"><span style="height: ${height}%"></span></div>
        <strong>${escapeHtml(formatShortCurrency(item.total))}</strong>
        <em>${escapeHtml(item.label)}</em>
      </div>
    `;
  }).join("");
}

function renderStaffSalesReport(records) {
  const grouped = staff
    .filter((person) => isSalesStaff(person) || records.some((record) => record.staffId === person.id))
    .map((person) => {
      const staffRecords = records.filter((record) => record.staffId === person.id);
      const cash = sumRecords(staffRecords, "cashAmount");
      const bank = sumRecords(staffRecords, "bankAmount");
      const credit = sumRecords(staffRecords, "creditAmount");
      return { person, records: staffRecords, cash, bank, credit, total: cash + bank + credit };
    })
    .filter((row) => row.total > 0 || isSalesStaff(row.person))
    .sort((a, b) => b.total - a.total || a.person.name.localeCompare(b.person.name));

  elements.staffSalesReportList.innerHTML = grouped.length ? grouped.map((row) => `
    <article class="report-card sales-staff-card">
      <header>
        <div>
          <h3>${escapeHtml(row.person.name)}</h3>
          <p>${escapeHtml(row.person.role)} - ${row.records.length} invoices</p>
        </div>
        <span class="pill">${formatCurrency(row.total)}</span>
      </header>
      <div class="report-values sales-report-values">
        <span><strong>Cash:</strong> ${formatCurrency(row.cash)}</span>
        <span><strong>Bank:</strong> ${formatCurrency(row.bank)}</span>
        <span><strong>Credit:</strong> ${formatCurrency(row.credit)}</span>
      </div>
      <div class="sales-report-invoices">
        ${row.records.slice(0, 4).map((record) => `
          <span>${escapeHtml(record.invoiceNo || record.order?.id || record.receipt?.id || "Receipt")} - ${escapeHtml(record.customerName)} - ${formatCurrency(record.total)}</span>
        `).join("") || "<span>No sales in selected period</span>"}
      </div>
    </article>
  `).join("") : '<div class="empty-column">No sales found for this period</div>';
}

function exportSalesReport() {
  if (!canUseReports()) return;
  const records = getSalesReportRecords().filter((record) => salesReportDateMatches(record));
  const periodLabel = elements.salesReportPeriod.value === "monthly"
    ? elements.salesReportMonth.value || getToday().slice(0, 7)
    : elements.salesReportDate.value || getToday();
  const rows = records.map((record) => [
    record.date,
    getStaffName(record.staffId),
    record.customerName,
    record.order?.salesOrderNo || record.receipt?.against || "",
    record.invoiceNo,
    record.cashAmount,
    record.bankAmount,
    record.creditAmount,
    record.total
  ]);
  const staffRows = staff
    .map((person) => {
      const staffRecords = records.filter((record) => record.staffId === person.id);
      const cash = sumRecords(staffRecords, "cashAmount");
      const bank = sumRecords(staffRecords, "bankAmount");
      const credit = sumRecords(staffRecords, "creditAmount");
      return [person.name, person.role, cash, bank, credit, cash + bank + credit, staffRecords.length];
    })
    .filter((row) => Number(row[5]) > 0);
  const html = `
    <html><head><meta charset="utf-8"></head><body>
      ${buildExcelSection("Sales Summary", ["Metric", "Value"], [
        ["Period", periodLabel],
        ["Cash sales", sumRecords(records, "cashAmount")],
        ["Bank sales", sumRecords(records, "bankAmount")],
        ["Credit sales", sumRecords(records, "creditAmount")],
        ["Verified old credit cash/bank inflow included", "Yes"],
        ["Total cash/bank inflow", sumRecords(records, "cashAmount") + sumRecords(records, "bankAmount")]
      ])}
      ${buildExcelSection("Staff Sales", ["Staff", "Designation", "Cash", "Bank", "Credit", "Total", "Invoices"], staffRows)}
      ${buildExcelSection("Invoice Details", ["Date", "Sales staff", "Customer", "SOD", "Invoice", "Cash", "Bank", "Credit", "Total"], rows)}
    </body></html>`;
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `EasyOps-sales-report-${periodLabel}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showExperienceMessage("Sales report exported", "Excel file ready", `Report period: ${periodLabel}`);
}

function renderCreditCollection() {
  if (!canUseCreditCollection()) return;
  renderManualCreditControls();
  const rows = getCreditCollectionRows();
  const canSeeAll = (hasAdminAccess() || isAccountsStaff(currentUser)) && elements.creditCollectionScope.value === "all";
  const visibleRows = rows.filter((row) => canSeeAll || row.salesmanId === currentUser.id);
  const activeRows = visibleRows.filter((row) => row.outstanding > 0 || row.pendingVerification > 0);
  const historySearch = String(elements.creditHistorySearch?.value || "").trim().toLowerCase();
  const historyRows = visibleRows
    .filter((row) => row.outstanding <= 0 && row.pendingVerification <= 0)
    .filter((row) => !historySearch || creditHistorySearchText(row).includes(historySearch));
  const pending = visibleRows.reduce((sum, row) => sum + row.outstanding, 0);
  const overdue = visibleRows.filter((row) => row.outstanding > 0 && row.ageDays > 10).reduce((sum, row) => sum + row.outstanding, 0);
  const underVerification = visibleRows.reduce((sum, row) => sum + row.pendingVerification, 0);
  const collected = creditReceipts
    .filter(hasValidAccountsReference)
    .filter((receipt) => visibleRows.some((row) => isReceiptForCreditRow(receipt, row)))
    .reduce((sum, receipt) => sum + Number(receipt.amount || 0), 0);
  const discount = creditReceipts
    .filter(hasValidAccountsReference)
    .filter((receipt) => visibleRows.some((row) => isReceiptForCreditRow(receipt, row)))
    .reduce((sum, receipt) => sum + Number(receipt.discount || 0), 0);

  elements.creditPendingTotal.textContent = formatCurrency(pending);
  elements.creditOverdueTotal.textContent = formatCurrency(overdue);
  elements.creditCollectedTotal.textContent = formatCurrency(collected);
  elements.creditDiscountTotal.textContent = formatCurrency(discount);
  renderCreditCollectionAlert({ pending, overdue, collected, discount, underVerification, count: activeRows.length });

  elements.creditCollectionScope.disabled = !hasAdminAccess() && !isAccountsStaff(currentUser);
  elements.creditCollectionList.innerHTML = activeRows.length ? activeRows.map(renderCreditCollectionCard).join("") : '<div class="empty-column">No pending credit collection</div>';
  elements.creditHistoryList.innerHTML = historyRows.length ? historyRows.map((row) => renderCreditCollectionCard(row, true)).join("") : '<div class="empty-column">No cleared credit history found</div>';
}

function renderManualCreditControls() {
  const canCreate = hasAdminAccess() || isAccountsStaff(currentUser);
  elements.manualCreditPanel.classList.toggle("is-hidden", !canCreate);
  if (!canCreate) return;
  const salesStaff = staff.filter(isSalesStaff);
  elements.manualCreditSalesman.innerHTML = salesStaff.map((person) =>
    `<option value="${escapeHtml(person.id)}">${escapeHtml(person.name)} - ${escapeHtml(person.role)}</option>`
  ).join("");
  const dateField = elements.manualCreditForm.querySelector('[name="creditDate"]');
  if (dateField && !dateField.value) dateField.value = getToday();
}

function creditHistorySearchText(row) {
  return [
    row.customerName,
    row.salesOrderNo,
    row.id,
    row.invoiceNo,
    row.against,
    getStaffName(row.salesmanId),
    row.receipts.map((receipt) => receipt.accountsReference || receipt.reference || "").join(" ")
  ].filter(Boolean).join(" ").toLowerCase();
}

function renderCreditCollectionAlert(summary) {
  if (!elements.creditAlertChart || !elements.creditAlertBars) return;
  const normalPending = Math.max(0, summary.pending - summary.overdue);
  const segments = [
    { label: "Verified collected", value: summary.collected, color: "#0f8a83" },
    { label: "Under verification", value: summary.underVerification, color: "#c78522" },
    { label: "Pending", value: normalPending, color: "#2d6cdf" },
    { label: "Over 10 days", value: summary.overdue, color: "#d64a4a" }
  ];
  const chartTotal = segments.reduce((sum, segment) => sum + segment.value, 0);
  const alertText = summary.overdue > 0
    ? `${formatCurrency(summary.overdue)} needs urgent collection follow-up.`
    : summary.pending > 0
      ? `${formatCurrency(summary.pending)} is still pending collection.`
      : "No pending credit collection right now.";

  elements.creditAlertTitle.textContent = summary.count ? `${summary.count} credit account${summary.count === 1 ? "" : "s"} to watch` : "No credit pressure";
  elements.creditAlertNote.textContent = alertText;
  elements.creditAlertChart.setAttribute("aria-label", `Credit collection graph. Pending ${formatCurrency(summary.pending)}, overdue ${formatCurrency(summary.overdue)}, under verification ${formatCurrency(summary.underVerification)}, collected ${formatCurrency(summary.collected)}.`);

  if (!chartTotal) {
    elements.creditAlertChart.style.background = "#e7eef3";
  } else {
    let cursor = 0;
    const gradientStops = segments
      .filter((segment) => segment.value > 0)
      .map((segment) => {
        const start = cursor;
        const end = cursor + (segment.value / chartTotal) * 100;
        cursor = end;
        return `${segment.color} ${start}% ${end}%`;
      })
      .join(", ");
    elements.creditAlertChart.style.background = `conic-gradient(${gradientStops})`;
  }

  elements.creditAlertBars.innerHTML = segments.map((segment) => {
    const percent = chartTotal ? Math.round((segment.value / chartTotal) * 100) : 0;
    return `
      <div class="credit-alert-bar">
        <div>
          <span><i style="background: ${segment.color}"></i>${segment.label}</span>
          <strong>${formatCurrency(segment.value)}</strong>
        </div>
        <meter min="0" max="100" value="${percent}"></meter>
      </div>`;
  }).join("");
}

function getCreditCollectionRows() {
  const invoiceRows = orders
    .map((order) => {
      const collection = order.deliveryDetails?.collection;
      const creditAmount = Number(collection?.creditAmount || 0);
      if (!collection?.confirmed || creditAmount <= 0) return null;
      const receipts = creditReceipts.filter((receipt) => receipt.orderId === order.id);
      const verifiedReceipts = receipts.filter(hasValidAccountsReference);
      const pendingReceipts = receipts.filter((receipt) => !hasValidAccountsReference(receipt));
      const received = verifiedReceipts.reduce((sum, receipt) => sum + Number(receipt.amount || 0), 0);
      const discount = verifiedReceipts.reduce((sum, receipt) => sum + Number(receipt.discount || 0), 0);
      const pendingVerification = pendingReceipts.reduce((sum, receipt) => sum + Number(receipt.amount || 0) + Number(receipt.discount || 0), 0);
      const outstanding = Math.max(0, creditAmount - received - discount);
      const creditDate = localDateKey(collection.receivedDate || collection.confirmedAt || order.completedAt || order.createdAt);
      return {
        source: "order",
        id: order.id,
        order,
        customerName: order.customerName,
        salesOrderNo: order.salesOrderNo || order.id,
        invoiceNo: order.deliveryDetails?.invoiceNo || order.invoiceNo || "No invoice",
        against: order.deliveryDetails?.invoiceNo || order.invoiceNo || order.salesOrderNo || order.id,
        receipts,
        creditAmount,
        received,
        discount,
        pendingVerification,
        outstanding,
        creditDate,
        ageDays: daysBetween(creditDate, getToday()),
        salesmanId: getResponsibleSalesmanId(order)
      };
    })
    .filter(Boolean);
  const manualRows = manualCredits
    .map((credit) => {
      const creditAmount = Number(credit.amount || 0);
      if (creditAmount <= 0) return null;
      const receipts = creditReceipts.filter((receipt) => receipt.manualCreditId === credit.id);
      const verifiedReceipts = receipts.filter(hasValidAccountsReference);
      const pendingReceipts = receipts.filter((receipt) => !hasValidAccountsReference(receipt));
      const received = verifiedReceipts.reduce((sum, receipt) => sum + Number(receipt.amount || 0), 0);
      const discount = verifiedReceipts.reduce((sum, receipt) => sum + Number(receipt.discount || 0), 0);
      const pendingVerification = pendingReceipts.reduce((sum, receipt) => sum + Number(receipt.amount || 0) + Number(receipt.discount || 0), 0);
      const outstanding = Math.max(0, creditAmount - received - discount);
      const creditDate = localDateKey(credit.creditDate || credit.createdAt);
      return {
        source: "manual",
        id: credit.id,
        customerName: credit.customerName,
        salesOrderNo: credit.against || credit.id,
        invoiceNo: credit.against || "Old credit",
        against: credit.against,
        notes: credit.notes,
        receipts,
        creditAmount,
        received,
        discount,
        pendingVerification,
        outstanding,
        creditDate,
        ageDays: daysBetween(creditDate, getToday()),
        salesmanId: credit.salesmanId
      };
    })
    .filter(Boolean);
  return [...invoiceRows, ...manualRows]
    .sort((a, b) => b.ageDays - a.ageDays || b.outstanding - a.outstanding);
}

function isReceiptForCreditRow(receipt, row) {
  return row.source === "manual"
    ? receipt.manualCreditId === row.id
    : receipt.orderId === row.id;
}

function renderCreditCollectionCard(row, historyMode = false) {
  const overdue = row.outstanding > 0 && row.ageDays > 10;
  return `
    <article class="report-card credit-card${overdue ? " is-overdue" : ""}${historyMode ? " is-cleared" : ""}">
      <header>
        <div>
          <h3>${escapeHtml(row.customerName)}</h3>
          <p>${escapeHtml(row.salesOrderNo || row.id)} - ${escapeHtml(row.invoiceNo || "No invoice")}</p>
        </div>
        <span class="pill">${historyMode ? "Cleared" : `${row.ageDays} days`}</span>
      </header>
      <div class="report-values sales-report-values">
        <span><strong>Sales staff:</strong> ${escapeHtml(getStaffName(row.salesmanId))}</span>
        <span><strong>Credit:</strong> ${formatCurrency(row.creditAmount)}</span>
        <span><strong>Outstanding:</strong> ${formatCurrency(row.outstanding)}</span>
        <span><strong>Collected:</strong> ${formatCurrency(row.received)}</span>
        <span><strong>Discount:</strong> ${formatCurrency(row.discount)}</span>
        <span><strong>Credit date:</strong> ${escapeHtml(formatDate(row.creditDate))}</span>
      </div>
      ${row.notes ? `<p class="muted-line">${escapeHtml(row.notes)}</p>` : ""}
      ${historyMode ? "" : `<form class="credit-collection-form" data-credit-source="${escapeHtml(row.source)}" data-credit-id="${escapeHtml(row.id)}">
        <input type="date" name="date" value="${escapeHtml(getToday())}" required>
        <select name="mode"><option>Cash</option><option>Bank</option><option>Cheque</option></select>
        <input name="amount" type="number" min="0" step="0.01" placeholder="Received amount" required>
        <input name="discount" type="number" min="0" step="0.01" placeholder="Discount">
        <input name="reference" maxlength="100" placeholder="Collection note / staff ref optional">
        <button class="primary-button" type="submit">Save collection</button>
      </form>`}
      <div class="sales-report-invoices">
        ${row.receipts.map(renderCreditReceiptStatus).join("") || "<span>No collection entered yet</span>"}
      </div>
    </article>`;
}

function saveCreditCollectionReceipt(event) {
  event.preventDefault();
  if (!canUseCreditCollection()) return;
  const verifyForm = event.target.closest("[data-credit-verify-receipt-id]");
  if (verifyForm) {
    saveCreditReceiptAccountsReference(verifyForm);
    return;
  }
  const form = event.target.closest("[data-credit-id]");
  if (!form) return;
  const source = form.dataset.creditSource || "order";
  const order = source === "order" ? orders.find((item) => item.id === form.dataset.creditId) : null;
  const manualCredit = source === "manual" ? manualCredits.find((item) => item.id === form.dataset.creditId) : null;
  if (source === "order" && !order) return;
  if (source === "manual" && !manualCredit) return;
  const formData = new FormData(form);
  const amount = Number(formData.get("amount")) || 0;
  const discount = Number(formData.get("discount")) || 0;
  if (amount <= 0 && discount <= 0) return;
  const customerName = order?.customerName || manualCredit?.customerName || "Customer";
  const against = order
    ? order.deliveryDetails?.invoiceNo || order.invoiceNo || order.salesOrderNo || order.id
    : manualCredit.against || manualCredit.id;
  const receipt = {
    id: createSequenceId("CR", creditReceipts),
    orderId: order?.id || "",
    manualCreditId: manualCredit?.id || "",
    date: formData.get("date") || getToday(),
    customerName,
    mode: formData.get("mode") || "Cash",
    amount,
    discount,
    reference: String(formData.get("reference") || "").trim(),
    accountsReference: "",
    accountsVerifiedBy: "",
    accountsVerifiedAt: "",
    against,
    notes: "Credit collection",
    receivedBy: currentUser.id,
    receivedByName: currentUser.name,
    createdAt: new Date().toISOString()
  };
  creditReceipts = [receipt, ...creditReceipts];
  persistCreditReceipts();
  form.reset();
  showExperienceMessage("Credit collection saved", customerName, `${formatCurrency(amount)} received${discount ? `, ${formatCurrency(discount)} discount` : ""}.`);
  renderCreditCollection();
  renderSalesReports();
}

function openManualCreditForm() {
  if (!hasAdminAccess() && !isAccountsStaff(currentUser)) return;
  elements.manualCreditForm.classList.remove("is-hidden");
  const dateField = elements.manualCreditForm.querySelector('[name="creditDate"]');
  if (dateField && !dateField.value) dateField.value = getToday();
  elements.manualCreditForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.manualCreditForm.querySelector('[name="customerName"]')?.focus(), 120);
}

function closeManualCreditForm() {
  elements.manualCreditForm.classList.add("is-hidden");
}

function saveManualOldCredit(event) {
  event.preventDefault();
  if (!hasAdminAccess() && !isAccountsStaff(currentUser)) return;
  const formData = new FormData(elements.manualCreditForm);
  const amount = Number(formData.get("amount")) || 0;
  const customerName = String(formData.get("customerName") || "").trim();
  const salesmanId = String(formData.get("salesmanId") || "").trim();
  const against = String(formData.get("against") || "").trim();
  const creditDate = formData.get("creditDate") || getToday();
  if (!customerName || !salesmanId || !against || amount <= 0) return;
  const credit = {
    id: createSequenceId("OC", manualCredits),
    customerName,
    salesmanId,
    amount,
    creditDate,
    against,
    notes: String(formData.get("notes") || "").trim(),
    createdBy: currentUser.id,
    createdByName: currentUser.name,
    createdAt: new Date().toISOString()
  };
  manualCredits = [credit, ...manualCredits];
  persistManualCredits();
  elements.manualCreditForm.reset();
  elements.manualCreditForm.classList.add("is-hidden");
  showExperienceMessage("Old credit assigned", customerName, `${formatCurrency(amount)} assigned to ${getStaffName(salesmanId)}.`);
  renderCreditCollection();
}

function renderCreditReceiptStatus(receipt) {
  const verified = hasValidAccountsReference(receipt);
  const status = verified ? `Accounts ref: ${receipt.accountsReference}` : "Under verification";
  const verifyControl = (!verified && canVerifyCreditCollection())
    ? `<form class="credit-reference-form" data-credit-verify-receipt-id="${escapeHtml(receipt.id)}">
        <input name="accountsReference" maxlength="100" placeholder="Accounts receipt reference" required>
        <button class="ghost-button" type="submit">Verify</button>
      </form>`
    : "";
  return `
    <div class="credit-receipt-status${verified ? " is-verified" : " is-pending"}">
      <span>${escapeHtml(formatDate(receipt.date))} - ${escapeHtml(receipt.mode)} ${formatCurrency(receipt.amount)}${Number(receipt.discount || 0) ? ` - Discount ${formatCurrency(receipt.discount)}` : ""} - ${escapeHtml(status)}</span>
      ${verifyControl}
    </div>`;
}

function saveCreditReceiptAccountsReference(form) {
  if (!canVerifyCreditCollection()) return;
  const receipt = creditReceipts.find((item) => item.id === form.dataset.creditVerifyReceiptId);
  if (!receipt) return;
  const formData = new FormData(form);
  const accountsReference = String(formData.get("accountsReference") || "").trim();
  if (accountsReference.length < 3) return;
  receipt.accountsReference = accountsReference;
  receipt.accountsVerifiedBy = currentUser.id;
  receipt.accountsVerifiedAt = new Date().toISOString();
  persistCreditReceipts();
  showExperienceMessage("Credit verified", receipt.customerName, `Accounts reference ${accountsReference} saved.`);
  renderCreditCollection();
  renderSalesReports();
}

function hasValidAccountsReference(receipt) {
  return String(receipt?.accountsReference || "").trim().length >= 3;
}

function daysBetween(fromDate, toDate) {
  const from = new Date(fromDate);
  const to = new Date(toDate);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return 0;
  return Math.max(0, Math.floor((to - from) / 86400000));
}

function openLedgerForm() {
  if (!canUseReports()) return;
  elements.ledgerForm.classList.remove("is-hidden");
  elements.ledgerForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.ledgerFields.date.focus(), 120);
}

function closeLedgerForm() {
  elements.ledgerForm.classList.add("is-hidden");
  setLedgerMessage("");
}

async function saveLedgerEntry(event) {
  event.preventDefault();
  if (!canUseReports()) return;
  setLedgerMessage("Saving ledger files...");
  const cashFile = elements.ledgerFields.cashFile.files[0];
  const bankFile = elements.ledgerFields.bankFile.files[0];
  const salesFile = elements.ledgerFields.salesFile.files[0];
  const purchaseFile = elements.ledgerFields.purchaseFile.files[0];
  if (!cashFile || !bankFile || !salesFile || !purchaseFile) {
    setLedgerMessage("Upload cash ledger, bank ledger, daily sales report, and purchase report PDFs.", true);
    return;
  }
  if (cashFile.type && cashFile.type !== "application/pdf") {
    setLedgerMessage("Upload the cash ledger as PDF.", true);
    return;
  }
  if (bankFile.type && bankFile.type !== "application/pdf") {
    setLedgerMessage("Upload the bank ledger as PDF.", true);
    return;
  }
  if (salesFile.type && salesFile.type !== "application/pdf") {
    setLedgerMessage("Upload the daily sales report as PDF.", true);
    return;
  }
  if (purchaseFile.type && purchaseFile.type !== "application/pdf") {
    setLedgerMessage("Upload the purchase report as PDF.", true);
    return;
  }
  try {
    const entryId = createSequenceId("LED", ledgerEntries);
    const cashFileMeta = await saveLedgerUploadFile(entryId, "cash", cashFile);
    const bankFileMeta = await saveLedgerUploadFile(entryId, "bank", bankFile);
    const salesFileMeta = await saveLedgerUploadFile(entryId, "sales", salesFile);
    const purchaseFileMeta = await saveLedgerUploadFile(entryId, "purchase", purchaseFile);
    const entry = {
      id: entryId,
      date: elements.ledgerFields.date.value,
      cashBalance: Number(elements.ledgerFields.cashBalance.value) || 0,
      bankBalance: Number(elements.ledgerFields.bankBalance.value) || 0,
      cashFile: cashFileMeta,
      bankFile: bankFileMeta,
      salesFile: salesFileMeta,
      purchaseFile: purchaseFileMeta,
      notes: elements.ledgerFields.notes.value.trim(),
      submittedBy: currentUser.id,
      submittedByName: currentUser.name,
      submittedAt: new Date().toISOString()
    };
    ledgerEntries = [entry, ...ledgerEntries.filter((item) => item.date !== entry.date)];
    persistLedgerEntries();
    elements.ledgerForm.reset();
    elements.ledgerFields.date.value = getToday();
    setLedgerMessage("Cash ledger, bank ledger, daily sales report, and purchase report saved for admin review.");
    elements.ledgerForm.classList.add("is-hidden");
    renderSalesReports();
  } catch (error) {
    console.error("Ledger save failed", error);
    setLedgerMessage("Ledger could not be saved. Please try smaller PDFs or upload again.", true);
  }
}

async function saveLedgerUploadFile(entryId, fileKind, file) {
  const fileId = `${entryId}-${fileKind}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  await saveLedgerFile(fileId, file);
  return {
    id: fileId,
    name: file.name,
    type: file.type || "application/pdf",
    size: file.size,
    stored: true
  };
}

function renderLedgerList() {
  const visible = ledgerEntries
    .filter((entry) => salesReportPeriodMatchesDate(entry.date))
    .sort((a, b) => b.date.localeCompare(a.date));
  elements.ledgerList.innerHTML = visible.length ? visible.map((entry) => `
    <article class="report-card ledger-card">
      <header>
        <div>
          <h3>${escapeHtml(formatDate(entry.date))}</h3>
          <p>Submitted by ${escapeHtml(entry.submittedByName || getStaffName(entry.submittedBy))}</p>
        </div>
        <span class="pill">${escapeHtml(entry.id)}</span>
      </header>
      <div class="report-values sales-report-values">
        <span><strong>Cash balance:</strong> ${formatCurrency(entry.cashBalance)}</span>
        <span><strong>Bank balance:</strong> ${formatCurrency(entry.bankBalance)}</span>
        <span><strong>Notes:</strong> ${escapeHtml(entry.notes || "No notes")}</span>
      </div>
      <div class="product-card-buttons">
        ${renderLedgerFileButtons(entry, "cashFile", "Cash ledger PDF")}
        ${renderLedgerFileButtons(entry, "bankFile", "Bank ledger PDF")}
        ${renderLedgerFileButtons(entry, "salesFile", "Daily sales report PDF")}
        ${renderLedgerFileButtons(entry, "purchaseFile", "Purchase report PDF")}
      </div>
    </article>
  `).join("") : '<div class="empty-column">No ledger uploaded for this period</div>';
}

function renderLedgerFileButtons(entry, key, label) {
  const file = entry[key];
  if (file?.id) {
    return `
      <span class="proforma-file-chip">
        <span>${escapeHtml(label)} - ${escapeHtml(file.name || "Uploaded PDF")}</span>
        <button class="ghost-button mini-button" type="button" data-ledger-file-action="view" data-entry-id="${escapeHtml(entry.id)}" data-ledger-file-key="${escapeHtml(key)}">View</button>
        <button class="ghost-button mini-button" type="button" data-ledger-file-action="download" data-entry-id="${escapeHtml(entry.id)}" data-ledger-file-key="${escapeHtml(key)}">Download</button>
      </span>`;
  }
  if (file?.dataUrl) {
    return `<a class="ghost-button report-link" href="${file.dataUrl}" target="_blank" download="${escapeHtml(file.name)}">${escapeHtml(label)}</a>`;
  }
  if (file?.legacyDataRemoved) {
    return `<span class="muted-text">${escapeHtml(label)} was too large in old storage. Please upload it again if needed.</span>`;
  }
  return `<span class="muted-text">No ${escapeHtml(label)}</span>`;
}

async function handleLedgerFileAction(event) {
  const button = event.target.closest("[data-ledger-file-action]");
  if (!button) return;
  const entry = ledgerEntries.find((item) => item.id === button.dataset.entryId);
  const fileMeta = entry?.[button.dataset.ledgerFileKey];
  if (!fileMeta?.id) {
    setLedgerMessage("This older ledger file is not available. Please upload it again.", true);
    return;
  }
  const stored = await getLedgerFile(fileMeta.id);
  if (!stored?.file) {
    setLedgerMessage("Ledger file not found. Please upload it again.", true);
    return;
  }
  const url = URL.createObjectURL(stored.file);
  if (button.dataset.ledgerFileAction === "download") {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileMeta.name || stored.fileName || "ledger.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setLedgerMessage("Ledger download started.");
  } else {
    window.open(url, "_blank", "noopener");
    setLedgerMessage("Ledger PDF opened.");
  }
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}

function salesReportPeriodMatchesDate(dateValue) {
  const date = String(dateValue || "");
  if (elements.salesReportPeriod.value === "monthly") {
    return date.slice(0, 7) === (elements.salesReportMonth.value || getToday().slice(0, 7));
  }
  return date === (elements.salesReportDate.value || getToday());
}

async function saveOfficialDocument(event) {
  event.preventDefault();
  if (!canUseReports() || (!isAccountsStaff(currentUser) && !hasAdminAccess())) return;
  const existingId = elements.officialDocumentFields.id.value;
  const existingDocument = officialDocuments.find((item) => item.id === existingId);
  const file = elements.officialDocumentFields.file.files[0];
  if (!file) {
    setOfficialDocumentMessage(existingDocument ? "Upload the renewed official document file." : "Upload the official document or license file.", true);
    return;
  }
  const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
  if (file.type && !allowedTypes.includes(file.type)) {
    setOfficialDocumentMessage("Upload PDF, PNG, JPG, or JPEG files only.", true);
    return;
  }
  try {
    const id = existingDocument?.id || createSequenceId("DOC", officialDocuments);
    const fileId = `${id}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    await saveOfficialDocumentFile(fileId, file);
    const previousFile = existingDocument?.file ? {
      ...existingDocument.file,
      replacedAt: new Date().toISOString(),
      replacedBy: currentUser.id,
      replacedByName: currentUser.name
    } : null;
    const documentRecord = {
      ...(existingDocument || {}),
      id,
      name: elements.officialDocumentFields.name.value.trim(),
      type: elements.officialDocumentFields.type.value,
      authority: elements.officialDocumentFields.authority.value.trim(),
      expiryDate: elements.officialDocumentFields.expiry.value,
      notes: elements.officialDocumentFields.notes.value.trim(),
      file: {
        id: fileId,
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        stored: true
      },
      uploadedBy: existingDocument?.uploadedBy || currentUser.id,
      uploadedByName: existingDocument?.uploadedByName || currentUser.name,
      uploadedAt: existingDocument?.uploadedAt || new Date().toISOString(),
      renewedBy: existingDocument ? currentUser.id : "",
      renewedByName: existingDocument ? currentUser.name : "",
      renewedAt: existingDocument ? new Date().toISOString() : "",
      updatedAt: new Date().toISOString(),
      renewalHistory: existingDocument
        ? [
            {
              renewedAt: new Date().toISOString(),
              renewedBy: currentUser.id,
              renewedByName: currentUser.name,
              previousExpiryDate: existingDocument.expiryDate,
              newExpiryDate: elements.officialDocumentFields.expiry.value,
              previousFile
            },
            ...(existingDocument.renewalHistory || [])
          ].slice(0, 20)
        : []
    };
    officialDocuments = [documentRecord, ...officialDocuments.filter((item) => item.id !== id)];
    persistOfficialDocuments();
    resetOfficialDocumentForm(true);
    setOfficialDocumentMessage(existingDocument ? "Renewed document saved with the new expiry date." : "Official document saved with expiry reminder.");
    renderOfficialDocuments();
  } catch (error) {
    console.error("Official document save failed", error);
    setOfficialDocumentMessage("Document could not be saved. Please try a smaller file or upload again.", true);
  }
}

function resetOfficialDocumentForm(closeForm = true) {
  elements.officialDocumentForm.reset();
  elements.officialDocumentFields.id.value = "";
  elements.officialDocumentFormTitle.textContent = "License or official document";
  elements.saveOfficialDocumentButton.textContent = "Save document";
  elements.officialDocumentForm.classList.remove("is-renewing");
  elements.officialDocumentForm.classList.toggle("is-hidden", closeForm);
  elements.officialDocumentMessage.textContent = "";
  elements.officialDocumentMessage.classList.remove("is-error");
}

function renderOfficialDocuments() {
  const allowed = canUseReports() && (isAccountsStaff(currentUser) || hasAdminAccess());
  elements.officialDocumentsPanel?.classList.toggle("is-hidden", !allowed);
  elements.officialDocumentReviewPanel?.classList.toggle("is-hidden", !allowed);
  if (!allowed) return;
  const sorted = [...officialDocuments].sort((a, b) => getOfficialDocumentDaysLeft(a) - getOfficialDocumentDaysLeft(b));
  const dueSoon = sorted.filter((item) => {
    const daysLeft = getOfficialDocumentDaysLeft(item);
    return daysLeft >= 0 && daysLeft <= 20;
  });
  const expired = sorted.filter((item) => getOfficialDocumentDaysLeft(item) < 0);
  const query = (elements.officialDocumentSearch?.value || "").trim().toLowerCase();
  const visibleDocuments = query
    ? sorted.filter((item) => officialDocumentMatchesSearch(item, query))
    : sorted;
  elements.officialDocumentsDueSoon.textContent = dueSoon.length;
  elements.officialDocumentsExpired.textContent = expired.length;
  elements.officialDocumentList.innerHTML = visibleDocuments.length
    ? visibleDocuments.map(renderOfficialDocumentCard).join("")
    : `<div class="empty-column">${sorted.length ? "No documents found for this search" : "No official documents uploaded yet"}</div>`;
  notifyOfficialDocumentExpiry(dueSoon, expired);
}

function officialDocumentMatchesSearch(documentRecord, query) {
  const daysLeft = getOfficialDocumentDaysLeft(documentRecord);
  const status = getOfficialDocumentExpiryStatus(daysLeft);
  const haystack = [
    documentRecord.id,
    documentRecord.name,
    documentRecord.type,
    documentRecord.authority,
    documentRecord.expiryDate,
    formatDate(documentRecord.expiryDate),
    documentRecord.file?.name,
    documentRecord.notes,
    documentRecord.uploadedByName || getStaffName(documentRecord.uploadedBy),
    status.label
  ].join(" ").toLowerCase();
  return haystack.includes(query);
}

function openOfficialDocumentForm() {
  if (!canUseOfficialDocuments()) return;
  resetOfficialDocumentForm(false);
  elements.officialDocumentForm.classList.remove("is-hidden");
  elements.officialDocumentForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.officialDocumentFields.name.focus(), 120);
}

function renderOfficialDocumentCard(documentRecord) {
  const daysLeft = getOfficialDocumentDaysLeft(documentRecord);
  const status = getOfficialDocumentExpiryStatus(daysLeft);
  return `
    <article class="report-card official-document-card ${status.className}" data-official-document-id="${escapeHtml(documentRecord.id)}">
      <header>
        <div>
          <h3>${escapeHtml(documentRecord.name)}</h3>
          <p>${escapeHtml(documentRecord.type)}${documentRecord.authority ? ` - ${escapeHtml(documentRecord.authority)}` : ""}</p>
        </div>
        <span class="pill">${escapeHtml(status.label)}</span>
      </header>
      <div class="report-values sales-report-values">
        <span><strong>Expiry date:</strong> ${escapeHtml(formatDate(documentRecord.expiryDate))}</span>
        <span><strong>Uploaded by:</strong> ${escapeHtml(documentRecord.uploadedByName || getStaffName(documentRecord.uploadedBy))}</span>
        <span><strong>File:</strong> ${escapeHtml(documentRecord.file?.name || "Uploaded file")}</span>
        ${documentRecord.renewedAt ? `<span><strong>Last renewed:</strong> ${escapeHtml(formatDate(String(documentRecord.renewedAt).slice(0, 10)))}</span>` : ""}
        <span><strong>Notes:</strong> ${escapeHtml(documentRecord.notes || "No notes")}</span>
      </div>
      <div class="product-card-buttons">
        <button class="primary-button mini-button" type="button" data-official-document-action="renew">Renew</button>
        <button class="ghost-button mini-button" type="button" data-official-document-action="view">View</button>
        <button class="ghost-button mini-button" type="button" data-official-document-action="download">Download</button>
      </div>
    </article>`;
}

function getOfficialDocumentDaysLeft(documentRecord) {
  const today = new Date(getToday());
  const expiry = new Date(documentRecord.expiryDate);
  if (Number.isNaN(expiry.getTime())) return 99999;
  return Math.ceil((expiry - today) / 86400000);
}

function getOfficialDocumentExpiryStatus(daysLeft) {
  if (daysLeft < 0) return { label: `Expired ${Math.abs(daysLeft)} days ago`, className: "is-expired" };
  if (daysLeft === 0) return { label: "Expires today", className: "is-expiring" };
  if (daysLeft <= 20) return { label: `${daysLeft} days left`, className: "is-expiring" };
  return { label: `${daysLeft} days left`, className: "is-valid" };
}

async function handleOfficialDocumentFileAction(event) {
  const button = event.target.closest("[data-official-document-action]");
  if (!button) return;
  if (!isAccountsStaff(currentUser) && !hasAdminAccess()) return;
  const card = button.closest("[data-official-document-id]");
  const documentRecord = officialDocuments.find((item) => item.id === card?.dataset.officialDocumentId);
  if (button.dataset.officialDocumentAction === "renew") {
    prepareOfficialDocumentRenewal(documentRecord);
    return;
  }
  if (!documentRecord?.file?.id) {
    setOfficialDocumentMessage("This official document file is not available. Please upload it again.", true);
    return;
  }
  const stored = await getOfficialDocumentFile(documentRecord.file.id);
  if (!stored?.file) {
    setOfficialDocumentMessage("Official document file not found. Please upload it again.", true);
    return;
  }
  const url = URL.createObjectURL(stored.file);
  if (button.dataset.officialDocumentAction === "download") {
    const link = document.createElement("a");
    link.href = url;
    link.download = documentRecord.file.name || stored.fileName || "official-document";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setOfficialDocumentMessage("Document download started.");
  } else {
    window.open(url, "_blank", "noopener");
    setOfficialDocumentMessage("Official document opened.");
  }
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}

function prepareOfficialDocumentRenewal(documentRecord) {
  if (!documentRecord) return;
  elements.officialDocumentFields.id.value = documentRecord.id;
  elements.officialDocumentFields.name.value = documentRecord.name || "";
  elements.officialDocumentFields.type.value = documentRecord.type || "License";
  elements.officialDocumentFields.authority.value = documentRecord.authority || "";
  elements.officialDocumentFields.expiry.value = documentRecord.expiryDate || "";
  elements.officialDocumentFields.notes.value = documentRecord.notes || "";
  elements.officialDocumentFields.file.value = "";
  elements.officialDocumentForm.classList.add("is-renewing");
  elements.officialDocumentForm.classList.remove("is-hidden");
  elements.officialDocumentFormTitle.textContent = `Renew ${documentRecord.name || "official document"}`;
  elements.saveOfficialDocumentButton.textContent = "Save renewal";
  setOfficialDocumentMessage("Upload the renewed file and enter the new expiry date.");
  elements.officialDocumentForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.officialDocumentFields.expiry.focus(), 250);
}

function notifyOfficialDocumentExpiry(dueSoon, expired) {
  if (!currentUser || (!isAccountsStaff(currentUser) && !hasAdminAccess())) return;
  [...expired, ...dueSoon].slice(0, 5).forEach((documentRecord) => {
    const daysLeft = getOfficialDocumentDaysLeft(documentRecord);
    const status = getOfficialDocumentExpiryStatus(daysLeft);
    showBrowserNotification(
      `official-doc-${documentRecord.id}-${documentRecord.expiryDate}`,
      `EasyOps: ${documentRecord.name}`,
      `${status.label}. Expiry date: ${formatDate(documentRecord.expiryDate)}.`,
      { kind: "officialDocument", documentId: documentRecord.id, view: "officialDocuments" }
    );
  });
}

function setOfficialDocumentMessage(message, isError = false) {
  elements.officialDocumentMessage.textContent = message;
  elements.officialDocumentMessage.classList.toggle("is-error", isError);
}

async function saveUpcomingProject(event) {
  event.preventDefault();
  if (!hasAdminAccess()) return;
  const fields = elements.upcomingProjectFields;
  const id = fields.id.value || createSequenceId("PROJ", upcomingProjects);
  const existingProject = upcomingProjects.find((item) => item.id === id);
  const existingDocuments = Array.isArray(existingProject?.documents) ? existingProject.documents : [];
  const existingSubtasks = Array.isArray(existingProject?.subtasks) ? existingProject.subtasks : [];
  const stageNotes = { ...(existingProject?.stageNotes || {}) };
  const stageNote = fields.stageNote.value.trim();
  if (stageNote) {
    stageNotes[fields.stage.value] = {
      text: stageNote,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.id,
      updatedByName: currentUser.name
    };
  }
  let newDocuments = [];
  const files = Array.from(fields.files.files || []);
  if (files.length) {
    setUpcomingProjectMessage("Saving supporting documents...");
    try {
      newDocuments = await Promise.all(files.map(async (file) => {
        const fileId = `${id}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
        await saveUpcomingProjectFile(fileId, file);
        return {
          id: fileId,
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
          uploadedAt: new Date().toISOString(),
          uploadedBy: currentUser.id,
          uploadedByName: currentUser.name,
          stored: true
        };
      }));
    } catch (error) {
      console.error("Upcoming project file save failed", error);
      setUpcomingProjectMessage("Supporting documents could not be saved. Please try smaller files.", true);
      return;
    }
  }
  const project = {
    id,
    name: fields.name.value.trim(),
    ownerId: fields.owner.value,
    startDate: fields.startDate.value,
    targetDate: fields.targetDate.value,
    stage: fields.stage.value,
    priority: fields.priority.value,
    progress: existingSubtasks.length ? calculateProjectSubtaskProgress(existingSubtasks) : clampNumber(Number(fields.progress.value) || 0, 0, 100),
    status: fields.status.value,
    details: fields.details.value.trim(),
    subtasks: existingSubtasks,
    stageNotes,
    documents: [...newDocuments, ...existingDocuments],
    updatedBy: currentUser.id,
    updatedAt: new Date().toISOString(),
    createdAt: existingProject?.createdAt || new Date().toISOString()
  };
  if (project.status === "completed") {
    project.stage = "launch";
    project.progress = 100;
  }
  upcomingProjects = [project, ...upcomingProjects.filter((item) => item.id !== id)];
  expandedUpcomingProjectId = id;
  persistUpcomingProjects();
  resetUpcomingProjectForm(true);
  refreshUpcomingSubtaskProjectOptions(id);
  setUpcomingProjectMessage(files.length ? "Upcoming project and supporting documents saved." : "Upcoming project saved.");
  renderUpcomingProjects();
}

function saveUpcomingProjectSubtask(event) {
  event.preventDefault();
  if (!hasAdminAccess()) return;
  const fields = elements.upcomingSubtaskFields;
  const projectId = fields.project.value;
  const project = upcomingProjects.find((item) => item.id === projectId);
  if (!project) {
    setUpcomingSubtaskMessage("Create or select a project before saving a subtask.", true);
    return;
  }
  const subtaskId = fields.id.value || `SUB-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const existing = (project.subtasks || []).find((task) => task.id === subtaskId);
  const status = fields.status.value;
  const progress = status === "completed"
    ? 100
    : clampNumber(Number(fields.progress.value) || 0, 0, 100);
  const subtask = {
    id: subtaskId,
    title: fields.title.value.trim(),
    ownerId: fields.owner.value,
    dueDate: fields.dueDate.value,
    status,
    progress,
    note: fields.note.value.trim(),
    createdAt: existing?.createdAt || new Date().toISOString(),
    createdBy: existing?.createdBy || currentUser.id,
    createdByName: existing?.createdByName || currentUser.name,
    updatedAt: new Date().toISOString(),
    updatedBy: currentUser.id,
    updatedByName: currentUser.name
  };
  const subtasks = [subtask, ...(project.subtasks || []).filter((task) => task.id !== subtaskId)];
  upcomingProjects = upcomingProjects.map((item) => item.id === projectId
    ? { ...item, subtasks, progress: calculateProjectSubtaskProgress(subtasks), updatedAt: new Date().toISOString(), updatedBy: currentUser.id }
    : item);
  expandedUpcomingProjectId = projectId;
  persistUpcomingProjects();
  resetUpcomingSubtaskForm(projectId, true);
  setUpcomingSubtaskMessage("Subtask saved and linked to the selected project.");
  renderUpcomingProjects();
}

function refreshUpcomingSubtaskProjectOptions(selectedId = "") {
  if (!elements.upcomingSubtaskFields?.project) return;
  elements.upcomingSubtaskFields.project.innerHTML = upcomingProjects.length
    ? upcomingProjects.map((project) => `<option value="${escapeHtml(project.id)}">${escapeHtml(project.name)}</option>`).join("")
    : '<option value="">Create a project first</option>';
  if (selectedId && upcomingProjects.some((project) => project.id === selectedId)) {
    elements.upcomingSubtaskFields.project.value = selectedId;
  }
}

function resetUpcomingSubtaskForm(projectId = "", closeForm = true) {
  if (!elements.upcomingSubtaskForm) return;
  const selectedProject = projectId || elements.upcomingSubtaskFields.project.value;
  elements.upcomingSubtaskForm.reset();
  elements.upcomingSubtaskFields.id.value = "";
  refreshUpcomingSubtaskProjectOptions(selectedProject);
  elements.upcomingSubtaskFields.owner.value = currentUser?.id || staff[0]?.id || "";
  elements.upcomingSubtaskFields.dueDate.value = getToday();
  elements.upcomingSubtaskFields.status.value = "open";
  elements.upcomingSubtaskFields.progress.value = 0;
  elements.upcomingSubtaskMessage.textContent = "";
  elements.upcomingSubtaskMessage.classList.remove("is-error");
  elements.upcomingSubtaskForm.classList.toggle("is-hidden", closeForm);
}

function setUpcomingSubtaskMessage(message, isError = false) {
  elements.upcomingSubtaskMessage.textContent = message;
  elements.upcomingSubtaskMessage.classList.toggle("is-error", isError);
}

function calculateProjectSubtaskProgress(subtasks = []) {
  if (!subtasks.length) return 0;
  const total = subtasks.reduce((sum, task) => sum + (Number(task.progress) || (task.status === "completed" ? 100 : 0)), 0);
  return Math.round(total / subtasks.length);
}

function renderUpcomingProjects() {
  if (!elements.upcomingProjectList || !hasAdminAccess()) return;
  const selectedSubtaskProject = elements.upcomingSubtaskFields?.project?.value || "";
  const query = normalizeSearchText(elements.upcomingProjectSearch?.value || "");
  const sorted = [...upcomingProjects].sort((a, b) => {
    const statusWeight = { risk: 0, active: 1, hold: 2, completed: 3 };
    return (statusWeight[a.status] ?? 1) - (statusWeight[b.status] ?? 1) ||
      String(a.targetDate || "").localeCompare(String(b.targetDate || ""));
  });
  const filtered = query
    ? sorted.filter((project) => getUpcomingProjectSearchText(project).includes(query))
    : sorted;
  const today = getToday();
  const monthKey = today.slice(0, 7);
  elements.statUpcomingActive.textContent = sorted.filter((item) => item.status === "active").length;
  elements.statUpcomingRisk.textContent = sorted.filter((item) => item.status === "risk" || isUpcomingProjectOverdue(item)).length;
  elements.statUpcomingDue.textContent = sorted.filter((item) => String(item.targetDate || "").slice(0, 7) === monthKey && item.status !== "completed").length;
  elements.statUpcomingCompleted.textContent = sorted.filter((item) => item.status === "completed").length;
  elements.upcomingProjectList.innerHTML = filtered.length
    ? filtered.map((project) => renderUpcomingProjectCard(project, query)).join("")
    : `<div class="empty-column">${query ? "No project or subtask matches this search" : "No upcoming projects added yet"}</div>`;
  refreshUpcomingSubtaskProjectOptions(selectedSubtaskProject);
}

function getUpcomingProjectSearchText(project) {
  const stageNotes = Object.values(project.stageNotes || {}).map((note) => note?.text || "");
  const subtasks = (project.subtasks || []).flatMap((task) => [
    task.title,
    task.note,
    task.status,
    getStaffName(task.ownerId)
  ]);
  const documents = (project.documents || []).map((documentRecord) => documentRecord.name);
  return normalizeSearchText([
    project.id,
    project.name,
    project.details,
    project.priority,
    project.status,
    getStaffName(project.ownerId),
    formatDate(project.targetDate),
    formatDate(project.startDate),
    ...upcomingProjectStages.map((stage) => stage.label),
    ...stageNotes,
    ...subtasks,
    ...documents
  ].filter(Boolean).join(" "));
}

function normalizeSearchText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function openUpcomingProjectForm() {
  resetUpcomingProjectForm(false);
  elements.upcomingProjectForm.classList.remove("is-hidden");
  elements.upcomingSubtaskForm.classList.add("is-hidden");
  elements.upcomingProjectForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.upcomingProjectFields.name.focus(), 120);
}

function openUpcomingSubtaskForm(projectId = "") {
  resetUpcomingSubtaskForm(projectId, false);
  elements.upcomingSubtaskForm.classList.remove("is-hidden");
  elements.upcomingProjectForm.classList.add("is-hidden");
  elements.upcomingSubtaskForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.upcomingSubtaskFields.title.focus(), 120);
}

function renderUpcomingProjectCard(project, searchQuery = "") {
  const owner = getStaffName(project.ownerId);
  const status = getUpcomingProjectStatus(project);
  const subtasks = Array.isArray(project.subtasks) ? project.subtasks : [];
  const completedSubtasks = subtasks.filter((task) => task.status === "completed" || Number(task.progress) >= 100).length;
  const progress = clampNumber(Number(project.progress) || 0, 0, 100);
  const isExpanded = expandedUpcomingProjectId === project.id || Boolean(searchQuery);
  return `
    <article class="upcoming-project-card ${escapeHtml(status.className)} ${isExpanded ? "is-expanded" : "is-collapsed"}" data-project-id="${escapeHtml(project.id)}">
      <header class="upcoming-project-summary">
        <div class="project-summary-main">
          <h3>${escapeHtml(project.name)}</h3>
          <p>${escapeHtml(owner)} - Target ${escapeHtml(formatDate(project.targetDate))}</p>
          <div class="project-summary-meta">
            <span>${escapeHtml(project.priority || "Medium")} priority</span>
            <span>${completedSubtasks}/${subtasks.length || 0} subtasks</span>
            <span>${progress}% progress</span>
            ${searchQuery ? "<span>Search match</span>" : ""}
          </div>
        </div>
        <div class="project-summary-actions">
          <span class="pill">${escapeHtml(status.label)}</span>
          <button class="${isExpanded ? "ghost-button" : "primary-button"} mini-button" type="button" data-project-action="toggle-details">${isExpanded ? "Close" : "Open"}</button>
        </div>
      </header>
      <div class="upcoming-progress-line">
        <span style="width: ${progress}%"></span>
      </div>
      <div class="project-detail-panel ${isExpanded ? "" : "is-hidden"}">
        <div class="project-route-map">
          ${upcomingProjectStages.map((stage, index) => renderUpcomingProjectRouteStep(project, stage, index)).join("")}
        </div>
        ${renderUpcomingProjectStageFocus(project, project.stage || "idea")}
        ${renderUpcomingProjectSubtasks(project)}
        ${renderUpcomingProjectDocuments(project)}
        <div class="report-values sales-report-values">
          <span><strong>Priority:</strong> ${escapeHtml(project.priority || "Medium")}</span>
          <span><strong>Start:</strong> ${escapeHtml(formatDate(project.startDate))}</span>
          <span><strong>Progress:</strong> ${escapeHtml(String(project.progress || 0))}%</span>
          <span><strong>Details:</strong> ${escapeHtml(project.details || "No details")}</span>
        </div>
        <div class="product-card-buttons">
          <button class="ghost-button mini-button" type="button" data-project-action="new-subtask">+ Subtask</button>
          <button class="ghost-button mini-button" type="button" data-project-action="edit">Edit</button>
          ${project.status === "completed" ? "" : '<button class="ghost-button mini-button" type="button" data-project-action="complete">Mark completed</button>'}
        </div>
      </div>
    </article>`;
}

function renderUpcomingProjectSubtasks(project) {
  const subtasks = Array.isArray(project.subtasks) ? project.subtasks : [];
  if (!subtasks.length) return '<div class="project-subtasks is-empty">No subtasks added yet</div>';
  const completed = subtasks.filter((task) => task.status === "completed" || Number(task.progress) >= 100).length;
  return `
    <div class="project-subtasks">
      <div class="project-subtask-summary">
        <span>Subtasks</span>
        <strong>${completed}/${subtasks.length} completed - ${calculateProjectSubtaskProgress(subtasks)}%</strong>
      </div>
      ${subtasks.map((task) => `
        <div class="project-subtask-row is-${escapeHtml(task.status || "open")}" data-project-subtask-id="${escapeHtml(task.id)}">
          <div class="project-subtask-main">
            <span>${escapeHtml(task.title)}</span>
            <small>${escapeHtml(getStaffName(task.ownerId))} - Due ${escapeHtml(formatDate(task.dueDate || project.targetDate))}</small>
            <div class="project-subtask-progress"><span style="width: ${clampNumber(Number(task.progress) || 0, 0, 100)}%"></span></div>
            ${task.note ? `<p>${escapeHtml(task.note)}</p>` : ""}
          </div>
          <div class="project-subtask-actions">
            <button class="ghost-button mini-button" type="button" data-project-action="cycle-subtask">${escapeHtml(getProjectSubtaskStatusLabel(task.status))}</button>
            <button class="ghost-button mini-button" type="button" data-project-action="edit-subtask">Edit</button>
          </div>
        </div>
      `).join("")}
    </div>`;
}

function getProjectSubtaskStatusLabel(status) {
  if (status === "completed") return "Completed";
  if (status === "progress") return "In progress";
  return "Open";
}

function getNextProjectSubtaskStatus(status) {
  if (status === "open") return "progress";
  if (status === "progress") return "completed";
  return "open";
}

function renderUpcomingProjectRouteStep(project, stage, index) {
  const currentIndex = getUpcomingProjectStageIndex(project.stage);
  const completed = project.status === "completed" || index < currentIndex;
  const active = index === currentIndex && project.status !== "completed";
  return `
    <button class="project-route-step ${completed ? "is-done" : ""} ${active ? "is-active is-selected" : ""}" type="button" data-project-action="show-stage-note" data-stage-id="${escapeHtml(stage.id)}">
      <span>${completed ? "&check;" : index + 1}</span>
      <strong>${escapeHtml(stage.label)}</strong>
    </button>`;
}

function renderUpcomingProjectStageFocus(project, stageId) {
  const stage = upcomingProjectStages.find((item) => item.id === stageId) || upcomingProjectStages[0];
  const note = project.stageNotes?.[stage.id];
  return `
    <div class="project-stage-focus" data-project-stage-focus>
      <div>
        <span>Selected route step</span>
        <strong>${escapeHtml(stage.label)}</strong>
      </div>
      ${note?.text ? `
        <p>${escapeHtml(note.text)}</p>
        <small>${escapeHtml(formatDate(note.updatedAt?.slice(0, 10)))} - ${escapeHtml(note.updatedByName || getStaffName(note.updatedBy))}</small>
      ` : `
        <p>No progress note or decision saved for this step yet.</p>
        <small>Select this step in the form, type the decision, and save the project.</small>
      `}
    </div>`;
}

function renderUpcomingProjectDocuments(project) {
  const documents = Array.isArray(project.documents) ? project.documents : [];
  if (!documents.length) return '<div class="project-documents is-empty">No supporting documents uploaded</div>';
  return `
    <div class="project-documents">
      ${documents.map((documentRecord) => `
        <div class="project-document-row" data-project-file-id="${escapeHtml(documentRecord.id)}">
          <span>${escapeHtml(documentRecord.name)}</span>
          <div>
            <button class="ghost-button mini-button" type="button" data-project-action="view-file">View</button>
            <button class="ghost-button mini-button" type="button" data-project-action="download-file">Download</button>
          </div>
        </div>
      `).join("")}
    </div>`;
}

function getUpcomingProjectStageIndex(stageId) {
  return Math.max(0, upcomingProjectStages.findIndex((stage) => stage.id === stageId));
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getUpcomingProjectStatus(project) {
  if (project.status === "completed") return { label: "Completed", className: "is-completed" };
  if (project.status === "hold") return { label: "On hold", className: "is-hold" };
  if (project.status === "risk" || isUpcomingProjectOverdue(project)) return { label: "At risk", className: "is-risk" };
  return { label: "Active", className: "is-active" };
}

function isUpcomingProjectOverdue(project) {
  return Boolean(project.targetDate && project.status !== "completed" && project.targetDate < getToday());
}

function handleUpcomingProjectAction(event) {
  const button = event.target.closest("[data-project-action]");
  if (!button || !hasAdminAccess()) return;
  const card = button.closest("[data-project-id]");
  const project = upcomingProjects.find((item) => item.id === card?.dataset.projectId);
  if (!project) return;
  if (button.dataset.projectAction === "toggle-details") {
    expandedUpcomingProjectId = expandedUpcomingProjectId === project.id ? "" : project.id;
    renderUpcomingProjects();
    return;
  }
  if (button.dataset.projectAction === "show-stage-note") {
    showUpcomingProjectStageNote(card, project, button.dataset.stageId);
    return;
  }
  if (["view-file", "download-file"].includes(button.dataset.projectAction)) {
    handleUpcomingProjectFileAction(button, project);
    return;
  }
  if (button.dataset.projectAction === "cycle-subtask") {
    cycleUpcomingProjectSubtask(button, project);
    return;
  }
  if (button.dataset.projectAction === "edit-subtask") {
    expandedUpcomingProjectId = project.id;
    fillUpcomingSubtaskForm(button, project);
    elements.upcomingSubtaskForm.classList.remove("is-hidden");
    elements.upcomingProjectForm.classList.add("is-hidden");
    elements.upcomingSubtaskForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (button.dataset.projectAction === "new-subtask") {
    expandedUpcomingProjectId = project.id;
    openUpcomingSubtaskForm(project.id);
    return;
  }
  if (button.dataset.projectAction === "edit") {
    expandedUpcomingProjectId = project.id;
    fillUpcomingProjectForm(project);
    elements.upcomingProjectForm.classList.remove("is-hidden");
    elements.upcomingSubtaskForm.classList.add("is-hidden");
    elements.upcomingProjectForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (button.dataset.projectAction === "complete") {
    upcomingProjects = upcomingProjects.map((item) => item.id === project.id
      ? { ...item, status: "completed", stage: "launch", progress: 100, updatedAt: new Date().toISOString(), updatedBy: currentUser.id }
      : item);
    expandedUpcomingProjectId = project.id;
    persistUpcomingProjects();
    setUpcomingProjectMessage("Project marked completed.");
    renderUpcomingProjects();
  }
}

function cycleUpcomingProjectSubtask(button, project) {
  const row = button.closest("[data-project-subtask-id]");
  const subtaskId = row?.dataset.projectSubtaskId;
  const updatedSubtasks = (project.subtasks || []).map((task) => {
    if (task.id !== subtaskId) return task;
    const status = getNextProjectSubtaskStatus(task.status || "open");
    return {
      ...task,
      status,
      progress: status === "completed" ? 100 : status === "progress" ? Math.max(Number(task.progress) || 0, 50) : 0,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.id,
      updatedByName: currentUser.name
    };
  });
  const progress = updatedSubtasks.length ? calculateProjectSubtaskProgress(updatedSubtasks) : project.progress;
  upcomingProjects = upcomingProjects.map((item) => item.id === project.id
    ? { ...item, subtasks: updatedSubtasks, progress, updatedAt: new Date().toISOString(), updatedBy: currentUser.id }
    : item);
  expandedUpcomingProjectId = project.id;
  persistUpcomingProjects();
  setUpcomingProjectMessage("Subtask status updated.");
  renderUpcomingProjects();
}

function fillUpcomingSubtaskForm(button, project) {
  const row = button.closest("[data-project-subtask-id]");
  const task = (project.subtasks || []).find((item) => item.id === row?.dataset.projectSubtaskId);
  if (!task) return;
  refreshUpcomingSubtaskProjectOptions(project.id);
  const fields = elements.upcomingSubtaskFields;
  fields.id.value = task.id;
  fields.project.value = project.id;
  fields.owner.value = task.ownerId || currentUser.id;
  fields.title.value = task.title || "";
  fields.dueDate.value = task.dueDate || getToday();
  fields.status.value = task.status || "open";
  fields.progress.value = task.progress || 0;
  fields.note.value = task.note || "";
  setUpcomingSubtaskMessage("Editing selected subtask.");
}

function showUpcomingProjectStageNote(card, project, stageId) {
  card.querySelectorAll(".project-route-step").forEach((step) => {
    step.classList.toggle("is-selected", step.dataset.stageId === stageId);
  });
  const focus = card.querySelector("[data-project-stage-focus]");
  if (focus) focus.outerHTML = renderUpcomingProjectStageFocus(project, stageId);
}

function fillUpcomingProjectForm(project) {
  const fields = elements.upcomingProjectFields;
  fields.id.value = project.id;
  fields.name.value = project.name || "";
  fields.owner.value = project.ownerId || currentUser.id;
  fields.startDate.value = project.startDate || getToday();
  fields.targetDate.value = project.targetDate || getToday();
  fields.stage.value = project.stage || "idea";
  fields.priority.value = project.priority || "Medium";
  fields.progress.value = project.progress || 0;
  fields.status.value = project.status || "active";
  fields.details.value = project.details || "";
  fields.stageNote.value = project.stageNotes?.[fields.stage.value]?.text || "";
  elements.upcomingProjectFormTitle.textContent = "Update upcoming project";
}

function resetUpcomingProjectForm(closeForm = true) {
  if (!elements.upcomingProjectForm) return;
  elements.upcomingProjectForm.reset();
  elements.upcomingProjectFields.id.value = "";
  elements.upcomingProjectFields.owner.value = currentUser?.id || staff[0]?.id || "";
  elements.upcomingProjectFields.startDate.value = getToday();
  elements.upcomingProjectFields.targetDate.value = getToday();
  elements.upcomingProjectFields.stage.value = "idea";
  elements.upcomingProjectFields.progress.value = 0;
  elements.upcomingProjectFields.status.value = "active";
  elements.upcomingProjectFields.stageNote.value = "";
  elements.upcomingProjectFields.files.value = "";
  elements.upcomingProjectFormTitle.textContent = "New upcoming project";
  elements.upcomingProjectForm.classList.toggle("is-hidden", closeForm);
}

function syncUpcomingProjectStageNote() {
  const id = elements.upcomingProjectFields.id.value;
  const project = upcomingProjects.find((item) => item.id === id);
  elements.upcomingProjectFields.stageNote.value = project?.stageNotes?.[elements.upcomingProjectFields.stage.value]?.text || "";
}

async function handleUpcomingProjectFileAction(button, project) {
  const row = button.closest("[data-project-file-id]");
  const fileMeta = project.documents?.find((item) => item.id === row?.dataset.projectFileId);
  if (!fileMeta?.id) {
    setUpcomingProjectMessage("This supporting document is not available. Please upload it again.", true);
    return;
  }
  const stored = await getUpcomingProjectFile(fileMeta.id);
  if (!stored?.file) {
    setUpcomingProjectMessage("Supporting document file not found. Please upload it again.", true);
    return;
  }
  const url = URL.createObjectURL(stored.file);
  if (button.dataset.projectAction === "download-file") {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileMeta.name || stored.fileName || "supporting-document";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setUpcomingProjectMessage("Supporting document download started.");
  } else {
    window.open(url, "_blank", "noopener");
    setUpcomingProjectMessage("Supporting document opened.");
  }
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}

function setUpcomingProjectMessage(message, isError = false) {
  elements.upcomingProjectMessage.textContent = message;
  elements.upcomingProjectMessage.classList.toggle("is-error", isError);
}

async function saveComplaint(event) {
  event.preventDefault();
  const fields = elements.complaintFields;
  const id = fields.id.value || createSequenceId("CMP", complaints);
  const existingComplaint = complaints.find((item) => item.id === id);
  const existingDocuments = Array.isArray(existingComplaint?.documents) ? existingComplaint.documents : [];
  const existingSubtasks = Array.isArray(existingComplaint?.subtasks) ? existingComplaint.subtasks : [];
  const stageNotes = { ...(existingComplaint?.stageNotes || {}) };
  const stageNote = fields.stageNote.value.trim();
  if (stageNote) {
    stageNotes[fields.stage.value] = {
      text: stageNote,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.id,
      updatedByName: currentUser.name
    };
  }

  let newDocuments = [];
  const files = Array.from(fields.files.files || []);
  if (files.length) {
    setComplaintMessage("Saving complaint supporting documents...");
    try {
      newDocuments = await Promise.all(files.map(async (file) => {
        const fileId = `${id}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
        await saveComplaintFile(fileId, file);
        return {
          id: fileId,
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
          uploadedAt: new Date().toISOString(),
          uploadedBy: currentUser.id,
          uploadedByName: currentUser.name,
          stored: true
        };
      }));
    } catch (error) {
      console.error("Complaint file save failed", error);
      setComplaintMessage("Complaint documents could not be saved. Please try smaller files.", true);
      return;
    }
  }

  const complaint = {
    id,
    customerName: fields.customerName.value.trim(),
    phone: fields.phone.value.trim(),
    reference: fields.reference.value.trim(),
    type: fields.type.value,
    ownerId: fields.owner.value,
    department: fields.department.value,
    raisedDate: fields.raisedDate.value,
    targetDate: fields.targetDate.value,
    stage: fields.stage.value,
    priority: fields.priority.value,
    progress: existingSubtasks.length ? calculateProjectSubtaskProgress(existingSubtasks) : clampNumber(Number(fields.progress.value) || 0, 0, 100),
    status: fields.status.value,
    details: fields.details.value.trim(),
    subtasks: existingSubtasks,
    stageNotes,
    documents: [...newDocuments, ...existingDocuments],
    updatedBy: currentUser.id,
    updatedByName: currentUser.name,
    updatedAt: new Date().toISOString(),
    createdBy: existingComplaint?.createdBy || currentUser.id,
    createdByName: existingComplaint?.createdByName || currentUser.name,
    createdAt: existingComplaint?.createdAt || new Date().toISOString()
  };
  if (complaint.status === "closed") {
    complaint.stage = "closed";
    complaint.progress = 100;
  }
  complaints = [complaint, ...complaints.filter((item) => item.id !== id)];
  expandedComplaintId = id;
  persistComplaints();
  resetComplaintForm(true);
  refreshComplaintSubtaskOptions(id);
  setComplaintMessage(files.length ? "Complaint and supporting documents saved." : "Complaint saved.");
  addEventLog("complaintSaved", `Complaint saved: ${complaint.customerName}`, {
    complaintId: complaint.id,
    customer: complaint.customerName,
    owner: getStaffName(complaint.ownerId),
    status: complaint.status
  });
  renderComplaints();
}

function saveComplaintSubtask(event) {
  event.preventDefault();
  const fields = elements.complaintSubtaskFields;
  const complaintId = fields.complaint.value;
  const complaint = complaints.find((item) => item.id === complaintId);
  if (!complaint) {
    setComplaintSubtaskMessage("Create or select a complaint before saving a subtask.", true);
    return;
  }
  const subtaskId = fields.id.value || `CSUB-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const existing = (complaint.subtasks || []).find((task) => task.id === subtaskId);
  const status = fields.status.value;
  const progress = status === "completed"
    ? 100
    : clampNumber(Number(fields.progress.value) || 0, 0, 100);
  const subtask = {
    id: subtaskId,
    title: fields.title.value.trim(),
    ownerId: fields.owner.value,
    dueDate: fields.dueDate.value,
    status,
    progress,
    note: fields.note.value.trim(),
    createdAt: existing?.createdAt || new Date().toISOString(),
    createdBy: existing?.createdBy || currentUser.id,
    createdByName: existing?.createdByName || currentUser.name,
    updatedAt: new Date().toISOString(),
    updatedBy: currentUser.id,
    updatedByName: currentUser.name
  };
  const subtasks = [subtask, ...(complaint.subtasks || []).filter((task) => task.id !== subtaskId)];
  complaints = complaints.map((item) => item.id === complaintId
    ? { ...item, subtasks, progress: calculateProjectSubtaskProgress(subtasks), updatedAt: new Date().toISOString(), updatedBy: currentUser.id }
    : item);
  expandedComplaintId = complaintId;
  persistComplaints();
  resetComplaintSubtaskForm(complaintId, true);
  setComplaintSubtaskMessage("Complaint subtask saved.");
  renderComplaints();
}

function refreshComplaintSubtaskOptions(selectedId = "") {
  if (!elements.complaintSubtaskFields?.complaint) return;
  const visibleComplaints = getVisibleComplaints();
  elements.complaintSubtaskFields.complaint.innerHTML = visibleComplaints.length
    ? visibleComplaints.map((complaint) => `<option value="${escapeHtml(complaint.id)}">${escapeHtml(complaint.customerName)} - ${escapeHtml(complaint.reference || complaint.id)}</option>`).join("")
    : '<option value="">Create a complaint first</option>';
  if (selectedId && visibleComplaints.some((complaint) => complaint.id === selectedId)) {
    elements.complaintSubtaskFields.complaint.value = selectedId;
  }
}

function resetComplaintSubtaskForm(complaintId = "", closeForm = true) {
  if (!elements.complaintSubtaskForm) return;
  const selectedComplaint = typeof complaintId === "string" ? complaintId : elements.complaintSubtaskFields.complaint.value;
  elements.complaintSubtaskForm.reset();
  elements.complaintSubtaskFields.id.value = "";
  refreshComplaintSubtaskOptions(selectedComplaint);
  elements.complaintSubtaskFields.owner.value = currentUser?.id || staff[0]?.id || "";
  elements.complaintSubtaskFields.dueDate.value = getToday();
  elements.complaintSubtaskFields.status.value = "open";
  elements.complaintSubtaskFields.progress.value = 0;
  setComplaintSubtaskMessage("");
  elements.complaintSubtaskForm.classList.toggle("is-hidden", closeForm);
}

function setComplaintSubtaskMessage(message, isError = false) {
  elements.complaintSubtaskMessage.textContent = message;
  elements.complaintSubtaskMessage.classList.toggle("is-error", isError);
}

function renderComplaints() {
  if (!elements.complaintList) return;
  const selectedSubtaskComplaint = elements.complaintSubtaskFields?.complaint?.value || "";
  const query = normalizeSearchText(elements.complaintSearch?.value || "");
  const visible = getVisibleComplaints();
  const sorted = [...visible].sort((a, b) => {
    const statusWeight = { open: 0, progress: 1, waitingCustomer: 2, hold: 3, closed: 4 };
    const priorityWeight = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
    return (statusWeight[a.status] ?? 1) - (statusWeight[b.status] ?? 1) ||
      (priorityWeight[a.priority] ?? 2) - (priorityWeight[b.priority] ?? 2) ||
      String(a.targetDate || "").localeCompare(String(b.targetDate || ""));
  });
  const filtered = query
    ? sorted.filter((complaint) => getComplaintSearchText(complaint).includes(query))
    : sorted;
  const today = getToday();
  elements.statComplaintsOpen.textContent = visible.filter((item) => item.status !== "closed").length;
  elements.statComplaintsUrgent.textContent = visible.filter((item) => item.status !== "closed" && ["Urgent", "High"].includes(item.priority)).length;
  elements.statComplaintsDue.textContent = visible.filter((item) => item.status !== "closed" && item.targetDate <= today).length;
  elements.statComplaintsClosed.textContent = visible.filter((item) => item.status === "closed").length;
  elements.complaintList.innerHTML = filtered.length
    ? filtered.map((complaint) => renderComplaintCard(complaint, query)).join("")
    : `<div class="empty-column">${query ? "No complaint or subtask matches this search" : "No complaints registered yet"}</div>`;
  refreshComplaintSubtaskOptions(selectedSubtaskComplaint);
}

function getVisibleComplaints() {
  if (hasAdminAccess()) return complaints;
  return complaints.filter((complaint) =>
    complaint.ownerId === currentUser?.id ||
    complaint.createdBy === currentUser?.id ||
    (complaint.subtasks || []).some((task) => task.ownerId === currentUser?.id || task.createdBy === currentUser?.id)
  );
}

function getComplaintSearchText(complaint) {
  const stageNotes = Object.values(complaint.stageNotes || {}).map((note) => note?.text || "");
  const subtasks = (complaint.subtasks || []).flatMap((task) => [
    task.title,
    task.note,
    task.status,
    getStaffName(task.ownerId)
  ]);
  const documents = (complaint.documents || []).map((documentRecord) => documentRecord.name);
  return normalizeSearchText([
    complaint.id,
    complaint.customerName,
    complaint.phone,
    complaint.reference,
    complaint.type,
    complaint.details,
    complaint.priority,
    complaint.status,
    getStaffName(complaint.ownerId),
    companyDepartments.find((item) => item.id === complaint.department)?.label,
    ...complaintStages.map((stage) => stage.label),
    ...stageNotes,
    ...subtasks,
    ...documents
  ].filter(Boolean).join(" "));
}

function openComplaintForm() {
  resetComplaintForm(false);
  elements.complaintForm.classList.remove("is-hidden");
  elements.complaintSubtaskForm.classList.add("is-hidden");
  elements.complaintForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.complaintFields.customerName.focus(), 120);
}

function openComplaintSubtaskForm(complaintId = "") {
  resetComplaintSubtaskForm(complaintId, false);
  elements.complaintSubtaskForm.classList.remove("is-hidden");
  elements.complaintForm.classList.add("is-hidden");
  elements.complaintSubtaskForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.complaintSubtaskFields.title.focus(), 120);
}

function renderComplaintCard(complaint, searchQuery = "") {
  const owner = getStaffName(complaint.ownerId);
  const status = getComplaintStatus(complaint);
  const subtasks = Array.isArray(complaint.subtasks) ? complaint.subtasks : [];
  const completedSubtasks = subtasks.filter((task) => task.status === "completed" || Number(task.progress) >= 100).length;
  const progress = clampNumber(Number(complaint.progress) || 0, 0, 100);
  const isExpanded = expandedComplaintId === complaint.id || Boolean(searchQuery);
  return `
    <article class="upcoming-project-card complaint-card ${escapeHtml(status.className)} ${isExpanded ? "is-expanded" : "is-collapsed"}" data-complaint-id="${escapeHtml(complaint.id)}">
      <header class="upcoming-project-summary">
        <div class="project-summary-main">
          <h3>${escapeHtml(complaint.customerName)}</h3>
          <p>${escapeHtml(complaint.type)} - ${escapeHtml(complaint.reference || complaint.id)} - Target ${escapeHtml(formatDate(complaint.targetDate))}</p>
          <div class="project-summary-meta">
            <span>${escapeHtml(complaint.priority || "Medium")} priority</span>
            <span>${escapeHtml(owner)}</span>
            <span>${completedSubtasks}/${subtasks.length || 0} subtasks</span>
            <span>${progress}% progress</span>
            ${searchQuery ? "<span>Search match</span>" : ""}
          </div>
        </div>
        <div class="project-summary-actions">
          <span class="pill">${escapeHtml(status.label)}</span>
          <button class="${isExpanded ? "ghost-button" : "primary-button"} mini-button" type="button" data-complaint-action="toggle-details">${isExpanded ? "Close" : "Open"}</button>
        </div>
      </header>
      <div class="upcoming-progress-line"><span style="width: ${progress}%"></span></div>
      <div class="project-detail-panel ${isExpanded ? "" : "is-hidden"}">
        <div class="project-route-map">
          ${complaintStages.map((stage, index) => renderComplaintRouteStep(complaint, stage, index)).join("")}
        </div>
        ${renderComplaintStageFocus(complaint, complaint.stage || "registered")}
        ${renderComplaintSubtasks(complaint)}
        ${renderComplaintDocuments(complaint)}
        <div class="report-values sales-report-values">
          <span><strong>Phone:</strong> ${escapeHtml(complaint.phone || "No phone")}</span>
          <span><strong>Department:</strong> ${escapeHtml(companyDepartments.find((item) => item.id === complaint.department)?.label || "Not set")}</span>
          <span><strong>Raised:</strong> ${escapeHtml(formatDate(complaint.raisedDate))}</span>
          <span><strong>Details:</strong> ${escapeHtml(complaint.details || "No details")}</span>
        </div>
        <div class="product-card-buttons">
          <button class="ghost-button mini-button" type="button" data-complaint-action="new-subtask">+ Subtask</button>
          <button class="ghost-button mini-button" type="button" data-complaint-action="edit">Edit</button>
          ${complaint.status === "closed" ? "" : '<button class="ghost-button mini-button" type="button" data-complaint-action="complete">Mark closed</button>'}
        </div>
      </div>
    </article>`;
}

function renderComplaintSubtasks(complaint) {
  const subtasks = Array.isArray(complaint.subtasks) ? complaint.subtasks : [];
  if (!subtasks.length) return '<div class="project-subtasks is-empty">No complaint subtasks added yet</div>';
  const completed = subtasks.filter((task) => task.status === "completed" || Number(task.progress) >= 100).length;
  return `
    <div class="project-subtasks">
      <div class="project-subtask-summary">
        <span>Complaint subtasks</span>
        <strong>${completed}/${subtasks.length} completed - ${calculateProjectSubtaskProgress(subtasks)}%</strong>
      </div>
      ${subtasks.map((task) => `
        <div class="project-subtask-row is-${escapeHtml(task.status || "open")}" data-complaint-subtask-id="${escapeHtml(task.id)}">
          <div class="project-subtask-main">
            <span>${escapeHtml(task.title)}</span>
            <small>${escapeHtml(getStaffName(task.ownerId))} - Due ${escapeHtml(formatDate(task.dueDate || complaint.targetDate))}</small>
            <div class="project-subtask-progress"><span style="width: ${clampNumber(Number(task.progress) || 0, 0, 100)}%"></span></div>
            ${task.note ? `<p>${escapeHtml(task.note)}</p>` : ""}
          </div>
          <div class="project-subtask-actions">
            <button class="ghost-button mini-button" type="button" data-complaint-action="cycle-subtask">${escapeHtml(getProjectSubtaskStatusLabel(task.status))}</button>
            <button class="ghost-button mini-button" type="button" data-complaint-action="edit-subtask">Edit</button>
          </div>
        </div>
      `).join("")}
    </div>`;
}

function renderComplaintRouteStep(complaint, stage, index) {
  const currentIndex = getComplaintStageIndex(complaint.stage);
  const completed = complaint.status === "closed" || index < currentIndex;
  const active = index === currentIndex && complaint.status !== "closed";
  return `
    <button class="project-route-step ${completed ? "is-done" : ""} ${active ? "is-active is-selected" : ""}" type="button" data-complaint-action="show-stage-note" data-stage-id="${escapeHtml(stage.id)}">
      <span>${completed ? "&check;" : index + 1}</span>
      <strong>${escapeHtml(stage.label)}</strong>
    </button>`;
}

function renderComplaintStageFocus(complaint, stageId) {
  const stage = complaintStages.find((item) => item.id === stageId) || complaintStages[0];
  const note = complaint.stageNotes?.[stage.id];
  return `
    <div class="project-stage-focus" data-complaint-stage-focus>
      <div>
        <span>Selected complaint route step</span>
        <strong>${escapeHtml(stage.label)}</strong>
      </div>
      ${note?.text ? `
        <p>${escapeHtml(note.text)}</p>
        <small>${escapeHtml(formatDate(note.updatedAt?.slice(0, 10)))} - ${escapeHtml(note.updatedByName || getStaffName(note.updatedBy))}</small>
      ` : `
        <p>No progress note or decision saved for this complaint step yet.</p>
        <small>Select this step in the form, type the decision, and save the complaint.</small>
      `}
    </div>`;
}

function renderComplaintDocuments(complaint) {
  const documents = Array.isArray(complaint.documents) ? complaint.documents : [];
  if (!documents.length) return '<div class="project-documents is-empty">No complaint documents uploaded</div>';
  return `
    <div class="project-documents">
      ${documents.map((documentRecord) => `
        <div class="project-document-row" data-complaint-file-id="${escapeHtml(documentRecord.id)}">
          <span>${escapeHtml(documentRecord.name)}</span>
          <div>
            <button class="ghost-button mini-button" type="button" data-complaint-action="view-file">View</button>
            <button class="ghost-button mini-button" type="button" data-complaint-action="download-file">Download</button>
          </div>
        </div>
      `).join("")}
    </div>`;
}

function getComplaintStageIndex(stageId) {
  return Math.max(0, complaintStages.findIndex((stage) => stage.id === stageId));
}

function getComplaintStatus(complaint) {
  if (complaint.status === "closed") return { label: "Closed", className: "is-completed" };
  if (complaint.status === "hold") return { label: "On hold", className: "is-hold" };
  if (complaint.status === "waitingCustomer") return { label: "Waiting customer", className: "is-hold" };
  if (complaint.priority === "Urgent" || isComplaintOverdue(complaint)) return { label: "Urgent", className: "is-risk" };
  return { label: complaint.status === "progress" ? "In progress" : "Open", className: "is-active" };
}

function isComplaintOverdue(complaint) {
  return Boolean(complaint.targetDate && complaint.status !== "closed" && complaint.targetDate < getToday());
}

function handleComplaintAction(event) {
  const button = event.target.closest("[data-complaint-action]");
  if (!button) return;
  const card = button.closest("[data-complaint-id]");
  const complaint = complaints.find((item) => item.id === card?.dataset.complaintId);
  if (!complaint) return;
  if (button.dataset.complaintAction === "toggle-details") {
    expandedComplaintId = expandedComplaintId === complaint.id ? "" : complaint.id;
    renderComplaints();
    return;
  }
  if (button.dataset.complaintAction === "show-stage-note") {
    showComplaintStageNote(card, complaint, button.dataset.stageId);
    return;
  }
  if (["view-file", "download-file"].includes(button.dataset.complaintAction)) {
    handleComplaintFileAction(button, complaint);
    return;
  }
  if (!canEditComplaint(complaint)) {
    setComplaintMessage("You can only update complaints assigned to you, created by you, or allowed by admin.", true);
    return;
  }
  if (button.dataset.complaintAction === "cycle-subtask") {
    cycleComplaintSubtask(button, complaint);
    return;
  }
  if (button.dataset.complaintAction === "edit-subtask") {
    expandedComplaintId = complaint.id;
    fillComplaintSubtaskForm(button, complaint);
    elements.complaintSubtaskForm.classList.remove("is-hidden");
    elements.complaintForm.classList.add("is-hidden");
    elements.complaintSubtaskForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (button.dataset.complaintAction === "new-subtask") {
    expandedComplaintId = complaint.id;
    openComplaintSubtaskForm(complaint.id);
    return;
  }
  if (button.dataset.complaintAction === "edit") {
    expandedComplaintId = complaint.id;
    fillComplaintForm(complaint);
    elements.complaintForm.classList.remove("is-hidden");
    elements.complaintSubtaskForm.classList.add("is-hidden");
    elements.complaintForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (button.dataset.complaintAction === "complete") {
    complaints = complaints.map((item) => item.id === complaint.id
      ? { ...item, status: "closed", stage: "closed", progress: 100, updatedAt: new Date().toISOString(), updatedBy: currentUser.id, updatedByName: currentUser.name }
      : item);
    expandedComplaintId = complaint.id;
    persistComplaints();
    setComplaintMessage("Complaint marked closed.");
    renderComplaints();
  }
}

function canEditComplaint(complaint) {
  return hasAdminAccess() ||
    complaint.ownerId === currentUser?.id ||
    complaint.createdBy === currentUser?.id ||
    (complaint.subtasks || []).some((task) => task.ownerId === currentUser?.id || task.createdBy === currentUser?.id);
}

function cycleComplaintSubtask(button, complaint) {
  const row = button.closest("[data-complaint-subtask-id]");
  const subtaskId = row?.dataset.complaintSubtaskId;
  const updatedSubtasks = (complaint.subtasks || []).map((task) => {
    if (task.id !== subtaskId) return task;
    const status = getNextProjectSubtaskStatus(task.status || "open");
    return {
      ...task,
      status,
      progress: status === "completed" ? 100 : status === "progress" ? Math.max(Number(task.progress) || 0, 50) : 0,
      updatedAt: new Date().toISOString(),
      updatedBy: currentUser.id,
      updatedByName: currentUser.name
    };
  });
  const progress = updatedSubtasks.length ? calculateProjectSubtaskProgress(updatedSubtasks) : complaint.progress;
  complaints = complaints.map((item) => item.id === complaint.id
    ? { ...item, subtasks: updatedSubtasks, progress, updatedAt: new Date().toISOString(), updatedBy: currentUser.id, updatedByName: currentUser.name }
    : item);
  expandedComplaintId = complaint.id;
  persistComplaints();
  setComplaintMessage("Complaint subtask status updated.");
  renderComplaints();
}

function fillComplaintSubtaskForm(button, complaint) {
  const row = button.closest("[data-complaint-subtask-id]");
  const task = (complaint.subtasks || []).find((item) => item.id === row?.dataset.complaintSubtaskId);
  if (!task) return;
  refreshComplaintSubtaskOptions(complaint.id);
  const fields = elements.complaintSubtaskFields;
  fields.id.value = task.id;
  fields.complaint.value = complaint.id;
  fields.owner.value = task.ownerId || currentUser.id;
  fields.title.value = task.title || "";
  fields.dueDate.value = task.dueDate || getToday();
  fields.status.value = task.status || "open";
  fields.progress.value = task.progress || 0;
  fields.note.value = task.note || "";
  setComplaintSubtaskMessage("Editing selected complaint subtask.");
}

function showComplaintStageNote(card, complaint, stageId) {
  card.querySelectorAll(".project-route-step").forEach((step) => {
    step.classList.toggle("is-selected", step.dataset.stageId === stageId);
  });
  const focus = card.querySelector("[data-complaint-stage-focus]");
  if (focus) focus.outerHTML = renderComplaintStageFocus(complaint, stageId);
}

function fillComplaintForm(complaint) {
  const fields = elements.complaintFields;
  fields.id.value = complaint.id;
  fields.customerName.value = complaint.customerName || "";
  fields.phone.value = complaint.phone || "";
  fields.reference.value = complaint.reference || "";
  fields.type.value = complaint.type || "Material issue";
  fields.owner.value = complaint.ownerId || currentUser.id;
  fields.department.value = complaint.department || currentUser.department || "sales";
  fields.raisedDate.value = complaint.raisedDate || getToday();
  fields.targetDate.value = complaint.targetDate || getToday();
  fields.stage.value = complaint.stage || "registered";
  fields.priority.value = complaint.priority || "Medium";
  fields.progress.value = complaint.progress || 0;
  fields.status.value = complaint.status || "open";
  fields.details.value = complaint.details || "";
  fields.stageNote.value = complaint.stageNotes?.[fields.stage.value]?.text || "";
  elements.complaintFormTitle.textContent = "Update complaint";
}

function resetComplaintForm(closeForm = true) {
  if (!elements.complaintForm) return;
  elements.complaintForm.reset();
  elements.complaintFields.id.value = "";
  elements.complaintFields.owner.value = currentUser?.id || staff[0]?.id || "";
  elements.complaintFields.department.value = currentUser?.department || "sales";
  elements.complaintFields.raisedDate.value = getToday();
  elements.complaintFields.targetDate.value = getToday();
  elements.complaintFields.stage.value = "registered";
  elements.complaintFields.priority.value = "Medium";
  elements.complaintFields.progress.value = 0;
  elements.complaintFields.status.value = "open";
  elements.complaintFields.stageNote.value = "";
  elements.complaintFields.files.value = "";
  elements.complaintFormTitle.textContent = "New complaint";
  setComplaintMessage("");
  elements.complaintForm.classList.toggle("is-hidden", closeForm);
}

function syncComplaintStageNote() {
  const id = elements.complaintFields.id.value;
  const complaint = complaints.find((item) => item.id === id);
  elements.complaintFields.stageNote.value = complaint?.stageNotes?.[elements.complaintFields.stage.value]?.text || "";
}

async function handleComplaintFileAction(button, complaint) {
  const row = button.closest("[data-complaint-file-id]");
  const fileMeta = complaint.documents?.find((item) => item.id === row?.dataset.complaintFileId);
  if (!fileMeta?.id) {
    setComplaintMessage("This complaint document is not available. Please upload it again.", true);
    return;
  }
  const stored = await getComplaintFile(fileMeta.id);
  if (!stored?.file) {
    setComplaintMessage("Complaint document file not found. Please upload it again.", true);
    return;
  }
  const url = URL.createObjectURL(stored.file);
  if (button.dataset.complaintAction === "download-file") {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileMeta.name || stored.fileName || "complaint-document";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setComplaintMessage("Complaint document download started.");
  } else {
    window.open(url, "_blank", "noopener");
    setComplaintMessage("Complaint document opened.");
  }
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}

function setComplaintMessage(message, isError = false) {
  elements.complaintMessage.textContent = message;
  elements.complaintMessage.classList.toggle("is-error", isError);
}

function createSequenceId(prefix, items) {
  const largest = items
    .map((item) => Number(String(item.id || "").replace(`${prefix}-`, "")))
    .filter(Number.isFinite)
    .sort((a, b) => b - a)[0] || 1000;
  return `${prefix}-${largest + 1}`;
}

function setLedgerMessage(message, isError = false) {
  elements.ledgerMessage.textContent = message;
  elements.ledgerMessage.classList.toggle("is-error", isError);
}

function renderReports() {
  const visibleReports = getVisibleReports();

  if (!visibleReports.length) {
    elements.reportList.innerHTML = `<div class="empty-column">No reports submitted yet</div>`;
    return;
  }

  elements.reportList.innerHTML = visibleReports
    .map((report) => {
      const department = getReportDepartment(report.department);
      const valueRows = department.fields
        .map((field) => {
          const value = report.values[field.id] || "-";
          return `<span><strong>${field.label}:</strong> ${escapeHtml(value)}</span>`;
        })
        .join("");
      const attachment = report.attachment?.name
        ? `<a class="report-link" href="${report.attachment.dataUrl}" download="${escapeHtml(report.attachment.name)}">${escapeHtml(report.attachment.name)}</a>`
        : `<span>No file attached</span>`;

      return `
        <article class="report-card">
          <header>
            <div>
              <h3>${department.label}</h3>
              <p>${formatDate(report.reportDate)} - ${escapeHtml(report.submittedByName)}</p>
            </div>
            <span class="pill">${escapeHtml(report.submittedBy)}</span>
          </header>
          <div class="report-values">${valueRows}</div>
          <p>${escapeHtml(report.notes || "No notes added")}</p>
          <div class="report-file">${attachment}</div>
        </article>
      `;
    })
    .join("");
}

function getVisibleReports() {
  const selectedDepartment = elements.reportFilterDepartment.value;
  const ownerFilter = elements.reportOwnerFilter.value;

  return reports.filter((report) => {
    const departmentMatch = selectedDepartment === "all" || report.department === selectedDepartment;
    const ownerMatch = ownerFilter === "all" || report.submittedBy === currentUser.id;
    const staffScope = hasAdminAccess() || report.submittedBy === currentUser.id;
    return departmentMatch && ownerMatch && staffScope && reportMatchesDateFilter(report);
  });
}

function reportMatchesDateFilter(report) {
  const period = elements.reportPeriodFilter.value;
  if (period === "all") return true;
  if (period === "daily") {
    const selected = elements.reportDailyFilter.value || getToday();
    return report.reportDate === selected;
  }
  if (period === "monthly") {
    const selectedMonth = elements.reportMonthFilter.value || getToday().slice(0, 7);
    return report.reportDate?.slice(0, 7) === selectedMonth;
  }
  if (period === "range") {
    const from = elements.reportFromFilter.value;
    const to = elements.reportToFilter.value;
    if (from && report.reportDate < from) return false;
    if (to && report.reportDate > to) return false;
    return true;
  }
  return true;
}

function getReportDepartment(id) {
  return reportDepartments.find((department) => department.id === id) || reportDepartments[0];
}

function createReportId() {
  const largest = reports
    .map((report) => Number(report.id.replace("RPT-", "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `RPT-${largest + 1}`;
}

function setReportMessage(message, isError = false) {
  elements.reportMessage.textContent = message;
  elements.reportMessage.classList.toggle("is-error", isError);
}

function populateSupplierSelects() {
  const supplierOptions = suppliers
    .map((supplier) => `<option value="${supplier.id}">${supplier.name} - ${supplier.category}</option>`)
    .join("");
  elements.outsourceFields.supplier.innerHTML = supplierOptions || `<option value="">Add supplier first</option>`;
  elements.outsourceSupplierFilter.innerHTML = `<option value="all">All suppliers</option>${supplierOptions}`;
}

function populateOutsourceOrderSelect() {
  const eligibleOrders = orders.filter(isSalesOrderAvailableForPoLink);
  elements.outsourceFields.order.innerHTML = eligibleOrders.length
    ? eligibleOrders
      .map((order) => `<option value="${order.id}">${escapeHtml(order.salesOrderNo)} - ${escapeHtml(order.customerName)}</option>`)
      .join("")
    : '<option value="">No pending Sales Orders to link</option>';
}

function populateOutsourceBatchSelect() {
  const pendingPurchaseOrders = outsourcing.filter(isPendingPurchaseOrder);
  elements.outsourceFields.batchTarget.innerHTML = pendingPurchaseOrders.length
    ? pendingPurchaseOrders.map((batch) => {
      return `<option value="${batch.id}">${escapeHtml(formatPendingSupplierPoOption(batch))}</option>`;
    }).join("")
    : '<option value="">No pending PO available</option>';
  toggleOutsourceBatchMode();
}

function isSalesOrderAvailableForPoLink(order) {
  if (!order?.salesOrderNo) return false;
  if (order.invoiceNo) return false;
  return !["billing", "delivery", "completed", "cancelled"].includes(order.stage);
}

function isPendingPurchaseOrder(batch) {
  return Boolean(batch?.poNo) && batch.status !== "received";
}

function formatPendingSupplierPoOption(batch) {
  const supplier = suppliers.find((item) => item.id === batch.supplierId);
  const linkedCount = getBatchSalesOrderLabels(batch).length;
  const linkedText = linkedCount ? ` - ${linkedCount} linked SOD${linkedCount === 1 ? "" : "s"}` : "";
  return `${supplier?.name || "Supplier"} - PO ${batch.poNo}${linkedText}`;
}

function populateProcurementBatchSelect() {
  const selected = elements.procurementFields.batch.value;
  elements.procurementFields.batch.innerHTML = suppliers.length
    ? suppliers.map((supplier) => {
        return `<option value="${supplier.id}">${escapeHtml(supplier.name)}</option>`;
      }).join("")
    : '<option value="">Add supplier first</option>';
  if (suppliers.some((supplier) => supplier.id === selected)) elements.procurementFields.batch.value = selected;
}

function formatSupplierPoOption(batch) {
  const supplier = suppliers.find((item) => item.id === batch.supplierId);
  const salesOrders = getBatchSalesOrderLabels(batch);
  const salesOrderText = salesOrders.length === 1 ? "1 Sales Order" : `${salesOrders.length} Sales Orders`;
  const poText = batch.poNo ? `PO ${batch.poNo}` : "PO pending";
  return `${supplier?.name || "Supplier"} - ${salesOrderText} - ${poText}`;
}

function getBatchSalesOrderLabels(batch) {
  return [...new Set((batch.items || [])
    .map((line) => line.salesOrderNo || line.orderId)
    .filter(Boolean))];
}

function renderSupplierPoSummary(batch) {
  const salesOrders = getBatchSalesOrderLabels(batch);
  const salesOrderBadges = salesOrders.length
    ? salesOrders.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")
    : '<span class="muted-text">No Sales Order linked</span>';
  const invoiceBadges = batch.invoices?.length
    ? batch.invoices.map((invoice) => `<span class="pill">${escapeHtml(invoice.invoiceNo)}</span>`).join("")
    : '<span class="muted-text">No supplier invoices linked</span>';

  return `
    <div class="supplier-po-summary">
      <div>
        <strong>Linked Sales Orders</strong>
        <div class="pill-row">${salesOrderBadges}</div>
      </div>
      <div>
        <strong>Supplier invoices</strong>
        <div class="pill-row">${invoiceBadges}</div>
      </div>
    </div>
  `;
}

function renderSupplierPoListForSupplier(supplierId) {
  const supplierPos = outsourcing.filter((item) => item.supplierId === supplierId && item.poNo);
  if (!supplierPos.length) return '<span class="muted-text">No PO created for this supplier yet</span>';
  return `
    <div class="supplier-po-summary">
      <div>
        <strong>Saved POs for this supplier</strong>
        <div class="supplier-po-list">
          ${supplierPos.map((item) => {
            const dateText = item.poDate ? ` - ${formatDate(item.poDate)}` : "";
            const matchText = getProformaMatchLabel(item.proformaMatchStatus);
            return `
              <div class="supplier-po-item">
                <span class="pill">${escapeHtml(item.poNo)}${escapeHtml(dateText)}</span>
                <span class="pill ${item.proformaMatchStatus === "difference" ? "warning-pill" : item.proformaMatchStatus === "matched" ? "success-pill" : ""}">${escapeHtml(matchText)}</span>
                ${item.proformaMatchReason ? `<span class="muted-text">${escapeHtml(item.proformaMatchReason)}</span>` : ""}
                ${renderProformaDownloadLinks(item)}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function getProformaMatchLabel(status) {
  if (status === "matched") return "Matched";
  if (status === "difference") return "Difference found";
  return "Not checked";
}

function renderProformaDownloadLinks(batch) {
  if (!batch.proformas?.length) return '<span class="muted-text">No proforma uploaded</span>';
  return `<div class="proforma-downloads">${batch.proformas.map((proforma, index) => {
    const attachment = proforma.attachment;
    const label = attachment?.name || proforma.fileName || `Proforma ${index + 1}`;
    const dateText = proforma.date ? ` - ${formatDate(proforma.date)}` : "";
    return `
      <span class="proforma-file-chip">
        <span>${escapeHtml(label)}${escapeHtml(dateText)}</span>
        <button class="ghost-button mini-button" type="button" data-proforma-action="view" data-batch-id="${batch.id}" data-proforma-id="${proforma.id}">View</button>
        <button class="ghost-button mini-button" type="button" data-proforma-action="download" data-batch-id="${batch.id}" data-proforma-id="${proforma.id}">Download</button>
      </span>
    `;
  }).join("")}</div>`;
}

function populateDeliveryDrivers() {
  const drivers = staff.filter((person) => person.role === "Driver" && !person.admin);
  elements.deliveryFields.driver.innerHTML = drivers.length
    ? drivers.map((driver) => `<option value="${driver.id}">${escapeHtml(driver.name)} - ${escapeHtml(driver.id)}</option>`).join("")
    : '<option value="">Create a Driver user first</option>';
}

function populateSelectedDriverPhone() {
  const driver = staff.find((person) => person.id === elements.deliveryFields.driver.value);
  elements.deliveryFields.driverPhone.value = driver?.phone || "";
}

function populateDeliveryVehicles() {
  elements.deliveryFields.vehicleNumber.innerHTML = deliveryVehicles
    .map((vehicle) => `<option value="${vehicle.number}">${vehicle.number}</option>`)
    .join("");
  populateSelectedVehicleDetails();
}

function populateSelectedVehicleDetails() {
  const vehicle = deliveryVehicles.find((item) => item.number === elements.deliveryFields.vehicleNumber.value) || deliveryVehicles[0];
  elements.deliveryFields.vehicleDetails.value = vehicle?.details || "DOSTH";
}

function hasProcurementAccess() {
  const access = getPersonAccessText(currentUser);
  return hasAdminAccess() || isPurchaseStaff(currentUser) || access.includes("procurement") || access.includes("purchase");
}

function renderProcurementDocuments() {
  const allowed = hasProcurementAccess();
  elements.procurementDocumentForm.classList.toggle("is-hidden", !allowed);
  elements.outsourceFields.poNo.readOnly = !allowed;
  elements.outsourceFields.poNo.classList.toggle("locked-input", !allowed);
  if (!allowed) return;

  const supplier = suppliers.find((item) => item.id === elements.procurementFields.batch.value) || suppliers[0];
  if (!supplier) {
    elements.procurementFields.poNo.value = "";
    elements.procurementFields.invoiceDate.value = "";
    elements.linkedInvoiceSummary.innerHTML = '<span class="muted-text">Create a supplier first.</span>';
    return;
  }
  elements.procurementFields.batch.value = supplier.id;
  elements.procurementFields.poNo.value = "";
  elements.procurementFields.invoiceDate.value = "";
  elements.procurementFields.matchStatus.value = "";
  elements.procurementFields.matchReason.value = "";
  elements.procurementFields.poNo.readOnly = false;
  elements.procurementFields.poNo.classList.remove("locked-input");
  elements.procurementFields.poNo.title = "";
  updateProcurementMatchReasonState();
  elements.linkedInvoiceSummary.innerHTML = renderSupplierPoListForSupplier(supplier.id);
}

function updateProcurementMatchReasonState() {
  const isDifference = elements.procurementFields.matchStatus.value === "difference";
  elements.procurementFields.matchReason.required = isDifference;
  elements.procurementFields.matchReason.closest("label")?.classList.toggle("required-field", isDifference);
  elements.procurementFields.matchReason.placeholder = isDifference
    ? "Reason is required when there is a difference"
    : "Mention the difference if supplier invoice and proforma are not matching";
}

async function saveProcurementDocuments(event) {
  event.preventDefault();
  if (!hasProcurementAccess()) return;
  const supplier = suppliers.find((item) => item.id === elements.procurementFields.batch.value);
  if (!supplier) {
    setProcurementDocumentMessage("Select a supplier.", true);
    return;
  }

  const poNo = elements.procurementFields.poNo.value.trim();
  const proformaDate = elements.procurementFields.invoiceDate.value;
  const file = elements.procurementFields.invoiceFile.files[0];
  const matchStatus = elements.procurementFields.matchStatus.value;
  const matchReason = elements.procurementFields.matchReason.value.trim();
  if (!poNo) {
    setProcurementDocumentMessage("Enter the issued Purchase Order number.", true);
    return;
  }
  if (matchStatus === "difference" && !matchReason) {
    setProcurementDocumentMessage("Mention the reason when supplier invoice and proforma are not matching.", true);
    elements.procurementFields.matchReason.focus();
    return;
  }
  let batch = outsourcing.find((item) =>
    item.supplierId === supplier.id && String(item.poNo || "").toLowerCase() === poNo.toLowerCase()
  );
  if (!batch) {
    batch = {
      id: createOutsourceId(),
      supplierId: supplier.id,
      expectedDate: "",
      poDate: proformaDate,
      poNo,
      notes: "",
      status: "waitingItem",
      createdBy: currentUser.id,
      createdAt: new Date().toISOString(),
      history: [`Purchase Order ${poNo} created for ${supplier.name} by ${currentUser.name}`],
      invoices: [],
      proformas: [],
      proformaMatchStatus: matchStatus,
      proformaMatchReason: matchReason,
      proformaCheckedBy: matchStatus ? currentUser.id : "",
      proformaCheckedAt: matchStatus ? new Date().toISOString() : "",
      items: []
    };
    outsourcing = [batch, ...outsourcing];
  } else {
    batch.poDate = proformaDate || batch.poDate || "";
    batch.history = [...(batch.history || []), `Purchase Order ${poNo} updated by ${currentUser.name}`];
  }
  if (matchStatus) {
    batch.proformaMatchStatus = matchStatus;
    batch.proformaMatchReason = matchStatus === "difference" ? matchReason : "";
    batch.proformaCheckedBy = currentUser.id;
    batch.proformaCheckedAt = new Date().toISOString();
    batch.history = [...(batch.history || []), `Proforma check marked ${getProformaMatchLabel(matchStatus)} by ${currentUser.name}${matchStatus === "difference" ? `: ${matchReason}` : ""}`];
    if (matchStatus === "difference") createProformaDifferenceNotification(batch, supplier, matchReason);
  }
  if (file) {
    const proformaId = `PRO-${Date.now()}`;
    try {
      setProcurementDocumentMessage("Saving proforma file...");
      await saveProcurementFile(proformaId, file);
    } catch (error) {
      setProcurementDocumentMessage("The proforma file could not be saved. Try uploading it again.", true);
      return;
    }
    batch.proformas ||= [];
    batch.proformas.push({
      id: proformaId,
      date: proformaDate,
      attachment: {
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size
      },
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      fileSize: file.size,
      fileStored: true,
      addedBy: currentUser.id,
      addedAt: new Date().toISOString()
    });
    batch.history = [...(batch.history || []), `Proforma file uploaded by ${currentUser.name}`];
  }
  linkBatchDocumentsToOrders(batch);
  persistOutsourcing();
  elements.procurementFields.invoiceNo.value = "";
  elements.procurementFields.invoiceDate.value = "";
  elements.procurementFields.invoiceFile.value = "";
  elements.procurementFields.matchStatus.value = "";
  elements.procurementFields.matchReason.value = "";
  elements.procurementDocumentForm.classList.add("is-hidden");
  updateProcurementMatchReasonState();
  populateOutsourceBatchSelect();
  populateProcurementBatchSelect();
  elements.procurementFields.batch.value = supplier.id;
  setProcurementDocumentMessage("Purchase Order saved.");
  render();
}

function linkBatchDocumentsToOrders(batch) {
  const latestInvoice = batch.invoices?.at(-1);
  const orderIds = new Set((batch.items || []).map((item) => item.orderId).filter(Boolean));
  orders.forEach((order) => {
    if (!orderIds.has(order.id)) return;
    order.purchaseOrderNo ||= batch.poNo;
    order.supplierInvoices ||= [];
    if (latestInvoice && !order.supplierInvoices.some((invoice) => invoice.id === latestInvoice.id)) {
      order.supplierInvoices.push({
        id: latestInvoice.id,
        batchId: batch.id,
        invoiceNo: latestInvoice.invoiceNo,
        invoiceDate: latestInvoice.invoiceDate,
        supplierId: batch.supplierId
      });
      order.history = [...(order.history || []), `Supplier invoice ${latestInvoice.invoiceNo} linked from ${batch.poNo || "supplier PO"}`];
    }
  });
  persistOrders();
}

function createProformaDifferenceNotification(batch, supplier, reason) {
  const recipient = staff.find((person) => person.id === "muhammed") ||
    staff.find((person) => person.role === "Purchase Supervisor");
  if (!recipient) return;
  notifications = [{
    id: `NTF-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: "proformaDifference",
    recipientOnly: true,
    recipientId: recipient.id,
    recipientDepartment: recipient.department,
    batchId: batch.id,
    label: "Proforma difference",
    title: `${supplier?.name || "Supplier"} - PO ${batch.poNo || "pending"}`,
    message: `${currentUser.name} marked a difference in supplier invoice/proforma. Reason: ${reason}`,
    fromDepartment: "Procurement and Purchase Accounts",
    toStage: "purchaseOrder",
    createdAt: new Date().toISOString(),
    readBy: []
  }, ...notifications];
  persistNotifications();
}

function setProcurementDocumentMessage(message, isError = false) {
  elements.procurementDocumentMessage.textContent = message;
  elements.procurementDocumentMessage.classList.toggle("is-error", isError);
}

function toggleOutsourceBatchMode() {
  const batch = outsourcing.find((item) => item.id === elements.outsourceFields.batchTarget.value);
  if (!batch) {
    elements.outsourceFields.poNo.value = "";
    elements.outsourceFields.poNo.readOnly = !hasProcurementAccess();
    elements.outsourceFields.poNo.classList.toggle("locked-input", !hasProcurementAccess());
    return;
  }
  elements.outsourceFields.supplier.value = batch.supplierId;
  elements.outsourceFields.expectedDate.value = batch.expectedDate || "";
  elements.outsourceFields.poNo.value = batch.poNo || "";
  const locked = !hasProcurementAccess() || (Boolean(batch.poNo) && !hasAdminAccess());
  elements.outsourceFields.poNo.readOnly = locked;
  elements.outsourceFields.poNo.classList.toggle("locked-input", locked);
}

function openSupplierForm() {
  elements.supplierForm.classList.remove("is-hidden");
  elements.supplierForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.supplierFields.name.focus(), 120);
}

function closeSupplierForm() {
  elements.supplierForm.classList.add("is-hidden");
  setSupplierMessage("");
}

function openProcurementDocumentForm() {
  if (!hasProcurementAccess()) return;
  elements.procurementDocumentForm.classList.remove("is-hidden");
  elements.procurementDocumentForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.procurementFields.poNo.focus(), 120);
}

function closeProcurementDocumentForm() {
  elements.procurementDocumentForm.classList.add("is-hidden");
  setProcurementDocumentMessage("");
}

function openOutsourceForm() {
  elements.outsourceForm.classList.remove("is-hidden");
  elements.outsourceForm.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => elements.outsourceFields.order.focus(), 120);
}

function closeOutsourceForm() {
  elements.outsourceForm.classList.add("is-hidden");
  setOutsourceMessage("");
}

function saveSupplier(event) {
  event.preventDefault();
  const supplier = {
    id: createSupplierId(),
    name: elements.supplierFields.name.value.trim(),
    category: elements.supplierFields.category.value,
    contact: elements.supplierFields.contact.value.trim(),
    phone: elements.supplierFields.phone.value.trim(),
    notes: elements.supplierFields.notes.value.trim()
  };

  suppliers = [supplier, ...suppliers];
  persistSuppliers();
  elements.supplierForm.reset();
  elements.supplierForm.classList.add("is-hidden");
  populateSupplierSelects();
  renderSupplierList();
  setSupplierMessage("Supplier saved.");
}

function renderSupplierList() {
  elements.supplierList.innerHTML = suppliers.length
    ? suppliers.map((supplier) => `
        <article class="supplier-item">
          <div>
            <strong>${escapeHtml(supplier.name)}</strong>
            <span>${escapeHtml(supplier.category)} - ${escapeHtml(supplier.contact || "No contact")} - ${escapeHtml(supplier.phone || "No phone")}</span>
          </div>
          <span class="pill">${escapeHtml(supplier.id)}</span>
        </article>
      `).join("")
    : `<div class="empty-column">No suppliers added</div>`;
}

function getLinkedOutsourceBatches(order) {
  if (!order?.id) return [];
  return outsourcing.filter((batch) =>
    (batch.items || []).some((line) => line.orderId === order.id)
  );
}

function hasPendingLinkedOutsourcing(order) {
  return getLinkedOutsourceBatches(order).some((batch) => batch.status !== "received");
}

function canMoveLinkedOrderToPacking(order) {
  const batches = getLinkedOutsourceBatches(order);
  return batches.length > 0 && batches.every((batch) => batch.status === "received");
}

function linkOutsourceToOrder(order, batch) {
  if (!order) return;
  order.needsPurchase = true;
  if (batch.poNo) order.purchaseOrderNo ||= batch.poNo;
  if (["salesOrder", "packing", "logisticsCheck"].includes(order.stage) && hasPendingLinkedOutsourcing(order)) {
    order.stage = "purchaseOrder";
    order.assignedTo = getAssigneeForDesignation(["Purchase Supervisor", "Purchase Accountant"], "muhammed");
  }
  order.history = [...(order.history || []), `Outsourcing linked to ${formatSupplierPoOption(batch)}`];
  persistOrders();
}

function saveOutsourceRequest(event) {
  event.preventDefault();
  if (!suppliers.length) {
    setOutsourceMessage("Add a supplier before creating an outsourcing request.", true);
    return;
  }

  const order = orders.find((item) => item.id === elements.outsourceFields.order.value);
  if (!order || !order.salesOrderNo) {
    setOutsourceMessage("Create or select a Sales Order first, then link it to a PO.", true);
    elements.outsourceFields.order.focus();
    return;
  }
  if (!isSalesOrderAvailableForPoLink(order)) {
    setOutsourceMessage("This Sales Order is already billed or closed, so it cannot be linked to a PO.", true);
    populateOutsourceOrderSelect();
    return;
  }
  const existingBatchId = elements.outsourceFields.batchTarget.value;
  if (existingBatchId !== "new") {
    const batch = outsourcing.find((item) => item.id === existingBatchId);
    if (!batch) {
      setOutsourceMessage("Select a pending supplier PO first.", true);
      return;
    }
    if (!isPendingPurchaseOrder(batch)) {
      setOutsourceMessage("This PO is already received, so it cannot accept more Sales Orders.", true);
      populateOutsourceBatchSelect();
      return;
    }

    batch.items = [...(batch.items || []), createOutsourceLineFromForm(order)];
    batch.history = [...(batch.history || []), `Line item added by ${currentUser.name}`];
    if (elements.outsourceFields.notes.value.trim()) {
      batch.notes = elements.outsourceFields.notes.value.trim();
    }
    linkOutsourceToOrder(order, batch);
    persistOutsourcing();
    elements.outsourceForm.reset();
    elements.outsourceForm.classList.add("is-hidden");
    populateOutsourceOrderSelect();
    populateOutsourceBatchSelect();
    render();
    setOutsourceMessage("Sales Order item linked to supplier PO.");
    return;
  }

  const batch = {
    id: createOutsourceId(),
    supplierId: elements.outsourceFields.supplier.value,
    expectedDate: elements.outsourceFields.expectedDate.value,
    poNo: hasProcurementAccess() ? elements.outsourceFields.poNo.value.trim() : "",
    notes: elements.outsourceFields.notes.value.trim(),
    status: "waitingItem",
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    history: [`Supplier PO link created by ${currentUser.name}`],
    invoices: [],
    items: [
      createOutsourceLineFromForm(order)
    ]
  };

  outsourcing = [batch, ...outsourcing];
  linkOutsourceToOrder(order, batch);
  persistOutsourcing();
  elements.outsourceForm.reset();
  elements.outsourceForm.classList.add("is-hidden");
  populateOutsourceOrderSelect();
  populateOutsourceBatchSelect();
  render();
  setOutsourceMessage("Supplier PO link created.");
}

function renderOutsourceStats() {
  elements.statOutsourceOpen.textContent = outsourcing.filter((item) => item.status !== "received").length;
  elements.statOutsourceWaiting.textContent = outsourcing.filter((item) => item.status === "waitingItem").length;
  elements.statOutsourceDelayed.textContent = outsourcing.filter((item) => item.status === "delayed").length;
  elements.statOutsourceReceived.textContent = outsourcing.filter((item) => item.status === "received").length;
}

function renderOutsourcing() {
  const statusFilter = elements.outsourceStatusFilter.value;
  const supplierFilter = elements.outsourceSupplierFilter.value;
  const visible = outsourcing.filter((item) => {
    const statusMatch = statusFilter === "all" || item.status === statusFilter;
    const supplierMatch = supplierFilter === "all" || item.supplierId === supplierFilter;
    return statusMatch && supplierMatch;
  });

  elements.outsourcingBoard.innerHTML = outsourceStatuses
    .map((status) => {
      const requests = visible.filter((item) => item.status === status.id);
      return `
        <section class="column">
          <header class="column-header">
            <span>${status.short}</span>
            <span>${requests.length}</span>
          </header>
          <div class="order-stack">
            ${requests.length ? requests.map(renderOutsourceCard).join("") : `<div class="empty-column">No supplier work here</div>`}
          </div>
        </section>
      `;
    })
    .join("");

  elements.outsourcingBoard.querySelectorAll("[data-outsource-action]").forEach((button) => {
    button.addEventListener("click", () => moveOutsourceStatus(button.dataset.outsourceId, button.dataset.outsourceAction));
  });

  renderSalesOrderOutsourceList();
}

function renderSalesOrderOutsourceList() {
  const grouped = new Map();
  outsourcing.forEach((batch) => {
    const supplier = suppliers.find((item) => item.id === batch.supplierId);
    (batch.items || []).forEach((line) => {
      const key = line.orderId || line.salesOrderNo || "unlinked";
      if (!grouped.has(key)) {
        grouped.set(key, {
          orderId: line.orderId,
          salesOrderNo: line.salesOrderNo,
          customerName: line.customerName,
          lines: []
        });
      }
      grouped.get(key).lines.push({ ...line, batch, supplier });
    });
  });

  const groups = [...grouped.values()];
  elements.salesOrderOutsourceList.innerHTML = groups.length
    ? groups.map((group) => `
        <article class="report-card">
          <header>
            <div>
              <h3>${escapeHtml(group.salesOrderNo || group.orderId || "Unlinked sales order")}</h3>
              <p>${escapeHtml(group.customerName || "Customer not set")}</p>
            </div>
            <span class="pill">${group.lines.length} items</span>
          </header>
          <div class="report-values">
            ${group.lines.map((line) => `
              <span>
                <strong>${escapeHtml(line.supplier?.name || "Supplier missing")}:</strong>
                PO ${escapeHtml(line.batch.poNo || "pending")} -
                ${escapeHtml(line.category)} - ${escapeHtml(line.brand || "Brand pending")} - ${escapeHtml(line.quantity || "Qty pending")} -
                ${escapeHtml(outsourceStatusLabel(line.batch.status))}
                ${line.batch.invoices?.length ? ` - Supplier invoice: ${line.batch.invoices.map((invoice) => escapeHtml(invoice.invoiceNo)).join(", ")}` : ""}
              </span>
            `).join("")}
          </div>
        </article>
      `).join("")
    : `<div class="empty-column">No sales order outsourcing links yet</div>`;
}

function setOutsourceView(view) {
  activeOutsourceView = view;
  elements.outsourcingBoard.classList.toggle("is-hidden", view !== "supplier");
  elements.salesOrderOutsourceList.classList.toggle("is-hidden", view !== "salesOrder");
  elements.supplierBatchViewButton.classList.toggle("active", view === "supplier");
  elements.salesOrderOutsourceViewButton.classList.toggle("active", view === "salesOrder");
  renderOutsourcing();
}

function setOutsourceTab(tab) {
  activeOutsourceTab = tab;
  elements.supplierCreationTab.classList.toggle("is-hidden", tab !== "supplierCreation");
  elements.poCreationTab.classList.toggle("is-hidden", tab !== "poCreation");
  elements.salesOrderPoLinkTab.classList.toggle("is-hidden", tab !== "salesOrderPoLink");
  elements.supplierCreationTabButton.classList.toggle("active", tab === "supplierCreation");
  elements.poCreationTabButton.classList.toggle("active", tab === "poCreation");
  elements.salesOrderPoLinkTabButton.classList.toggle("active", tab === "salesOrderPoLink");
}

function setProductTab(tab) {
  activeProductTab = tab;
  elements.catalogueTabButton.classList.toggle("active", tab === "catalogues");
  elements.priceListTabButton.classList.toggle("active", tab === "prices");
  elements.catalogueTab.classList.toggle("is-hidden", tab !== "catalogues");
  elements.priceListTab.classList.toggle("is-hidden", tab !== "prices");
}

function openCatalogueDialog() {
  setCatalogueMessage("");
  elements.catalogueFields.date.value = elements.catalogueFields.date.value || getToday();
  elements.catalogueDialog.showModal();
}

function closeCatalogueDialog() {
  if (elements.catalogueDialog.open) elements.catalogueDialog.close();
}

function openPriceDialog() {
  if (!canUpdatePriceRevision()) {
    setPriceMessage("Only admins and price revision staff can update the Friday price list.", true);
    return;
  }
  setPriceMessage("");
  elements.priceFields.effectiveDate.value = elements.priceFields.effectiveDate.value || getToday();
  elements.priceDialog.showModal();
}

function closePriceDialog() {
  if (elements.priceDialog.open) elements.priceDialog.close();
}

function renderProductLibrary() {
  renderProductStats();
  renderProductCategories();
  togglePriceRevisionAccess();
  renderCatalogues();
  renderPrices();
  setProductTab(activeProductTab);
}

function normalizeProductCategory(category) {
  const legacyMap = {
    "Acrylic sheet": "Acrylic sheets",
    Laminate: "Laminates",
    "Kitchen fitting": "Kitchen hardware",
    Hardware: "Fittings"
  };
  return legacyMap[category] || category || "Plywood";
}

function canUpdatePriceRevision() {
  const access = `${currentUser?.accessLabel || ""} ${currentUser?.role || ""}`.toLowerCase();
  return hasAdminAccess() || access.includes("price revision");
}

function togglePriceRevisionAccess() {
  const canUpdate = canUpdatePriceRevision();
  elements.openPriceUpdateButton.disabled = !canUpdate;
  elements.priceForm.querySelectorAll("input, select, textarea, button[type='submit']").forEach((field) => {
    field.disabled = !canUpdate;
  });
  if (!canUpdate) {
    setPriceMessage("Only admins and price revision staff can update the Friday price list.", true);
  } else if (elements.priceMessage.textContent === "Only admins and price revision staff can update the Friday price list.") {
    setPriceMessage("");
  }
}

function renderProductStats() {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  elements.statCatalogues.textContent = catalogues.length;
  elements.statPricedBrands.textContent = new Set(prices.map((price) => price.brand.toLowerCase())).size;
  elements.statPriceEntries.textContent = prices.length;
  elements.statPricesThisWeek.textContent = prices.filter((price) => new Date(price.updatedAt || price.createdAt) >= weekAgo).length;
}

function renderProductCategories() {
  const today = new Date(getToday());
  const daysSinceFriday = (today.getDay() + 2) % 7;
  const friday = new Date(today);
  friday.setDate(today.getDate() - daysSinceFriday);
  const fridayKey = friday.toISOString().slice(0, 10);
  const fridayUpdates = prices.filter((price) => {
    const updateDate = (price.updatedAt || price.createdAt || price.effectiveDate || "").slice(0, 10);
    return updateDate >= fridayKey;
  });
  elements.priceFridayStatus.textContent = fridayUpdates.length
    ? `${fridayUpdates.length} Friday price updates saved`
    : "Friday price revision pending";
  elements.priceFridayStatus.classList.toggle("is-complete", fridayUpdates.length > 0);

  elements.productCategoryGrid.innerHTML = productCategories.map((category) => {
    const catalogueCount = catalogues.filter((item) => item.category === category).length;
    const priceCount = prices.filter((item) => item.category === category).length;
    const latestPrice = prices
      .filter((item) => item.category === category)
      .sort((a, b) => new Date(b.updatedAt || b.createdAt || b.effectiveDate) - new Date(a.updatedAt || a.createdAt || a.effectiveDate))[0];
    return `
      <button class="product-category-card" type="button" data-product-category="${escapeHtml(category)}">
        <strong>${escapeHtml(category)}</strong>
        <div>
          <span>${catalogueCount} catalogues</span>
          <span>${priceCount} prices</span>
        </div>
        <p>${latestPrice ? `Latest: ${escapeHtml(latestPrice.brand)} - ${escapeHtml(latestPrice.effectiveDate || "No date")}` : "No price update yet"}</p>
      </button>
    `;
  }).join("");
  elements.productCategoryGrid.querySelectorAll("[data-product-category]").forEach((button) => {
    button.addEventListener("click", () => {
      elements.catalogueFilterCategory.value = button.dataset.productCategory;
      elements.priceFilterCategory.value = button.dataset.productCategory;
      setProductTab("catalogues");
      renderCatalogues();
      renderPrices();
    });
  });
}

async function saveCatalogue(event) {
  event.preventDefault();
  const file = elements.catalogueFields.file.files[0];
  if (!file) {
    setCatalogueMessage("Select the catalogue file.", true);
    return;
  }
  const catalogueId = createLibraryId("CAT", catalogues);
  const catalogue = {
    id: catalogueId,
    brand: elements.catalogueFields.brand.value.trim(),
    category: normalizeProductCategory(elements.catalogueFields.category.value),
    catalogueDate: elements.catalogueFields.date.value,
    notes: elements.catalogueFields.notes.value.trim(),
    fileName: file.name,
    fileType: file.type || "application/octet-stream",
    fileSize: file.size,
    sizeLabel: formatFileSize(file.size),
    storedAsReference: false,
    fileStored: true,
    uploadedBy: currentUser.id,
    uploadedAt: new Date().toISOString()
  };
  try {
    setCatalogueMessage("Saving catalogue file...");
    await saveCatalogueFile(catalogueId, file);
    catalogues = [catalogue, ...catalogues];
    persistCatalogues();
    elements.catalogueForm.reset();
    elements.catalogueFields.date.value = getToday();
    setCatalogueMessage("Catalogue saved. Staff can now view or download it from the library.");
    closeCatalogueDialog();
    renderProductLibrary();
  } catch (error) {
    setCatalogueMessage("The catalogue could not be saved in this browser. Try a smaller file or upload again.", true);
  }
}

function renderCatalogues() {
  const query = elements.catalogueSearch.value.trim().toLowerCase();
  const category = elements.catalogueFilterCategory.value;
  const visible = catalogues.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const searchable = [item.brand, item.category, item.fileName, item.notes].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  elements.catalogueList.innerHTML = visible.length ? visible.map((item) => `
    <article class="report-card product-library-card" data-catalogue-id="${item.id}">
      <header>
        <div>
          <h3>${escapeHtml(item.brand)}</h3>
          <p>${escapeHtml(item.category)} - ${escapeHtml(item.catalogueDate || "No date")}</p>
        </div>
        <span class="pill">${escapeHtml(item.sizeLabel || formatFileSize(item.fileSize))}</span>
      </header>
      <div class="report-values">
        <span><strong>File:</strong> ${escapeHtml(item.fileName)}</span>
        ${item.notes ? `<span><strong>Notes:</strong> ${escapeHtml(item.notes)}</span>` : ""}
        <span><strong>Saved by:</strong> ${escapeHtml(getStaffName(item.uploadedBy))}</span>
      </div>
      <div class="product-card-actions">
        <span class="muted-text">${item.fileStored ? "Available to view and download" : "Old reference only. Please upload this catalogue again."}</span>
        <div class="product-card-buttons">
          <button class="ghost-button" type="button" data-catalogue-action="view">View</button>
          <button class="ghost-button" type="button" data-catalogue-action="download">Download</button>
        </div>
        ${hasAdminAccess() ? '<button class="danger-button visible" type="button" data-catalogue-action="delete">Delete</button>' : ""}
      </div>
    </article>
  `).join("") : '<div class="empty-column">No catalogues saved</div>';
}

function savePrice(event) {
  event.preventDefault();
  if (!canUpdatePriceRevision()) {
    setPriceMessage("Only admins and price revision staff can update the Friday price list.", true);
    return;
  }
  const price = {
    id: createLibraryId("PRC", prices),
    brand: elements.priceFields.brand.value.trim(),
    category: normalizeProductCategory(elements.priceFields.category.value),
    productName: elements.priceFields.productName.value.trim(),
    series: elements.priceFields.series.value.trim(),
    unit: elements.priceFields.unit.value.trim(),
    amount: Number(elements.priceFields.amount.value),
    effectiveDate: elements.priceFields.effectiveDate.value,
    notes: elements.priceFields.notes.value.trim(),
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  prices = [price, ...prices];
  persistPrices();
  elements.priceForm.reset();
  elements.priceFields.effectiveDate.value = getToday();
  setPriceMessage("Price entry saved.");
  closePriceDialog();
  renderProductLibrary();
}

function renderPrices() {
  const query = elements.priceSearch.value.trim().toLowerCase();
  const category = elements.priceFilterCategory.value;
  const visible = prices.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const searchable = [item.brand, item.category, item.productName, item.series, item.unit, item.notes].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  elements.priceList.innerHTML = visible.length ? renderPriceLibraryGroups(visible) : '<div class="empty-column">No price entries saved</div>';
}

function renderPriceLibraryGroups(items) {
  const sorted = [...items].sort((a, b) =>
    [a.category, a.brand, getPriceSeries(a), a.productName].join(" ").localeCompare(
      [b.category, b.brand, getPriceSeries(b), b.productName].join(" ")
    )
  );
  const byCategory = groupItemsBy(sorted, (item) => item.category || "Uncategorised");
  return Object.entries(byCategory).map(([category, categoryItems]) => {
    const byBrand = groupItemsBy(categoryItems, (item) => item.brand || "No brand");
    return `
      <section class="price-library-section">
        <header class="price-library-section-header">
          <div>
            <p class="eyebrow">${escapeHtml(category)}</p>
            <h3>${escapeHtml(category)} price list</h3>
          </div>
          <span class="pill">${categoryItems.length} items</span>
        </header>
        <div class="price-brand-list">
          ${Object.entries(byBrand).map(([brand, brandItems]) => renderPriceBrandGroup(brand, brandItems)).join("")}
        </div>
      </section>`;
  }).join("");
}

function renderPriceBrandGroup(brand, items) {
  const bySeries = groupItemsBy(items, getPriceSeries);
  return `
    <article class="price-brand-card">
      <header>
        <div>
          <h3>${escapeHtml(brand)}</h3>
          <p>${items.length} price entries</p>
        </div>
      </header>
      <div class="price-series-list">
        ${Object.entries(bySeries).map(([series, seriesItems]) => `
          <section class="price-series-group">
            <h4>${escapeHtml(series)}</h4>
            <div class="price-row-list">
              ${seriesItems.map(renderPriceRow).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    </article>`;
}

function renderPriceRow(item) {
  return `
    <article class="price-row" data-price-id="${item.id}">
      <div>
        <strong>${escapeHtml(item.productName)}</strong>
        <span>${escapeHtml(item.unit)} - Effective ${escapeHtml(item.effectiveDate || "No date")}</span>
        ${item.notes ? `<small>${escapeHtml(item.notes)}</small>` : ""}
      </div>
      <div class="price-row-action">
        <span>${formatCurrency(item.amount)}</span>
        ${hasAdminAccess() ? '<button class="danger-button visible" type="button" data-price-action="delete">Delete</button>' : ""}
      </div>
    </article>`;
}

function getPriceSeries(item) {
  if (item.series) return item.series;
  const source = `${item.productName || ""} ${item.notes || ""}`;
  const thickness = source.match(/\b\d+(?:\.\d+)?\s?(?:mm|millimetre|millimeter)\b/i);
  if (thickness) return thickness[0].replace(/\s+/g, " ");
  const series = source.match(/\b(?:premium|standard|economy|glossy|matte|texture|designer|regular)\s+series\b/i);
  return series ? series[0] : "General series";
}

function groupItemsBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item);
    groups[key] = groups[key] || [];
    groups[key].push(item);
    return groups;
  }, {});
}

async function handleCatalogueAction(event) {
  const button = event.target.closest("[data-catalogue-action]");
  if (!button) return;
  const card = button.closest("[data-catalogue-id]");
  const catalogueId = card?.dataset.catalogueId;
  const catalogue = catalogues.find((item) => item.id === catalogueId);
  if (!catalogue) return;

  if (button.dataset.catalogueAction === "delete") {
    if (!hasAdminAccess()) {
      setCatalogueMessage("Only admin can delete catalogue files.", true);
      return;
    }
    catalogues = catalogues.filter((item) => item.id !== catalogueId);
    persistCatalogues();
    await deleteCatalogueFile(catalogueId);
    renderProductLibrary();
    return;
  }

  if (!catalogue.fileStored) {
    setCatalogueMessage("This older catalogue is only a file reference. Please upload the file again to make it viewable.", true);
    return;
  }

  try {
    const stored = await getCatalogueFile(catalogueId);
    if (!stored?.file) {
      setCatalogueMessage("Catalogue file is missing from this browser. Please upload it again.", true);
      return;
    }
    const url = URL.createObjectURL(stored.file);
    if (button.dataset.catalogueAction === "download") {
      const link = document.createElement("a");
      link.href = url;
      link.download = catalogue.fileName || stored.fileName || "catalogue";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setCatalogueMessage("Catalogue download started.");
      return;
    }
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    setCatalogueMessage("Catalogue opened in a new tab.");
  } catch (error) {
    setCatalogueMessage("Could not open this catalogue. Please upload it again.", true);
  }
}

function handlePriceAction(event) {
  const button = event.target.closest("[data-price-action]");
  if (!button || button.dataset.priceAction !== "delete") return;
  if (!hasAdminAccess()) {
    setPriceMessage("Only admin can delete price entries.", true);
    return;
  }
  const card = button.closest("[data-price-id]");
  prices = prices.filter((item) => item.id !== card?.dataset.priceId);
  persistPrices();
  renderProductLibrary();
}

function setCatalogueMessage(message, isError = false) {
  elements.catalogueMessage.textContent = message;
  elements.catalogueMessage.classList.toggle("is-error", isError);
}

function setPriceMessage(message, isError = false) {
  elements.priceMessage.textContent = message;
  elements.priceMessage.classList.toggle("is-error", isError);
}

function createLibraryId(prefix, list) {
  const largest = list
    .map((item) => Number(String(item.id || "").replace(`${prefix}-`, "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `${prefix}-${largest + 1}`;
}

function formatFileSize(bytes) {
  if (!bytes) return "No size";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function getStaffName(staffId) {
  return staff.find((person) => person.id === staffId)?.name || staffId || "Staff";
}

function getResponsibleSalesmanId(order) {
  if (!order) return "";
  const assigned = staff.find((person) => person.id === order.assignedTo);
  if (assigned && isSalesStaff(assigned) && ["quotation", "salesOrder"].includes(order.stage)) return assigned.id;
  return order.salesmanId || (isSalesStaff(assigned) ? assigned.id : "") || order.createdBy || order.assignedTo || "";
}

function renderOutsourceCard(batch) {
  const supplier = suppliers.find((item) => item.id === batch.supplierId);
  const expected = batch.expectedDate ? formatDate(batch.expectedDate) : "No date";
  const nextStatus = getNextOutsourceStatus(batch.status);
  const itemRows = (batch.items || []).map((item) => `
    <div class="outsource-line">
      <strong>${escapeHtml(item.salesOrderNo || item.orderId || "No SOD")}</strong>
      <span>${escapeHtml(item.customerName || "Customer")} - ${escapeHtml(item.category)} - ${escapeHtml(item.quantity || "Qty pending")}</span>
      <span>${escapeHtml(item.brand || "Brand pending")} - ${escapeHtml(item.status || "Pending")}</span>
    </div>
  `).join("");

  return `
    <article class="order-card outsource-card">
      <div>
        <h3 class="order-title">${escapeHtml(supplier?.name || "Supplier missing")}</h3>
        <div class="order-meta">${escapeHtml(batch.poNo || "PO pending")} - ${expected}</div>
      </div>
      <div class="outsource-lines">${itemRows}</div>
      <div class="pill-row">
        <span class="pill">${batch.items?.length || 0} items</span>
        <span class="pill">${escapeHtml(outsourceStatusLabel(batch.status))}</span>
        <span class="pill ${batch.proformaMatchStatus === "difference" ? "warning-pill" : batch.proformaMatchStatus === "matched" ? "success-pill" : ""}">${escapeHtml(getProformaMatchLabel(batch.proformaMatchStatus))}</span>
      </div>
      ${batch.proformaMatchReason ? `<p class="order-meta">Difference reason: ${escapeHtml(batch.proformaMatchReason)}</p>` : ""}
      <p class="order-meta">${escapeHtml(batch.notes || "No coordination note")}</p>
      ${renderProformaCardLinks(batch)}
      ${renderSupplierInvoiceLinks(batch)}
      <div class="step-button-row">
        ${nextStatus ? `<button class="ghost-button" type="button" data-outsource-id="${batch.id}" data-outsource-action="${nextStatus.id}">${nextStatus.button}</button>` : ""}
        ${batch.status !== "received" ? `<button class="ghost-button" type="button" data-outsource-id="${batch.id}" data-outsource-action="delayed">Mark delayed</button>` : ""}
      </div>
    </article>
  `;
}

function renderProformaCardLinks(batch) {
  if (!batch.proformas?.length) return '<div class="report-file">No proforma uploaded</div>';
  return `<div class="report-file proforma-card-links"><strong>Proforma</strong>${renderProformaDownloadLinks(batch)}</div>`;
}

function renderSupplierInvoiceLinks(batch) {
  if (!batch.invoices?.length) return '<div class="report-file">No supplier invoice linked</div>';
  return `<div class="report-file">${batch.invoices.map((invoice) => {
    if (invoice.attachment?.dataUrl) {
      return `<a class="report-link" href="${invoice.attachment.dataUrl}" download="${escapeHtml(invoice.attachment.name)}">${escapeHtml(invoice.invoiceNo)}</a>`;
    }
    return `<span>${escapeHtml(invoice.invoiceNo)}</span>`;
  }).join(" - ")}</div>`;
}

async function handleProformaFileAction(event) {
  const button = event.target.closest("[data-proforma-action]");
  if (!button) return;
  const batch = outsourcing.find((item) => item.id === button.dataset.batchId);
  const proforma = batch?.proformas?.find((item) => item.id === button.dataset.proformaId);
  if (!batch || !proforma) return;

  let file = null;
  if (proforma.fileStored) {
    try {
      file = (await getProcurementFile(proforma.id))?.file;
    } catch (error) {
      file = null;
    }
  }

  if (!file && proforma.attachment?.dataUrl) {
    openOrDownloadDataUrl(proforma.attachment.dataUrl, proforma.attachment.name || proforma.fileName || "proforma", button.dataset.proformaAction);
    return;
  }

  if (!file) {
    setProcurementDocumentMessage("This older proforma file is missing. Please upload it again.", true);
    return;
  }

  const url = URL.createObjectURL(file);
  if (button.dataset.proformaAction === "download") {
    const link = document.createElement("a");
    link.href = url;
    link.download = proforma.fileName || proforma.attachment?.name || "proforma";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setProcurementDocumentMessage("Proforma download started.");
    return;
  }
  window.open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  setProcurementDocumentMessage("Proforma opened in a new tab.");
}

function openOrDownloadDataUrl(dataUrl, fileName, action) {
  if (action === "download") {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setProcurementDocumentMessage("Proforma download started.");
    return;
  }
  const win = window.open("", "_blank", "noopener");
  if (win) {
    win.document.write(`<iframe src="${dataUrl}" style="border:0;width:100%;height:100vh"></iframe>`);
    win.document.title = fileName;
  }
  setProcurementDocumentMessage("Proforma opened in a new tab.");
}

async function handleSalesInvoiceFileAction(button) {
  const order = orders.find((item) => item.id === button.dataset.orderId);
  const details = order?.deliveryDetails;
  if (!details?.invoiceFileId) return;
  try {
    const stored = await getSalesInvoiceFile(details.invoiceFileId);
    if (!stored?.file) {
      showExperienceMessage("Invoice PDF missing", order.customerName, "Upload the invoice PDF again from Billing.");
      return;
    }
    const url = URL.createObjectURL(stored.file);
    if (button.dataset.invoiceFileAction === "download") {
      const link = document.createElement("a");
      link.href = url;
      link.download = details.invoiceFileName || stored.fileName || `${order.invoiceNo || "invoice"}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showExperienceMessage("Invoice PDF", order.invoiceNo || order.customerName, "Download started.");
      return;
    }
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    showExperienceMessage("Invoice PDF", order.invoiceNo || order.customerName, "Opened in a new tab.");
  } catch (error) {
    showExperienceMessage("Invoice PDF", order?.customerName || "Ticket", "Could not open this invoice file.");
  }
}

async function handleQuotationFileAction(button) {
  const order = orders.find((item) => item.id === button.dataset.orderId);
  if (!order?.quotationFileId) return;
  try {
    const stored = await getSalesInvoiceFile(order.quotationFileId);
    if (!stored?.file) {
      showExperienceMessage("Quotation PDF missing", order.customerName, "Upload the quotation PDF again from Pre-sales.");
      return;
    }
    const url = URL.createObjectURL(stored.file);
    if (button.dataset.quotationFileAction === "download") {
      const link = document.createElement("a");
      link.href = url;
      link.download = order.quotationFileName || stored.fileName || `${order.quotationNo || "quotation"}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showExperienceMessage("Quotation PDF", order.quotationNo || order.customerName, "Download started.");
      return;
    }
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    showExperienceMessage("Quotation PDF", order.quotationNo || order.customerName, "Opened in a new tab.");
  } catch (error) {
    showExperienceMessage("Quotation PDF", order?.customerName || "Ticket", "Could not open this quotation file.");
  }
}

async function downloadQuotationPdfForWhatsApp(order) {
  try {
    if (!order?.quotationFileId) return false;
    const stored = await getSalesInvoiceFile(order.quotationFileId);
    if (!stored?.file) return false;
    const fileName = order.quotationFileName || stored.fileName || `${order.quotationNo || "quotation"}.pdf`;
    const quoteFile = stored.file instanceof File && stored.file.name === fileName
      ? stored.file
      : new File([stored.file], fileName, { type: stored.file.type || "application/pdf" });
    const url = URL.createObjectURL(quoteFile);
    const link = document.createElement("a");
    link.href = url;
    link.download = quoteFile.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (error) {
    return false;
  }
}

function openQuotationWhatsApp(order) {
  if (!order) return;
  const phone = normalizeWhatsAppPhone(order.customerPhone);
  if (!phone) {
    showExperienceMessage("WhatsApp not ready", order.customerName, "Customer WhatsApp number is missing.");
    return;
  }
  if (!order.quotationFileId) {
    showExperienceMessage("Quotation PDF missing", order.customerName, "Upload the quotation PDF before sending WhatsApp.");
    return;
  }
  const message = buildQuotationWhatsAppMessage(order);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  downloadQuotationPdfForWhatsApp(order);
  window.open(url, "_blank", "noopener");
  showExperienceMessage(
    "WhatsApp quotation",
    order.quotationNo || order.customerName,
    "WhatsApp message opened. Attach the downloaded quotation PDF before sending."
  );
}

function buildQuotationWhatsAppMessage(order) {
  return [
    `Dear ${order.customerName},`,
    "",
    "Greetings from EasyOps.",
    "As discussed, we have prepared the quotation for your requirement.",
    order.quotationNo ? `Quotation No: ${order.quotationNo}` : "",
    order.materialCategory ? `Material Category: ${order.materialCategory}` : "",
    order.itemDetails ? `Details: ${order.itemDetails}` : "",
    "",
    "Please find the quotation PDF attached for your review.",
    "Kindly check and confirm so we can proceed with the next step.",
    "",
    "Thank you."
  ].filter((line) => line !== "").join("\n");
}

async function downloadInvoicePdfForWhatsApp(order) {
  try {
    const invoiceFile = await getInvoicePdfForWhatsApp(order);
    if (!invoiceFile) return false;
    const url = URL.createObjectURL(invoiceFile);
    const link = document.createElement("a");
    link.href = url;
    link.download = invoiceFile.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (error) {
    return false;
  }
}

async function getInvoicePdfForWhatsApp(order) {
  const details = order?.deliveryDetails;
  if (!details?.invoiceFileId) return null;
  const stored = await getSalesInvoiceFile(details.invoiceFileId);
  if (!stored?.file) return null;
  const fileName = details.invoiceFileName || stored.fileName || `${order.invoiceNo || "invoice"}.pdf`;
  if (stored.file instanceof File && stored.file.name === fileName) return stored.file;
  return new File([stored.file], fileName, { type: stored.file.type || "application/pdf" });
}

function openInvoiceWhatsApp(order) {
  if (!order) return;
  const phone = normalizeWhatsAppPhone(order.customerPhone);
  if (!phone) {
    showExperienceMessage("WhatsApp not ready", order.customerName, "Customer WhatsApp number is missing.");
    return;
  }
  const message = buildInvoiceWhatsAppMessage(order);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  downloadInvoicePdfForWhatsApp(order);
  window.open(url, "_blank", "noopener");
  showExperienceMessage(
    "WhatsApp invoice",
    order.invoiceNo || order.customerName,
    "WhatsApp message opened. Attach the downloaded invoice PDF before sending."
  );
}

function buildInvoiceWhatsAppMessage(order) {
  const details = order.deliveryDetails || {};
  const invoiceValue = Number(details.invoiceValue || order.invoiceValue || 0);
  return [
    `Dear ${order.customerName},`,
    "",
    "Your invoice has been generated and your order is being prepared for delivery.",
    `Invoice No: ${order.invoiceNo || details.invoiceNo || "Pending"}`,
    invoiceValue ? `Invoice Amount: ${formatCurrency(invoiceValue)}` : "",
    "",
    "Delivery details:",
    `Driver Name: ${details.driverName || "Will be updated"}`,
    `Driver Contact: ${details.driverPhone || "Will be updated"}`,
    details.vehicleNumber ? `Vehicle No: ${details.vehicleNumber}` : "",
    "",
    "Please find the invoice PDF attached for your reference.",
    "Our delivery team will contact you before arrival.",
    "",
    "Thank you."
  ].filter((line) => line !== "").join("\n");
}

function openDeliveryCompletedWhatsApp(order) {
  if (!order) return;
  const phone = normalizeWhatsAppPhone(order.customerPhone);
  if (!phone) {
    showExperienceMessage("WhatsApp not ready", order.customerName, "Customer WhatsApp number is missing.");
    return;
  }
  const message = buildDeliveryCompletedWhatsAppMessage(order);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
  showExperienceMessage(
    "Delivery message",
    order.customerName,
    "WhatsApp completion message opened for the customer."
  );
}

function buildDeliveryCompletedWhatsAppMessage(order) {
  const details = order.deliveryDetails || {};
  const collection = details.collection || {};
  const collectionSummary = formatCollectionSummary(collection);
  const invoiceValue = Number(details.invoiceValue || order.invoiceValue || 0);
  return [
    `Dear ${order.customerName},`,
    "",
    "Your order has been delivered successfully.",
    order.salesOrderNo ? `Sales Order No: ${order.salesOrderNo}` : "",
    order.invoiceNo || details.invoiceNo ? `Invoice No: ${order.invoiceNo || details.invoiceNo}` : "",
    invoiceValue ? `Invoice Amount: ${formatCurrency(invoiceValue)}` : "",
    collectionSummary ? `Payment Details: ${collectionSummary}` : "",
    "",
    "Thank you for purchasing from us.",
    "If any inconvenience was caused, kindly inform us at +91 9567171757."
  ].filter((line) => line !== "").join("\n");
}

function openOutsourceReceivedWhatsApp(order, request, line) {
  const recipient = getTicketCreatorForOutsource(order);
  if (!recipient) return;
  const phone = normalizeWhatsAppPhone(recipient.phone);
  if (!phone) {
    showExperienceMessage(
      "WhatsApp not ready",
      recipient.name,
      "Add this staff mobile number in Users to send outsourcing received messages."
    );
    return;
  }
  const supplier = suppliers.find((item) => item.id === request.supplierId);
  const message = buildOutsourceReceivedWhatsAppMessage(order, request, line, supplier, recipient);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
  showExperienceMessage(
    "Outsourcing received",
    order.customerName,
    `WhatsApp message opened for ${recipient.name}.`
  );
}

function getTicketCreatorForOutsource(order) {
  return staff.find((person) => person.id === getResponsibleSalesmanId(order)) ||
    staff.find((person) => person.id === order.createdBy) ||
    staff.find((person) => person.id === order.assignedTo);
}

function buildOutsourceReceivedWhatsAppMessage(order, request, line, supplier, recipient) {
  return [
    `Dear ${recipient.name},`,
    "",
    "The outsourced items ordered against the below customer sales order have been received.",
    `Customer: ${order.customerName || line.customerName || "Customer not specified"}`,
    `Sales Order No: ${order.salesOrderNo || line.salesOrderNo || "SOD pending"}`,
    `Supplier: ${supplier?.name || "Supplier not specified"}`,
    request.poNo ? `PO No: ${request.poNo}` : "",
    line.category || line.brand || line.quantity ? `Item: ${[line.category, line.brand, line.quantity].filter(Boolean).join(" - ")}` : "",
    "",
    "Please continue the next process in EasyOps."
  ].filter((item) => item !== "").join("\n");
}

function normalizeWhatsAppPhone(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) digits = `91${digits.slice(1)}`;
  return digits;
}

function getNextOutsourceStatus(status) {
  const next = {
    waitingItem: { id: "dispatched", button: "Dispatched" },
    dispatched: { id: "received", button: "Received" },
    delayed: { id: "waitingItem", button: "Back to waiting" }
  };
  return next[status] || null;
}

function moveOutsourceStatus(id, status) {
  const request = outsourcing.find((item) => item.id === id);
  if (!request) return;

  request.status = status;
  request.history = [...(request.history || []), `${outsourceStatusLabel(status)} by ${currentUser.name}`];

  if (status === "received") {
    const notifiedOrders = new Set();
    (request.items || []).forEach((line) => {
      line.status = "Received";
      const order = orders.find((item) => item.id === line.orderId);
      if (order) {
        const previous = { ...order };
        if (["purchaseOrder", "salesOrder"].includes(order.stage) && canMoveLinkedOrderToPacking(order)) {
          order.stage = "packing";
          order.assignedTo = getAssigneeForDesignation(["Storekeeper"], "shibu");
          order.history = [...(order.history || []), `All linked POs received; automatically sent to Packing from ${request.id}`];
        } else {
          order.history = [...(order.history || []), hasPendingLinkedOutsourcing(order)
            ? `PO received from ${request.id}; waiting for remaining linked PO`
            : `Additional PO received from ${request.id}`];
        }
        createWorkflowNotification(order, previous);
        if (!notifiedOrders.has(order.id)) {
          notifiedOrders.add(order.id);
          openOutsourceReceivedWhatsApp(order, request, line);
        }
      }
    });
    persistOrders();
  }

  persistOutsourcing();
  render();
  showExperienceMessage("Supplier update", request.poNo || request.id, `Status changed to ${outsourceStatusLabel(status)}.`);
}

function createOutsourceLineFromForm(order) {
  return {
    id: createOutsourceLineId(),
    orderId: elements.outsourceFields.order.value,
    salesOrderNo: order?.salesOrderNo || "",
    customerName: order?.customerName || "",
    category: elements.outsourceFields.category.value,
    brand: elements.outsourceFields.brand.value.trim(),
    quantity: elements.outsourceFields.quantity.value.trim(),
    price: elements.outsourceFields.price.value,
    itemDetails: elements.outsourceFields.itemDetails.value.trim(),
    status: "Pending",
    remarks: elements.outsourceFields.notes.value.trim()
  };
}

function normalizeOutsourceBatch(item) {
  if (Array.isArray(item.items)) {
    return { ...item, status: normalizeOutsourceStatus(item.status), invoices: item.invoices || [] };
  }

  return {
    id: item.id,
    supplierId: item.supplierId,
    expectedDate: item.expectedDate || "",
    poNo: item.poNo || "",
    notes: item.notes || "",
    status: normalizeOutsourceStatus(item.status),
    createdBy: item.createdBy || "",
    createdAt: item.createdAt || "",
    history: item.history || [],
    invoices: item.invoices || [],
    items: [
      {
        id: createOutsourceLineId(),
        orderId: item.orderId || "",
        salesOrderNo: item.salesOrderNo || "",
        customerName: item.customerName || "",
        category: item.category || "",
        brand: "",
        quantity: "",
        price: item.price || "",
        itemDetails: item.itemDetails || "",
        status: item.status === "received" ? "Received" : "Pending",
        remarks: item.notes || ""
      }
    ]
  };
}

function normalizeOutsourceStatus(status) {
  if (["requestRaised", "supplierConfirmed", "poPending", "poIssued"].includes(status)) return "waitingItem";
  return status || "waitingItem";
}

function outsourceStatusLabel(id) {
  return outsourceStatuses.find((status) => status.id === id)?.label || "Status updated";
}

function createSupplierId() {
  const largest = suppliers
    .map((supplier) => Number(supplier.id.replace("SUP-", "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `SUP-${largest + 1}`;
}

function createOutsourceId() {
  const largest = outsourcing
    .map((request) => Number(request.id.replace("OUT-", "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `OUT-${largest + 1}`;
}

function createOutsourceLineId() {
  return `LINE-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function setSupplierMessage(message, isError = false) {
  elements.supplierMessage.textContent = message;
  elements.supplierMessage.classList.toggle("is-error", isError);
}

function setOutsourceMessage(message, isError = false) {
  elements.outsourceMessage.textContent = message;
  elements.outsourceMessage.classList.toggle("is-error", isError);
}

function renderPerformance() {
  const rows = getPerformanceRows();
  const visibleRows = elements.performanceScope.value === "mine"
    ? rows.filter((row) => row.staff.id === currentUser.id)
    : rows;

  const totalCompleted = visibleRows.reduce((sum, row) => sum + row.completedTickets, 0);
  const totalReports = visibleRows.reduce((sum, row) => sum + row.reportSubmissions, 0);
  const totalActivity = visibleRows.reduce((sum, row) => sum + row.softwareActivity, 0);
  const topScore = visibleRows.reduce((max, row) => Math.max(max, row.score), 0);

  elements.statCompletedTickets.textContent = totalCompleted;
  elements.statReportSubmissions.textContent = totalReports;
  elements.statSoftwareActivity.textContent = totalActivity;
  elements.statTopScore.textContent = topScore;

  elements.performanceList.innerHTML = visibleRows.length
    ? visibleRows.map((row, index) => `
        <article class="performance-row">
          <div class="rank-badge">${index + 1}</div>
          <div class="performance-main">
            <header>
              <div>
                <strong>${escapeHtml(row.staff.name)}</strong>
                <span>${escapeHtml(row.staff.role)}</span>
              </div>
              <strong>${row.score}</strong>
            </header>
            <div class="performance-bar"><span style="width: ${Math.min(100, row.score)}%"></span></div>
            <div class="metric-grid">
              <span>Completed ${row.completedTickets}</span>
              <span>Reports ${row.reportSubmissions}</span>
              <span>Activity ${row.softwareActivity}</span>
            </div>
          </div>
        </article>
      `).join("")
    : `<div class="empty-column">No performance data yet</div>`;

  elements.performanceDetailList.innerHTML = visibleRows.length
    ? visibleRows.map((row) => `
        <article class="report-card">
          <header>
            <div>
              <h3>${escapeHtml(row.staff.name)}</h3>
              <p>${escapeHtml(row.staff.role)} - ${escapeHtml(stageLabel(row.staff.stage || row.staff.department || "all"))}</p>
            </div>
            <span class="pill">${row.score} score</span>
          </header>
          <div class="report-values">
            <span><strong>Completed tickets:</strong> ${row.completedTickets}</span>
            <span><strong>Workflow completed:</strong> ${row.workflowCompleted}</span>
            <span><strong>Daily jobs completed:</strong> ${row.dailyCompleted}</span>
            <span><strong>Daily subtasks completed:</strong> ${row.dailySubtasksCompleted}</span>
            <span><strong>Field visits completed:</strong> ${row.fieldCompleted}</span>
            <span><strong>Complaints closed:</strong> ${row.complaintCompleted}</span>
            <span><strong>Complaint subtasks completed:</strong> ${row.complaintSubtasksCompleted}</span>
            <span><strong>Verified credit collected:</strong> ${formatCurrency(row.creditCollected)}</span>
            <span><strong>Overdue daily jobs:</strong> ${row.overdueDailyJobs}</span>
            <span><strong>Active assignments:</strong> ${row.activeAssignments}</span>
            <span><strong>Reports uploaded:</strong> ${row.reportSubmissions}</span>
            <span><strong>Outsourcing actions:</strong> ${row.outsourceActions}</span>
            <span><strong>Field activity:</strong> ${row.fieldActions}</span>
            <span><strong>Complaint activity:</strong> ${row.complaintActivity}</span>
            <span><strong>Order activity:</strong> ${row.orderActivity}</span>
            <span><strong>Last activity:</strong> ${row.lastActivity || "No activity yet"}</span>
          </div>
        </article>
      `).join("")
    : `<div class="empty-column">No detailed performance data yet</div>`;
}

function renderStaffWorkReview() {
  if (!elements.staffReviewFilter || !hasAdminAccess()) return;
  if (!elements.staffReviewFilter.value && staff.length) {
    elements.staffReviewFilter.value = staff.find((person) => person.active !== false)?.id || staff[0].id;
  }
  const person = staff.find((item) => item.id === elements.staffReviewFilter.value);
  if (!person) return;
  const review = buildStaffWorkReview(person);
  const filteredPending = review.pending.filter(staffReviewDateMatches);
  const filteredCompleted = review.completed.filter(staffReviewDateMatches);
  const scoreRow = getPerformanceRows().find((row) => row.staff.id === person.id);
  elements.staffReviewPendingCount.textContent = filteredPending.length;
  elements.staffReviewCompletedCount.textContent = filteredCompleted.length;
  elements.staffReviewAttentionCount.textContent = filteredPending.filter((item) => item.attention).length;
  elements.staffReviewScore.textContent = scoreRow?.score || 0;
  elements.staffReviewPendingList.innerHTML = filteredPending.length
    ? filteredPending.map(renderStaffReviewItem).join("")
    : '<div class="empty-column">No pending work for this staff</div>';
  elements.staffReviewCompletedList.innerHTML = filteredCompleted.length
    ? filteredCompleted.map(renderStaffReviewItem).join("")
    : '<div class="empty-column">No completed work found for this staff</div>';
}

function updateStaffReviewDateFilterVisibility() {
  if (!elements.staffReviewPeriod) return;
  const period = elements.staffReviewPeriod.value;
  elements.staffReviewDateField.classList.toggle("is-hidden", period !== "today");
  elements.staffReviewMonthField.classList.toggle("is-hidden", period !== "monthly");
  elements.staffReviewFromField.classList.toggle("is-hidden", period !== "range");
  elements.staffReviewToField.classList.toggle("is-hidden", period !== "range");
}

function staffReviewDateMatches(item) {
  const period = elements.staffReviewPeriod?.value || "all";
  if (period === "all") return true;
  if (!item.date || !/^\d{4}-\d{2}-\d{2}/.test(String(item.date))) return false;
  const itemDate = localDateKey(item.date);
  if (!itemDate) return false;
  if (period === "today") return itemDate === (elements.staffReviewDate.value || getToday());
  if (period === "monthly") return itemDate.slice(0, 7) === (elements.staffReviewMonth.value || getToday().slice(0, 7));
  if (period === "range") {
    const from = elements.staffReviewFrom.value || "0000-01-01";
    const to = elements.staffReviewTo.value || "9999-12-31";
    return itemDate >= from && itemDate <= to;
  }
  return true;
}

function buildStaffWorkReview(person) {
  const pending = [];
  const completed = [];
  orders.forEach((order) => {
    if (!isOrderConnectedToStaff(order, person)) return;
    const item = {
      type: "Workflow",
      title: order.customerName || order.id,
      reference: [order.id, order.quotationNo, order.salesOrderNo, order.invoiceNo].filter(Boolean).join(" / "),
      status: stageLabel(order.stage),
      date: order.dueDate || order.completedAt?.slice(0, 10) || "",
      detail: [order.materialCategory, order.itemDetails, order.deliveryDetails?.collectionMode].filter(Boolean).join(" - "),
      attention: order.dueDate && order.dueDate < getToday() && !["completed", "cancelled"].includes(order.stage)
    };
    if (order.stage === "completed") completed.push(item);
    else if (order.stage !== "cancelled") pending.push(item);
  });

  dailyJobs.forEach((job) => {
    if (!isDailyJobConnectedToStaff(job, person)) return;
    const subtasks = Array.isArray(job.subtasks) ? job.subtasks : [];
    const done = subtasks.filter((task) => task.completed).length;
    const item = {
      type: "Daily Job",
      title: job.title,
      reference: job.id,
      status: job.status === "completed" ? "Completed" : "Pending",
      date: job.dueDate,
      detail: `${dailyJobDepartmentLabel(job.department)}${subtasks.length ? ` - ${done}/${subtasks.length} subtasks` : ""}${job.recurrence?.active ? ` - ${job.recurrence.type} repeat` : ""}`,
      attention: job.status !== "completed" && job.dueDate && job.dueDate < getToday()
    };
    if (job.status === "completed") completed.push(item);
    else pending.push(item);
  });

  complaints.forEach((complaint) => {
    if (!isComplaintConnectedToStaff(complaint, person)) return;
    const subtasks = Array.isArray(complaint.subtasks) ? complaint.subtasks : [];
    const done = subtasks.filter((task) => task.status === "completed" || Number(task.progress) >= 100).length;
    const item = {
      type: "Complaint",
      title: complaint.customerName,
      reference: [complaint.id, complaint.reference].filter(Boolean).join(" / "),
      status: getComplaintStatus(complaint).label,
      date: complaint.targetDate || complaint.raisedDate,
      detail: `${complaint.type || "Complaint"} - ${done}/${subtasks.length || 0} subtasks - ${complaint.details || "No details"}`,
      attention: complaint.status !== "closed" && (complaint.priority === "Urgent" || isComplaintOverdue(complaint))
    };
    if (complaint.status === "closed") completed.push(item);
    else pending.push(item);
  });

  fieldVisits.forEach((visit) => {
    if (!isFieldVisitConnectedToStaff(visit, person)) return;
    const item = {
      type: "Field Sales",
      title: visit.contactName,
      reference: visit.id,
      status: visit.status === "completed" ? "Completed" : visit.status === "followUp" ? "Follow-up" : "Open",
      date: visit.nextVisitDate || visit.visitDate,
      detail: [visit.type === "site" ? "Site visit" : "Professional visit", visit.location, visit.constructionStage, visit.linkedOrderId].filter(Boolean).join(" - "),
      attention: visit.status !== "completed" && visit.nextVisitDate && visit.nextVisitDate < getToday()
    };
    if (visit.status === "completed") completed.push(item);
    else pending.push(item);
  });

  getCreditCollectionReviewItems(person).forEach((item) => {
    if (item.completed) completed.push(item);
    else pending.push(item);
  });

  outsourcing.forEach((batch) => {
    if (!isOutsourceConnectedToStaff(batch, person)) return;
    const supplier = suppliers.find((item) => item.id === batch.supplierId);
    const item = {
      type: "Outsourcing",
      title: supplier?.name || "Supplier PO",
      reference: [batch.id, batch.poNo].filter(Boolean).join(" / "),
      status: batch.status === "received" ? "Received" : batch.status,
      date: batch.expectedDate || batch.poDate || "",
      detail: `${(batch.items || []).length} linked Sales Order item(s)`,
      attention: batch.status !== "received" && batch.expectedDate && batch.expectedDate < getToday()
    };
    if (batch.status === "received") completed.push(item);
    else pending.push(item);
  });

  reports.forEach((report) => {
    if (report.submittedBy !== person.id) return;
    completed.push({
      type: "Report",
      title: getReportDepartment(report.department).label,
      reference: report.id,
      status: "Submitted",
      date: report.reportDate,
      detail: report.notes || "Report uploaded",
      attention: false
    });
  });

  return {
    pending: pending.sort(sortStaffReviewItems),
    completed: completed.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
  };
}

function renderStaffReviewItem(item) {
  return `
    <article class="staff-review-item ${item.attention ? "needs-attention" : ""}">
      <div>
        <span>${escapeHtml(item.type)}</span>
        <h3>${escapeHtml(item.title || "Untitled work")}</h3>
        <p>${escapeHtml(item.detail || "No extra detail")}</p>
      </div>
      <div class="staff-review-meta">
        <strong>${escapeHtml(item.status || "Pending")}</strong>
        <span>${escapeHtml(item.reference || "No reference")}</span>
        <small>${escapeHtml(item.date ? formatDate(item.date) : "No date")}</small>
      </div>
    </article>`;
}

function sortStaffReviewItems(a, b) {
  if (a.attention !== b.attention) return a.attention ? -1 : 1;
  return String(a.date || "9999-12-31").localeCompare(String(b.date || "9999-12-31"));
}

function isOrderConnectedToStaff(order, person) {
  return order.createdBy === person.id ||
    order.assignedTo === person.id ||
    getResponsibleSalesmanId(order) === person.id ||
    order.completedBy === person.id ||
    (order.history || []).some((entry) => mentionsStaff(entry, person));
}

function isDailyJobConnectedToStaff(job, person) {
  return job.assignedTo === person.id ||
    job.createdBy === person.id ||
    job.completedBy === person.id ||
    (job.subtasks || []).some((task) => task.completedBy === person.id) ||
    (job.history || []).some((entry) => mentionsStaff(entry, person));
}

function isComplaintConnectedToStaff(complaint, person) {
  return complaint.ownerId === person.id ||
    complaint.createdBy === person.id ||
    complaint.updatedBy === person.id ||
    (complaint.subtasks || []).some((task) =>
      task.ownerId === person.id ||
      task.createdBy === person.id ||
      task.updatedBy === person.id
    ) ||
    (complaint.history || []).some((entry) => mentionsStaff(entry, person));
}

function isFieldVisitConnectedToStaff(visit, person) {
  return visit.assignedTo === person.id ||
    visit.createdBy === person.id ||
    visit.completedBy === person.id ||
    (visit.history || []).some((entry) => mentionsStaff(entry, person));
}

function isOutsourceConnectedToStaff(batch, person) {
  return batch.createdBy === person.id ||
    (batch.history || []).some((entry) => mentionsStaff(entry, person)) ||
    (batch.items || []).some((item) => mentionsStaff(item.remarks, person));
}

function getCreditCollectionReviewItems(person) {
  return getCreditCollectionRows()
    .filter((credit) => credit.salesmanId === person.id)
    .map((credit) => ({
      type: "Credit Collection",
      title: credit.customerName,
      reference: [credit.salesOrderNo, credit.invoiceNo].filter(Boolean).join(" / "),
      status: credit.outstanding <= 0 && credit.pendingVerification <= 0 ? "Collected" : credit.pendingVerification > 0 ? "Under verification" : "Pending collection",
      date: credit.creditDate,
      detail: `Credit ${formatCurrency(credit.creditAmount)} - outstanding ${formatCurrency(credit.outstanding)}${credit.pendingVerification > 0 ? ` - under verification ${formatCurrency(credit.pendingVerification)}` : ""}`,
      attention: credit.outstanding > 0 && credit.ageDays > 10,
      completed: credit.outstanding <= 0 && credit.pendingVerification <= 0
    }));
}

function getPerformanceRows() {
  return staff
    .map((person) => {
      const workflowCompleted = countCompletedTickets(person);
      const dailyCompleted = countCompletedDailyJobs(person);
      const dailySubtasksCompleted = countCompletedDailySubtasks(person);
      const fieldCompleted = countCompletedFieldVisits(person);
      const complaintCompleted = countCompletedComplaints(person);
      const complaintSubtasksCompleted = countCompletedComplaintSubtasks(person);
      const creditCollected = getVerifiedCreditCollectionAmount(person);
      const overdueDailyJobs = countOverdueDailyJobs(person);
      const completedTickets = workflowCompleted + dailyCompleted + fieldCompleted + complaintCompleted;
      const activeAssignments = orders.filter((order) =>
        order.assignedTo === person.id && !["completed", "cancelled"].includes(order.stage)
      ).length;
      const reportSubmissions = reports.filter((report) => report.submittedBy === person.id).length;
      const orderActivity = countOrderActivity(person);
      const outsourceActions = countOutsourceActions(person);
      const fieldActions = countFieldActions(person);
      const dailyJobActivity = countDailyJobActivity(person);
      const complaintActivity = countComplaintActivity(person);
      const softwareActivity = orderActivity + outsourceActions + reportSubmissions + fieldActions + dailyJobActivity + complaintActivity;
      const score =
        workflowCompleted * 25 +
        dailyCompleted * 12 +
        dailySubtasksCompleted * 3 +
        fieldCompleted * 10 +
        complaintCompleted * 14 +
        complaintSubtasksCompleted * 4 +
        Math.floor(creditCollected / 1000) +
        reportSubmissions * 10 +
        outsourceActions * 8 +
        fieldActions * 6 +
        complaintActivity * 5 +
        orderActivity * 5 +
        dailyJobActivity * 2 +
        activeAssignments * 3 -
        overdueDailyJobs * 6;

      return {
        staff: person,
        completedTickets,
        workflowCompleted,
        dailyCompleted,
        dailySubtasksCompleted,
        fieldCompleted,
        complaintCompleted,
        complaintSubtasksCompleted,
        creditCollected,
        overdueDailyJobs,
        activeAssignments,
        reportSubmissions,
        dailyJobActivity,
        orderActivity,
        outsourceActions,
        fieldActions,
        complaintActivity,
        softwareActivity,
        score: Math.max(0, score),
        lastActivity: getLastActivityLabel(person)
      };
    })
    .filter((row) => hasAdminAccess() || row.staff.id === currentUser.id)
    .sort((a, b) => b.score - a.score || a.staff.name.localeCompare(b.staff.name));
}

function countCompletedTickets(person) {
  return orders.filter((order) => {
    if (order.stage !== "completed") return false;
    if (order.assignedTo === person.id) return true;
    return (order.history || []).some((entry) => mentionsStaff(entry, person) && /complete|completed|delivery/i.test(entry));
  }).length;
}

function countCompletedDailyJobs(person) {
  return dailyJobs.filter((job) =>
    job.status === "completed" &&
    (job.assignedTo === person.id || job.completedBy === person.id || job.createdBy === person.id)
  ).length;
}

function countCompletedDailySubtasks(person) {
  return dailyJobs.reduce((count, job) => {
    const ownsJob = job.assignedTo === person.id || job.createdBy === person.id;
    const completed = (job.subtasks || []).filter((task) => task.completed && (ownsJob || task.completedBy === person.id)).length;
    return count + completed;
  }, 0);
}

function countCompletedFieldVisits(person) {
  return fieldVisits.filter((visit) =>
    visit.status === "completed" &&
    (visit.assignedTo === person.id || visit.createdBy === person.id || visit.completedBy === person.id)
  ).length;
}

function countCompletedComplaints(person) {
  return complaints.filter((complaint) =>
    complaint.status === "closed" &&
    isComplaintConnectedToStaff(complaint, person)
  ).length;
}

function countCompletedComplaintSubtasks(person) {
  return complaints.reduce((count, complaint) => {
    const ownsComplaint = complaint.ownerId === person.id || complaint.createdBy === person.id;
    const completed = (complaint.subtasks || []).filter((task) =>
      (task.status === "completed" || Number(task.progress) >= 100) &&
      (ownsComplaint || task.ownerId === person.id || task.createdBy === person.id || task.updatedBy === person.id)
    ).length;
    return count + completed;
  }, 0);
}

function countOverdueDailyJobs(person) {
  const today = getToday();
  return dailyJobs.filter((job) =>
    job.status !== "completed" &&
    job.dueDate &&
    job.dueDate < today &&
    (job.assignedTo === person.id || job.createdBy === person.id)
  ).length;
}

function countDailyJobActivity(person) {
  return dailyJobs.reduce((count, job) => {
    const ownership = job.assignedTo === person.id || job.createdBy === person.id ? 1 : 0;
    const historyMatches = (job.history || []).filter((entry) => mentionsStaff(entry, person)).length;
    const subtaskMatches = (job.subtasks || []).filter((task) => task.completedBy === person.id).length;
    return count + ownership + historyMatches + subtaskMatches;
  }, 0);
}

function getVerifiedCreditCollectionAmount(person) {
  return creditReceipts
    .filter((receipt) => hasValidAccountsReference(receipt) && receipt.receivedBy === person.id)
    .reduce((sum, receipt) => sum + (Number(receipt.amount) || 0), 0);
}

function countOrderActivity(person) {
  return orders.reduce((count, order) => {
    const historyMatches = (order.history || []).filter((entry) => mentionsStaff(entry, person)).length;
    const assignmentMatch = order.assignedTo === person.id ? 1 : 0;
    return count + historyMatches + assignmentMatch;
  }, 0);
}

function countOutsourceActions(person) {
  return outsourcing.reduce((count, batch) => {
    const created = batch.createdBy === person.id ? 1 : 0;
    const historyMatches = (batch.history || []).filter((entry) => mentionsStaff(entry, person)).length;
    const itemMatches = (batch.items || []).filter((item) => item.remarks && mentionsStaff(item.remarks, person)).length;
    return count + created + historyMatches + itemMatches;
  }, 0);
}

function countFieldActions(person) {
  return fieldVisits.reduce((count, visit) => {
    const ownership = visit.assignedTo === person.id || visit.createdBy === person.id ? 1 : 0;
    const historyMatches = (visit.history || []).filter((entry) => mentionsStaff(entry, person)).length;
    return count + ownership + historyMatches;
  }, 0);
}

function countComplaintActivity(person) {
  return complaints.reduce((count, complaint) => {
    const ownership = complaint.ownerId === person.id || complaint.createdBy === person.id || complaint.updatedBy === person.id ? 1 : 0;
    const subtaskMatches = (complaint.subtasks || []).filter((task) =>
      task.ownerId === person.id || task.createdBy === person.id || task.updatedBy === person.id
    ).length;
    const historyMatches = (complaint.history || []).filter((entry) => mentionsStaff(entry, person)).length;
    return count + ownership + subtaskMatches + historyMatches;
  }, 0);
}

function getLastActivityLabel(person) {
  const events = [];
  orders.forEach((order) => {
    if (order.assignedTo === person.id) events.push(`Assigned: ${order.customerName}`);
    (order.history || []).forEach((entry) => {
      if (mentionsStaff(entry, person)) events.push(entry);
    });
  });
  reports.forEach((report) => {
    if (report.submittedBy === person.id) events.push(`Report submitted: ${getReportDepartment(report.department).label}`);
  });
  outsourcing.forEach((batch) => {
    if (batch.createdBy === person.id) events.push(`Supplier PO link created: ${batch.poNo || batch.id}`);
    (batch.history || []).forEach((entry) => {
      if (mentionsStaff(entry, person)) events.push(entry);
    });
  });
  fieldVisits.forEach((visit) => {
    if (visit.assignedTo === person.id || visit.createdBy === person.id) {
      events.push(`Field visit: ${visit.contactName}`);
    }
    (visit.history || []).forEach((entry) => {
      if (mentionsStaff(entry, person)) events.push(entry);
    });
  });
  dailyJobs.forEach((job) => {
    if (job.assignedTo === person.id || job.createdBy === person.id) {
      events.push(`Daily job: ${job.title}`);
    }
    (job.history || []).forEach((entry) => {
      if (mentionsStaff(entry, person)) events.push(entry);
    });
  });
  complaints.forEach((complaint) => {
    if (isComplaintConnectedToStaff(complaint, person)) {
      events.push(`Complaint: ${complaint.customerName} - ${getComplaintStatus(complaint).label}`);
    }
  });
  return events.at(-1) || "";
}

function mentionsStaff(value, person) {
  const text = String(value || "").toLowerCase();
  return text.includes(String(person.name || "").toLowerCase()) || text.includes(String(person.id || "").toLowerCase());
}

function renderBoard(filteredOrders) {
  const visibleStages = activeStage === "all"
    ? [boardStages[0]]
    : boardStages.filter((stage) => stage.id === activeStage);
  elements.board.classList.toggle("single-stage-board", visibleStages.length === 1);
  elements.board.innerHTML = visibleStages
    .map((stage) => {
      const stageOrders = filteredOrders.filter((order) => order.stage === stage.id);
      const cards = stageOrders.length
        ? stageOrders.map(renderOrderRow).join("")
        : `<div class="empty-column">No work in this step</div>`;

      return `
        <section class="column">
          <header class="column-header">
            <span>${stage.short}</span>
            <span>${stageOrders.length}</span>
          </header>
          <div class="order-stack">${cards}</div>
        </section>
      `;
    })
    .join("");

  elements.board.querySelectorAll(".order-card").forEach((card) => {
    card.addEventListener("click", () => openOrderDialog(card.dataset.orderId));
  });
  updateBoardTopScrollWidth();
}

function updateBoardTopScrollWidth() {
  if (!elements.board || !elements.boardTopScrollInner) return;
  requestAnimationFrame(() => {
    elements.boardTopScrollInner.style.width = `${elements.board.scrollWidth}px`;
    elements.boardTopScroll.scrollLeft = elements.board.scrollLeft;
  });
}

function syncBoardFromTopScroll() {
  if (!elements.board || elements.board.scrollLeft === elements.boardTopScroll.scrollLeft) return;
  elements.board.scrollLeft = elements.boardTopScroll.scrollLeft;
}

function syncTopScrollFromBoard() {
  if (!elements.boardTopScroll || elements.boardTopScroll.scrollLeft === elements.board.scrollLeft) return;
  elements.boardTopScroll.scrollLeft = elements.board.scrollLeft;
}

function renderOrderRow(order) {
  const assigned = staff.find((person) => person.id === order.assignedTo);
  const dueText = order.dueDate ? formatDate(order.dueDate) : "No due date";
  const docLine = [order.quotationNo, order.salesOrderNo, order.purchaseOrderNo, order.invoiceNo]
    .filter(Boolean)
    .join(" / ");
  const valueLine = [
    order.salesOrderValue ? `SOD ${formatCurrency(order.salesOrderValue)}` : "",
    order.deliveryDetails?.invoiceValue || order.invoiceValue ? `Invoice ${formatCurrency(order.deliveryDetails?.invoiceValue || order.invoiceValue)}` : ""
  ].filter(Boolean).join(" / ");
  const deliveryLine = order.deliveryDetails
    ? [order.deliveryDetails.driverName, order.deliveryDetails.vehicleNumber, order.deliveryDetails.collectionMode].filter(Boolean).join(" / ")
    : "";
  const primaryNo = order.salesOrderNo || order.quotationNo || order.invoiceNo || order.id;

  return `
    <button class="order-card ticket-row priority-${order.priority}" type="button" data-order-id="${order.id}">
      <div class="ticket-row-main">
        <h3 class="order-title">${escapeHtml(order.customerName)}</h3>
        <div class="sales-order-number">${escapeHtml(primaryNo)}</div>
      </div>
      <div class="ticket-row-cell">
        <span>Material</span>
        <strong>${escapeHtml(order.materialCategory)}</strong>
        <small>${escapeHtml(order.itemDetails || "No item details added")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Documents</span>
        <strong>${escapeHtml(docLine || "Pending")}</strong>
        <small>${escapeHtml(valueLine || "Value pending")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Assigned</span>
        <strong>${escapeHtml(assigned ? assigned.name : "Unassigned")}</strong>
        <small>${escapeHtml(assigned ? assigned.role : "No staff selected")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Status</span>
        <strong>${escapeHtml(stageLabel(order.stage))}</strong>
        <small>Due ${escapeHtml(dueText)}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Notes</span>
        <strong>${escapeHtml(order.priority)}${order.needsPurchase ? " / Outsource" : ""}</strong>
        <small>${escapeHtml(deliveryLine || order.customerPhone || "No extra details")}</small>
      </div>
    </button>
  `;
}

function getFilteredOrders() {
  const searchTerm = elements.search.value.trim().toLowerCase();
  const selectedStaff = elements.staffFilter.value;
  const selectedPriority = elements.priorityFilter.value;

  return orders.filter((order) => {
    const matchesStage = activeStage === "all" || order.stage === activeStage;
    const matchesOwnership = hasAdminAccess() || isOrderVisibleForCurrentUser(order);
    const matchesStaff =
      selectedStaff === "all" || (selectedStaff === "mine" && currentUser && isOrderVisibleForCurrentUser(order));
    const matchesPriority = selectedPriority === "all" || order.priority === selectedPriority;
    const searchable = [
      order.id,
      order.customerName,
      order.customerPhone,
      order.materialCategory,
      order.itemDetails,
      order.quotationNo,
      order.salesOrderNo,
      order.purchaseOrderNo,
      order.invoiceNo,
      order.cancelReason
    ].join(" ").toLowerCase();

    return matchesStage && matchesOwnership && matchesStaff && matchesPriority && searchable.includes(searchTerm);
  });
}

function isOrderVisibleForCurrentUser(order) {
  if (!currentUser) return false;
  return order.createdBy === currentUser.id ||
    order.assignedTo === currentUser.id ||
    getResponsibleSalesmanId(order) === currentUser.id ||
    order.cancelledBy === currentUser.id ||
    order.completedBy === currentUser.id;
}

function resetFieldVisitForm(closeForm = true) {
  elements.fieldVisitForm.reset();
  elements.fieldFields.id.value = "";
  elements.fieldFields.visitDate.value = getToday();
  elements.fieldFields.assignedTo.value = currentUser?.id || "ashin";
  if (!elements.fieldFields.assignedTo.value) elements.fieldFields.assignedTo.value = "ashin";
  elements.fieldVisitMessage.textContent = "";
  document.querySelector("#fieldFormTitle").textContent = "Record field visit";
  document.querySelector("#deleteFieldVisitButton").style.display = "none";
  elements.fieldVisitForm.classList.toggle("is-hidden", closeForm);
  toggleFieldVisitType();
}

function toggleFieldVisitType() {
  const isSite = elements.fieldFields.type.value === "site";
  elements.siteVisitFields.classList.toggle("is-hidden", !isSite);
  elements.professionalVisitFields.classList.toggle("is-hidden", isSite);
}

function saveFieldVisit(event) {
  event.preventDefault();
  const existing = fieldVisits.find((visit) => visit.id === elements.fieldFields.id.value);
  const visit = {
    id: existing?.id || createFieldVisitId(),
    type: elements.fieldFields.type.value,
    visitDate: elements.fieldFields.visitDate.value,
    contactName: elements.fieldFields.contactName.value.trim(),
    contactPhone: elements.fieldFields.contactPhone.value.trim(),
    location: elements.fieldFields.location.value.trim(),
    assignedTo: elements.fieldFields.assignedTo.value,
    homeownerName: elements.fieldFields.homeownerName.value.trim(),
    constructionStage: elements.fieldFields.type.value === "site" ? elements.fieldFields.constructionStage.value : "",
    projectName: elements.fieldFields.projectName.value.trim(),
    materialDate: elements.fieldFields.materialDate.value,
    professionalType: elements.fieldFields.type.value === "professional" ? elements.fieldFields.professionalType.value : "",
    organization: elements.fieldFields.organization.value.trim(),
    nextVisitDate: elements.fieldFields.nextVisitDate.value,
    status: elements.fieldFields.status.value,
    notes: elements.fieldFields.notes.value.trim(),
    linkedOrderId: existing?.linkedOrderId || "",
    createdBy: existing?.createdBy || currentUser.id,
    history: existing?.history ? [...existing.history, `Visit updated by ${currentUser.name}`] : [`Visit recorded by ${currentUser.name}`]
  };

  const index = fieldVisits.findIndex((item) => item.id === visit.id);
  if (index >= 0) fieldVisits[index] = visit;
  else fieldVisits = [visit, ...fieldVisits];
  persistFieldVisits();
  resetFieldVisitForm(true);
  render();
}

function renderFieldVisits() {
  const today = getToday();
  const scopedVisits = getVisibleFieldVisits();
  const dueVisits = scopedVisits.filter((visit) => visit.nextVisitDate && visit.nextVisitDate <= today && visit.status !== "completed");
  elements.statFieldVisitsToday.textContent = scopedVisits.filter((visit) => visit.visitDate === today).length;
  elements.statFieldFollowUps.textContent = dueVisits.length;
  elements.statHomeownerLeads.textContent = scopedVisits.filter((visit) => visit.type === "site").length;
  elements.statFieldSalesTickets.textContent = scopedVisits.filter((visit) => visit.linkedOrderId).length;
  renderFieldPipelineSummary(scopedVisits, today);
  elements.fieldReminderBand.classList.toggle("is-hidden", dueVisits.length === 0);
  elements.fieldReminderTitle.textContent = `${dueVisits.length} follow-up${dueVisits.length === 1 ? "" : "s"} due`;
  elements.fieldReminderText.textContent = dueVisits.length ? "Today and overdue visits need attention." : "";

  const type = elements.fieldTypeFilter.value;
  const schedule = elements.fieldScheduleFilter.value;
  const visible = scopedVisits
    .filter((visit) => fieldVisitMatchesActiveStage(visit, today))
    .filter((visit) => type === "all" || visit.type === type)
    .filter((visit) => {
      if (schedule === "due") return visit.nextVisitDate && visit.nextVisitDate <= today && visit.status !== "completed";
      if (schedule === "upcoming") return visit.nextVisitDate > today && visit.status !== "completed";
      if (schedule === "mine") return visit.assignedTo === currentUser.id;
      return true;
    })
    .sort((a, b) => (a.nextVisitDate || "9999-12-31").localeCompare(b.nextVisitDate || "9999-12-31"));

  elements.fieldVisitList.innerHTML = visible.length
    ? visible.map((visit) => renderFieldVisitCard(visit)).join("")
    : '<div class="empty-column">No field visits match this view</div>';
}

function fieldVisitMatchesActiveStage(visit, today) {
  if (activeFieldStage === "open") return visit.status === "open";
  if (activeFieldStage === "followUp") return visit.status === "followUp";
  if (activeFieldStage === "due") return visit.nextVisitDate && visit.nextVisitDate <= today && visit.status !== "completed";
  if (activeFieldStage === "site") return visit.type === "site";
  if (activeFieldStage === "professional") return visit.type === "professional";
  if (activeFieldStage === "completed") return visit.status === "completed";
  return true;
}

function getVisibleFieldVisits() {
  return fieldVisits.filter((visit) => hasAdminAccess() || visit.assignedTo === currentUser.id || visit.createdBy === currentUser.id);
}

function renderFieldPipelineSummary(visits, today) {
  const pipeline = [
    { label: "Open leads", value: visits.filter((visit) => visit.status === "open").length, tone: "blue" },
    { label: "Follow-up planned", value: visits.filter((visit) => visit.status === "followUp").length, tone: "amber" },
    { label: "Overdue", value: visits.filter((visit) => visit.nextVisitDate && visit.nextVisitDate < today && visit.status !== "completed").length, tone: "red" },
    { label: "Completed visits", value: visits.filter((visit) => visit.status === "completed").length, tone: "green" }
  ];
  elements.fieldPipelineSummary.innerHTML = pipeline.map((item) => `
    <article class="field-pipeline-item ${item.tone}">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
    </article>
  `).join("");
}

function renderFieldVisitCard(visit, reminder = false) {
  const today = getToday();
  const due = visit.nextVisitDate && visit.nextVisitDate <= today && visit.status !== "completed";
  const owner = staff.find((person) => person.id === visit.assignedTo);
  const title = visit.type === "site"
    ? (visit.projectName || visit.homeownerName || visit.contactName)
    : (visit.organization || visit.contactName);
  const visitKind = visit.type === "site" ? `Site - ${visit.constructionStage || "Stage pending"}` : `${visit.professionalType || "Professional"} office`;
  const followUp = visit.nextVisitDate ? `${due ? "Due" : "Next"}: ${formatDate(visit.nextVisitDate)}` : "No next visit planned";
  const statusLabel = visit.status === "followUp" ? "Follow-up planned" : visit.status === "completed" ? "Completed" : "Open lead";
  const materialText = visit.materialDate ? `Material date ${formatDate(visit.materialDate)}` : "Material date pending";
  return `
    <article class="field-visit-card field-ticket-row${due ? " is-due" : ""}" data-field-id="${visit.id}">
      <div class="ticket-row-main">
        <h3>${escapeHtml(title)}</h3>
        <div class="sales-order-number">${escapeHtml(visit.contactName)} - ${escapeHtml(visit.contactPhone)}</div>
      </div>
      <div class="ticket-row-cell">
        <span>Visit type</span>
        <strong>${escapeHtml(visitKind)}</strong>
        <small>${escapeHtml(visit.location || "Location pending")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Follow-up</span>
        <strong>${escapeHtml(followUp)}</strong>
        <small>${escapeHtml(materialText)}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Assigned</span>
        <strong>${escapeHtml(owner?.name || "Unassigned")}</strong>
        <small>${escapeHtml(owner?.role || "Field staff")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Status</span>
        <strong>${escapeHtml(statusLabel)}</strong>
        <small>${escapeHtml(visit.linkedOrderId ? `Quotation ${visit.linkedOrderId}` : "No quotation ticket")}</small>
      </div>
      <div class="ticket-row-cell">
        <span>Notes</span>
        <strong>${escapeHtml(visit.projectName || visit.organization || visit.homeownerName || "Visit details")}</strong>
        <small>${escapeHtml(visit.notes || "No notes added")}</small>
      </div>
      <div class="field-visit-actions">
        ${reminder ? "" : '<button class="ghost-button" type="button" data-field-action="edit">Edit</button>'}
        ${visit.linkedOrderId
          ? `<button class="ghost-button" type="button" data-field-action="openOrder">${escapeHtml(visit.linkedOrderId)}</button>`
          : '<button class="primary-button" type="button" data-field-action="createOrder">Create quotation ticket</button>'}
        ${visit.status !== "completed" ? '<button class="ghost-button" type="button" data-field-action="complete">Complete visit</button>' : '<span class="pill">Completed</span>'}
      </div>
    </article>`;
}

function handleFieldVisitAction(event) {
  const button = event.target.closest("button[data-field-action]");
  if (!button) return;
  const card = button.closest("[data-field-id]");
  const visit = fieldVisits.find((item) => item.id === card?.dataset.fieldId);
  if (!visit) return;

  if (button.dataset.fieldAction === "edit") fillFieldVisitForm(visit);
  if (button.dataset.fieldAction === "createOrder") createSalesTicketFromVisit(visit);
  if (button.dataset.fieldAction === "openOrder") openOrderDialog(visit.linkedOrderId);
  if (button.dataset.fieldAction === "complete") {
    visit.status = "completed";
    visit.completedAt = new Date().toISOString();
    visit.completedBy = currentUser.id;
    visit.history.push(`Visit completed by ${currentUser.name}`);
    persistFieldVisits();
    render();
  }
}

function fillFieldVisitForm(visit) {
  elements.fieldVisitForm.classList.remove("is-hidden");
  Object.entries(elements.fieldFields).forEach(([key, input]) => { input.value = visit[key] || ""; });
  document.querySelector("#fieldFormTitle").textContent = `${visit.id} - Edit visit`;
  document.querySelector("#deleteFieldVisitButton").style.display = hasAdminAccess() ? "inline-block" : "none";
  elements.fieldVisitMessage.textContent = visit.linkedOrderId ? `Linked quotation ticket: ${visit.linkedOrderId}` : "";
  toggleFieldVisitType();
  elements.fieldVisitForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteFieldVisit() {
  if (!hasAdminAccess()) {
    setFieldMessage("Only admin can delete field visit records.", true);
    return;
  }
  const id = elements.fieldFields.id.value;
  if (!id) return;
  fieldVisits = fieldVisits.filter((visit) => visit.id !== id);
  persistFieldVisits();
  resetFieldVisitForm();
  render();
}

function createSalesTicketFromVisit(visit) {
  if (visit.linkedOrderId) return;
  const salesStaff = staff.find((person) => person.role === "Salesman") || currentUser;
  const order = {
    id: createOrderId(),
    customerName: visit.type === "site" ? (visit.homeownerName || visit.contactName) : visit.contactName,
    customerPhone: visit.contactPhone,
    materialCategory: "Mixed materials",
    itemDetails: visit.notes || `Quotation lead generated during ${visit.type === "site" ? "construction site" : "professional office"} visit.`,
    priority: "Medium", stage: "quotation", assignedTo: salesStaff.id,
    salesmanId: salesStaff.id,
    quotationNo: createDocumentNumber("QT"), salesOrderNo: "",
    purchaseOrderNo: "", invoiceNo: "", dueDate: visit.materialDate || visit.nextVisitDate || "",
    needsPurchase: false, cancelReason: "",
    notes: { preSales: `Field lead ${visit.id}. ${visit.location || ""}`.trim(), sales: visit.notes || "Field quotation lead", purchase: "", billingDelivery: "" },
    history: [`Quotation ticket created from field visit ${visit.id} by ${currentUser.name}`]
  };
  orders = [order, ...orders];
  visit.linkedOrderId = order.id;
  visit.history.push(`Linked to quotation ticket ${order.id}`);
  persistOrders();
  persistFieldVisits();
  render();
}

function createFieldVisitId() {
  const largest = fieldVisits.map((visit) => Number(visit.id.replace("VIS-", ""))).filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `VIS-${largest + 1}`;
}

function maybeShowFieldReminders() {
  if (!currentUser) return;
  const reminderKey = `${fieldReminderSessionKey}-${currentUser.id}`;
  if (sessionStorage.getItem(reminderKey) === getToday()) return;
  const due = fieldVisits.filter((visit) => visit.nextVisitDate && visit.nextVisitDate <= getToday() && visit.status !== "completed" && (hasAdminAccess() || visit.assignedTo === currentUser.id));
  if (!due.length) return;
  sessionStorage.setItem(reminderKey, getToday());
  showFieldReminderDialog();
}

function showFieldReminderDialog() {
  const due = fieldVisits.filter((visit) => visit.nextVisitDate && visit.nextVisitDate <= getToday() && visit.status !== "completed" && (hasAdminAccess() || visit.assignedTo === currentUser.id));
  elements.fieldReminderList.innerHTML = due.length
    ? due.map((visit) => renderFieldVisitCard(visit, true)).join("")
    : '<div class="empty-column">No reminders due for you today</div>';
  if (!elements.fieldReminderDialog.open) elements.fieldReminderDialog.showModal();
}

function openOrderDialog(orderId) {
  const order = orders.find((item) => item.id === orderId);
  pendingAction = "";
  pendingDeliveryAction = "";
  pendingDeliveryDetails = null;
  pendingCollection = null;
  elements.form.reset();

  if (order) {
    elements.dialogTitle.textContent = `${order.id} - ${stageLabel(order.stage)}`;
    elements.deleteButton.style.display = hasAdminAccess() && order.stage !== "cancelled" ? "inline-block" : "none";
    fillOrderFields(order);
    toggleAdminControls();
    renderStepActions(order);
  } else {
    const newOrder = createBlankOrder();
    elements.dialogTitle.textContent = "New quotation";
    elements.deleteButton.style.display = "none";
    fillOrderFields(newOrder);
    toggleAdminControls();
    renderStepActions(newOrder);
  }

  toggleCancelReason();
  elements.dialog.showModal();
}

function fillOrderFields(order) {
  elements.fields.id.value = order.id || "";
  elements.fields.customerName.value = order.customerName || "";
  elements.fields.customerPhone.value = order.customerPhone || "";
  elements.fields.materialCategory.value = order.materialCategory || "Multiwood";
  elements.fields.priority.value = order.priority || "Medium";
  elements.fields.itemDetails.value = order.itemDetails || "";
  elements.fields.quotationNo.value = order.quotationNo || "";
  elements.fields.salesOrderNo.value = order.salesOrderNo || "";
  elements.fields.purchaseOrderNo.value = order.purchaseOrderNo || "";
  elements.fields.invoiceNo.value = order.invoiceNo || "";
  elements.fields.assignedTo.value = order.assignedTo || currentUser.id;
  elements.fields.currentStage.value = order.stage || "quotation";
  elements.fields.dueDate.value = order.dueDate || "";
  elements.fields.preSalesNote.value = order.notes?.preSales || "";
  elements.fields.salesNote.value = order.notes?.sales || "";
  elements.fields.purchaseNote.value = order.notes?.purchase || "";
  elements.fields.packingNote.value = order.notes?.packing || "";
  elements.fields.billingDeliveryNote.value = order.notes?.billingDelivery || "";
  elements.fields.cancelReason.value = order.cancelReason || "";
  setDocumentNumberLocks(order);
  updateDocumentFieldVisibility(order);
}

function updateDocumentFieldVisibility(order) {
  const stage = order.stage || "quotation";
  const visibleByStage = {
    quotation: ["quotationNo", "quotationFile"],
    cancelled: ["quotationNo", "quotationFile"],
    salesOrder: ["salesOrderNo"],
    purchaseOrder: ["salesOrderNo"],
    packing: ["salesOrderNo"],
    logisticsCheck: ["salesOrderNo"],
    billing: ["salesOrderNo", "invoiceNo"],
    delivery: ["salesOrderNo", "invoiceNo"],
    completed: ["salesOrderNo", "invoiceNo"]
  };
  const visible = visibleByStage[stage] || ["quotationNo"];
  Object.entries(elements.documentFields).forEach(([key, field]) => {
    field.classList.toggle("is-hidden", !visible.includes(key));
  });
}

function setDocumentNumberLocks(order) {
  const savedOrder = Boolean(order.id);
  ["quotationNo", "salesOrderNo", "purchaseOrderNo", "invoiceNo"].forEach((key) => {
    const input = elements.fields[key];
    const locked = !hasAdminAccess() && (
      (savedOrder && Boolean(order[key])) || !canEnterDocumentNumber(key)
    );
    input.readOnly = locked;
    input.classList.toggle("locked-input", locked);
    input.title = locked ? "This saved document number can only be changed by an administrator." : "";
  });
}

function canEnterDocumentNumber(key) {
  if (hasAdminAccess()) return true;
  const access = getPersonAccessText(currentUser);
  const hasSalesAccess = isSalesStaff(currentUser) || access.includes("sales");
  const hasPurchaseAccess = isPurchaseStaff(currentUser) || access.includes("procurement") || access.includes("purchase");
  const hasBillingAccess = access.includes("billing") || currentUser?.role === "Accountant";
  const permissions = {
    quotationNo: hasSalesAccess,
    salesOrderNo: hasSalesAccess,
    purchaseOrderNo: hasPurchaseAccess,
    invoiceNo: hasBillingAccess
  };
  return Boolean(permissions[key]);
}

function createBlankOrder() {
  return {
    id: "",
    customerName: "",
    customerPhone: "",
    materialCategory: "Multiwood",
    itemDetails: "",
    priority: "Medium",
    stage: "quotation",
    assignedTo: currentUser.id,
    salesmanId: isSalesStaff(currentUser) ? currentUser.id : "",
    quotationNo: createDocumentNumber("QT"),
    salesOrderNo: "",
    purchaseOrderNo: "",
    invoiceNo: "",
    dueDate: "",
    needsPurchase: false,
    cancelReason: "",
    notes: { preSales: "", sales: "", purchase: "", packing: "", billingDelivery: "" },
    history: []
  };
}

function renderStepActions(order) {
  const saved = Boolean(order.id);
  const history = order.history?.length
    ? `<div class="history-list">${order.history.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>`
    : `<div class="history-list"><span>No movement history yet</span></div>`;
  const linkedPoPending = hasPendingLinkedOutsourcing(order);
  const outsourceNotice = linkedPoPending ? `
    <div class="admin-review-box">
      <h3>Linked PO pending</h3>
      <p class="muted-text">This Sales Order can move to Packing only after all linked POs are marked Received.</p>
    </div>
  ` : "";

  const actionButtons = getActionsForStage(order, saved)
    .map((action) => `<button class="${action.className}" type="button" data-action="${action.id}"${action.disabled ? " disabled" : ""}${action.title ? ` title="${escapeHtml(action.title)}"` : ""}>${action.label}</button>`)
    .join("");
  const deliveryDetails = order.deliveryDetails ? `
    <div>
      <h3>Delivery assignment</h3>
      <div class="history-list">
        <span>${escapeHtml(order.deliveryDetails.driverName)} - ${escapeHtml(order.deliveryDetails.driverPhone)}</span>
        <span>${escapeHtml(order.deliveryDetails.vehicleNumber)} - ${escapeHtml(order.deliveryDetails.vehicleDetails)}</span>
        <span>${escapeHtml(order.deliveryDetails.collectionMode)}${order.deliveryDetails.collectionReference ? ` - ${escapeHtml(order.deliveryDetails.collectionReference)}` : ""}</span>
        ${order.salesOrderValue ? `<span>SOD value ${formatCurrency(order.salesOrderValue)}</span>` : ""}
        ${order.invoiceNo ? `<span>Invoice ${escapeHtml(order.invoiceNo)}</span>` : ""}
        ${order.deliveryDetails.invoiceValue || order.invoiceValue ? `<span>Invoice value ${formatCurrency(order.deliveryDetails.invoiceValue || order.invoiceValue)}</span>` : ""}
        ${order.deliveryDetails.invoiceFileStored ? `
          <span class="invoice-file-actions">
            <span>${escapeHtml(order.deliveryDetails.invoiceFileName || "Invoice PDF")}</span>
            <button class="ghost-button mini-button" type="button" data-invoice-file-action="view" data-order-id="${order.id}">View</button>
            <button class="ghost-button mini-button" type="button" data-invoice-file-action="download" data-order-id="${order.id}">Download</button>
            <button class="primary-button mini-button" type="button" data-invoice-whatsapp-action="send" data-order-id="${order.id}">WhatsApp</button>
          </span>
        ` : ""}
        ${order.deliveryDetails.collection ? `<span>${escapeHtml(formatCollectionSummary(order.deliveryDetails.collection))}</span>` : ""}
      </div>
    </div>` : "";
  const quotationDetails = order.quotationFileStored ? `
    <div>
      <h3>Quotation PDF</h3>
      <div class="history-list">
        <span class="invoice-file-actions">
          <span>${escapeHtml(order.quotationFileName || "Quotation PDF")}</span>
          <button class="ghost-button mini-button" type="button" data-quotation-file-action="view" data-order-id="${order.id}">View</button>
          <button class="ghost-button mini-button" type="button" data-quotation-file-action="download" data-order-id="${order.id}">Download</button>
          <button class="primary-button mini-button" type="button" data-quotation-whatsapp-action="send" data-order-id="${order.id}">WhatsApp</button>
        </span>
      </div>
    </div>` : "";

  elements.stepActions.innerHTML = `
    ${hasAdminAccess() ? `
      <div class="admin-review-box">
        <h3>Admin review</h3>
        <p class="muted-text">You can edit details, change the current department/stage, and assign the work to any staff member before saving.</p>
      </div>
    ` : ""}
    <div>
      <h3>Next step</h3>
      ${outsourceNotice}
      <div class="step-button-row">${actionButtons || "<span class='muted-text'>Save this quotation before moving it.</span>"}</div>
    </div>
    <div>
      <h3>Forward work</h3>
      <div class="forward-row">
        <select id="forwardStaff">${staff.map((person) => `<option value="${person.id}">${person.name} - ${person.role}</option>`).join("")}</select>
        <button class="ghost-button" type="button" data-action="forward">Forward</button>
      </div>
    </div>
    <div>
      <h3>Movement history</h3>
      ${history}
    </div>
    ${quotationDetails}
    ${deliveryDetails}
  `;

  updateInvoiceDeliveryActionState();

  const forwardSelect = elements.stepActions.querySelector("#forwardStaff");
  if (forwardSelect) forwardSelect.value = order.assignedTo || currentUser.id;
}

function updateInvoiceDeliveryActionState() {
  const button = elements.stepActions.querySelector('[data-action="invoiceDone"]');
  if (!button) return;
  const hasInvoice = Boolean(elements.fields.invoiceNo.value.trim());
  button.disabled = !hasInvoice;
  button.title = hasInvoice ? "" : "Enter the invoice number first.";
}

function getActionsForStage(orderOrStageId, saved) {
  if (!saved) return [];
  const order = typeof orderOrStageId === "string" ? null : orderOrStageId;
  const stageId = typeof orderOrStageId === "string" ? orderOrStageId : orderOrStageId.stage;
  const linkedPoPending = stageId === "salesOrder" && hasPendingLinkedOutsourcing(order);
  const linkedPoReady = stageId === "purchaseOrder" && canMoveLinkedOrderToPacking(order);
  const actionMap = {
    quotation: [
      { id: "passQuotation", label: "Pass quotation / create Sales Order", className: "primary-button" },
      { id: "cancelQuotation", label: "Cancel quotation", className: "danger-button visible" }
    ],
    salesOrder: [
      { id: "returnToQuotation", label: "Return to previous step", className: "ghost-button" },
      { id: "sendPurchase", label: "Outsourcing needed", className: "ghost-button" },
      {
        id: "sendToPacking",
        label: "Pass to Packing",
        className: "primary-button",
        disabled: linkedPoPending,
        title: linkedPoPending ? "Receive all linked POs before sending to Packing." : ""
      }
    ],
    purchaseOrder: [
      { id: "returnToSalesOrder", label: "Return to sales order", className: "ghost-button" },
      ...(linkedPoReady ? [{ id: "poReceived", label: "PO received, pass to Packing", className: "primary-button" }] : [])
    ],
    packing: [
      { id: "returnToPurchase", label: "Return to Procurement", className: "ghost-button" },
      { id: "sendToLogistics", label: "Packing ready, send to Logistics", className: "primary-button" }
    ],
    logisticsCheck: [
      { id: "returnToPacking", label: "Return to Packing", className: "ghost-button" },
      { id: "logisticsReadyForBilling", label: "Items check ready, pass to Billing", className: "primary-button" }
    ],
    billing: [
      { id: "returnFromBilling", label: "Return to item check", className: "ghost-button" },
      { id: "invoiceDone", label: "Invoice made, send delivery", className: "primary-button" }
    ],
    delivery: [
      { id: "returnFromDelivery", label: "Return to previous check", className: "ghost-button" },
      { id: "completeOrder", label: "Mark completed", className: "primary-button" }
    ],
    completed: [
      { id: "returnToDelivery", label: "Return to delivery", className: "ghost-button" }
    ],
    cancelled: [
      { id: "reopenQuotation", label: "Reopen quotation", className: "ghost-button" }
    ]
  };

  return actionMap[stageId] || [];
}

function handleStepAction(event) {
  const quotationButton = event.target.closest("[data-quotation-file-action]");
  if (quotationButton) {
    handleQuotationFileAction(quotationButton);
    return;
  }
  const quotationWhatsappButton = event.target.closest("[data-quotation-whatsapp-action]");
  if (quotationWhatsappButton) {
    const order = orders.find((item) => item.id === quotationWhatsappButton.dataset.orderId);
    openQuotationWhatsApp(order);
    return;
  }
  const invoiceButton = event.target.closest("[data-invoice-file-action]");
  if (invoiceButton) {
    handleSalesInvoiceFileAction(invoiceButton);
    return;
  }
  const whatsappButton = event.target.closest("[data-invoice-whatsapp-action]");
  if (whatsappButton) {
    const order = orders.find((item) => item.id === whatsappButton.dataset.orderId);
    openInvoiceWhatsApp(order);
    return;
  }
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  if (action === "passQuotation") {
    elements.handoffSalesOrderNo.value = elements.fields.salesOrderNo.value.trim();
    const order = orders.find((item) => item.id === elements.fields.id.value);
    elements.handoffSalesOrderValue.value = order?.salesOrderValue || "";
    elements.salesOrderNumberMessage.textContent = "";
    elements.salesOrderNumberMessage.classList.remove("is-error");
    elements.salesOrderNumberDialog.showModal();
    elements.handoffSalesOrderNo.focus();
    return;
  }
  if (action === "cancelQuotation" && !elements.fields.cancelReason.value.trim()) {
    elements.cancelReasonField.classList.add("is-visible");
    elements.fields.cancelReason.focus();
    return;
  }

  if (action === "invoiceDone" && !elements.fields.invoiceNo.value.trim()) {
    elements.fields.invoiceNo.setCustomValidity("Enter the invoice number before sending this order to Delivery.");
    elements.fields.invoiceNo.reportValidity();
    elements.fields.invoiceNo.focus();
    return;
  }

  if (action === "sendToPacking") {
    const order = orders.find((item) => item.id === elements.fields.id.value);
    if (hasPendingLinkedOutsourcing(order)) {
      showExperienceMessage(
        "PO pending",
        order.salesOrderNo || order.customerName,
        "Receive all linked POs before sending this Sales Order to Packing."
      );
      renderStepActions(order);
      return;
    }
  }

  if (action === "poReceived") {
    const order = orders.find((item) => item.id === elements.fields.id.value);
    if (!canMoveLinkedOrderToPacking(order)) {
      showExperienceMessage(
        "PO pending",
        order?.salesOrderNo || order?.customerName || "Sales Order",
        "Packing is available only after every linked PO is marked Received."
      );
      return;
    }
  }

  if (action === "invoiceDone") {
    openDeliveryHandoff(action);
    return;
  }

  if (action === "completeOrder") {
    const order = orders.find((item) => item.id === elements.fields.id.value);
    const mode = order?.deliveryDetails?.collectionMode;
    if (["Cash", "Cheque", "Bank", "Credit"].includes(mode)) {
      openCollectionConfirmation(order);
      return;
    }
  }

  if (action === "forward") {
    const forwardStaff = elements.stepActions.querySelector("#forwardStaff");
    elements.fields.assignedTo.value = forwardStaff.value;
    pendingAction = "forward";
    elements.form.requestSubmit();
    return;
  }

  pendingAction = action;
  elements.form.requestSubmit();
}

function confirmSalesOrderNumber(event) {
  event.preventDefault();
  const salesOrderNo = elements.handoffSalesOrderNo.value.trim();
  const salesOrderValue = Number(elements.handoffSalesOrderValue.value);
  const orderId = elements.fields.id.value;
  if (!salesOrderValue || salesOrderValue <= 0) {
    elements.salesOrderNumberMessage.textContent = "Enter the SOD value.";
    elements.salesOrderNumberMessage.classList.add("is-error");
    elements.handoffSalesOrderValue.focus();
    return;
  }
  const duplicate = orders.some((order) =>
    order.id !== orderId && String(order.salesOrderNo || "").toLowerCase() === salesOrderNo.toLowerCase()
  );
  if (duplicate) {
    elements.salesOrderNumberMessage.textContent = "This Sales Order number is already in use.";
    elements.salesOrderNumberMessage.classList.add("is-error");
    return;
  }
  elements.fields.salesOrderNo.value = salesOrderNo;
  pendingSalesOrderValue = salesOrderValue;
  elements.salesOrderNumberDialog.close();
  pendingAction = "passQuotation";
  elements.form.requestSubmit();
}

function closeSalesOrderNumberDialog() {
  elements.salesOrderNumberDialog.close();
  elements.salesOrderNumberMessage.textContent = "";
  elements.salesOrderNumberMessage.classList.remove("is-error");
  pendingSalesOrderValue = null;
}

function openDeliveryHandoff(action) {
  populateDeliveryDrivers();
  populateDeliveryVehicles();
  elements.deliveryHandoffForm.reset();
  pendingDeliveryAction = action;
  const order = orders.find((item) => item.id === elements.fields.id.value);
  const existing = order?.deliveryDetails;
  if (existing) {
    elements.deliveryFields.driver.value = existing.driverId || "";
    elements.deliveryFields.driverPhone.value = existing.driverPhone || "";
    elements.deliveryFields.vehicleNumber.value = existing.vehicleNumber || "";
    if (!deliveryVehicles.some((vehicle) => vehicle.number === elements.deliveryFields.vehicleNumber.value)) {
      elements.deliveryFields.vehicleNumber.value = deliveryVehicles[0]?.number || "";
    }
    populateSelectedVehicleDetails();
    elements.deliveryFields.collectionMode.value = existing.collectionMode || "Cash";
    elements.deliveryFields.collectionReference.value = existing.collectionReference || "";
    elements.deliveryFields.invoiceValue.value = existing.invoiceValue || order?.invoiceValue || order?.salesOrderValue || "";
  } else {
    populateSelectedDriverPhone();
    elements.deliveryFields.invoiceValue.value = order?.invoiceValue || order?.salesOrderValue || "";
  }
  elements.deliveryHandoffMessage.textContent = "";
  elements.deliveryHandoffMessage.classList.remove("is-error");
  elements.deliveryHandoffDialog.showModal();
}

async function confirmDeliveryHandoff(event) {
  event.preventDefault();
  const driver = staff.find((person) => person.id === elements.deliveryFields.driver.value);
  const order = orders.find((item) => item.id === elements.fields.id.value);
  const existing = order?.deliveryDetails;
  if (!driver) {
    elements.deliveryHandoffMessage.textContent = "Create or select a Driver user before sending to Delivery.";
    elements.deliveryHandoffMessage.classList.add("is-error");
    return;
  }
  const invoiceValue = Number(elements.deliveryFields.invoiceValue.value);
  if (!invoiceValue || invoiceValue <= 0) {
    elements.deliveryHandoffMessage.textContent = "Enter the invoice value before sending to Delivery.";
    elements.deliveryHandoffMessage.classList.add("is-error");
    elements.deliveryFields.invoiceValue.focus();
    return;
  }
  const invoiceFile = elements.deliveryFields.invoiceFile.files[0];
  if (!invoiceFile && !existing?.invoiceFileStored) {
    elements.deliveryHandoffMessage.textContent = "Upload the invoice PDF before sending to Delivery.";
    elements.deliveryHandoffMessage.classList.add("is-error");
    elements.deliveryFields.invoiceFile.focus();
    return;
  }
  if (invoiceFile && invoiceFile.type && invoiceFile.type !== "application/pdf") {
    elements.deliveryHandoffMessage.textContent = "Upload the invoice as a PDF file.";
    elements.deliveryHandoffMessage.classList.add("is-error");
    elements.deliveryFields.invoiceFile.focus();
    return;
  }
  let invoiceFileDetails = existing?.invoiceFileStored ? {
    invoiceFileId: existing.invoiceFileId,
    invoiceFileName: existing.invoiceFileName,
    invoiceFileType: existing.invoiceFileType,
    invoiceFileSize: existing.invoiceFileSize,
    invoiceFileStored: true,
    invoiceUploadedAt: existing.invoiceUploadedAt,
    invoiceUploadedBy: existing.invoiceUploadedBy
  } : {};
  if (invoiceFile) {
    const invoiceFileId = `INVFILE-${Date.now()}`;
    try {
      elements.deliveryHandoffMessage.textContent = "Saving invoice PDF...";
      elements.deliveryHandoffMessage.classList.remove("is-error");
      await saveSalesInvoiceFile(invoiceFileId, invoiceFile);
      invoiceFileDetails = {
        invoiceFileId,
        invoiceFileName: invoiceFile.name,
        invoiceFileType: invoiceFile.type || "application/pdf",
        invoiceFileSize: invoiceFile.size,
        invoiceFileStored: true,
        invoiceUploadedAt: new Date().toISOString(),
        invoiceUploadedBy: currentUser.id
      };
    } catch (error) {
      elements.deliveryHandoffMessage.textContent = "Could not save invoice PDF. Please upload it again.";
      elements.deliveryHandoffMessage.classList.add("is-error");
      return;
    }
  }
  pendingInvoiceValue = invoiceValue;
  pendingDeliveryDetails = {
    driverId: driver.id,
    driverName: driver.name,
    driverPhone: elements.deliveryFields.driverPhone.value.trim(),
    vehicleNumber: elements.deliveryFields.vehicleNumber.value.trim(),
    vehicleDetails: elements.deliveryFields.vehicleDetails.value.trim(),
    collectionMode: elements.deliveryFields.collectionMode.value,
    collectionReference: elements.deliveryFields.collectionReference.value.trim(),
    invoiceNo: elements.fields.invoiceNo.value.trim(),
    invoiceValue,
    ...invoiceFileDetails,
    collection: order?.deliveryDetails?.collection,
    assignedAt: new Date().toISOString(),
    assignedBy: currentUser.id
  };
  const action = pendingDeliveryAction;
  elements.deliveryHandoffDialog.close();
  pendingAction = action;
  elements.form.requestSubmit();
}

function closeDeliveryHandoff() {
  pendingDeliveryAction = "";
  pendingDeliveryDetails = null;
  pendingCollection = null;
  pendingInvoiceValue = null;
  elements.deliveryHandoffDialog.close();
}

function openCollectionConfirmation(order) {
  const mode = order.deliveryDetails.collectionMode;
  elements.collectionConfirmationForm.reset();
  elements.collectionFields.mode.value = mode;
  elements.collectionFields.date.value = getToday();
  const invoiceValue = Number(order.deliveryDetails?.invoiceValue || order.invoiceValue || 0);
  elements.collectionConfirmationTitle.textContent = `Confirm collection${invoiceValue ? ` - ${formatCurrency(invoiceValue)}` : ""}`;
  const existing = order.deliveryDetails?.collection;
  if (existing) {
    elements.collectionFields.cashAmount.value = existing.cashAmount || "";
    elements.collectionFields.cashReference.value = existing.cashReference || "";
    elements.collectionFields.bankAmount.value = existing.bankAmount || "";
    elements.collectionFields.bankReference.value = existing.bankReference || "";
    elements.collectionFields.creditAmount.value = existing.creditAmount || "";
  } else if (mode === "Cash" && invoiceValue) {
    elements.collectionFields.cashAmount.value = invoiceValue;
  } else if (["Bank", "Cheque"].includes(mode) && invoiceValue) {
    elements.collectionFields.bankAmount.value = invoiceValue;
  } else if (mode === "Credit" && invoiceValue) {
    elements.collectionFields.creditAmount.value = invoiceValue;
  }
  elements.collectionConfirmationMessage.textContent = "";
  elements.collectionConfirmationMessage.classList.remove("is-error");
  elements.collectionConfirmationDialog.showModal();
  elements.collectionFields.cashAmount.focus();
}

function confirmCollectionAndComplete(event) {
  event.preventDefault();
  const order = orders.find((item) => item.id === elements.fields.id.value);
  const invoiceValue = Number(order?.deliveryDetails?.invoiceValue || order?.invoiceValue || 0);
  const cashAmount = Number(elements.collectionFields.cashAmount.value) || 0;
  const bankAmount = Number(elements.collectionFields.bankAmount.value) || 0;
  const creditAmount = Number(elements.collectionFields.creditAmount.value) || 0;
  const cashReference = elements.collectionFields.cashReference.value.trim();
  const bankReference = elements.collectionFields.bankReference.value.trim();
  const totalReceived = cashAmount + bankAmount;
  const totalAccounted = totalReceived + creditAmount;
  if (cashAmount <= 0 && bankAmount <= 0 && creditAmount <= 0) {
    setCollectionMessage("Enter cash, bank/cheque, or credit value before completing.", true);
    return;
  }
  if (cashAmount > 0 && !cashReference) {
    setCollectionMessage("Enter the cash receipt reference.", true);
    elements.collectionFields.cashReference.focus();
    return;
  }
  if (bankAmount > 0 && !bankReference) {
    setCollectionMessage("Enter the bank or cheque reference.", true);
    elements.collectionFields.bankReference.focus();
    return;
  }
  if (invoiceValue && Math.abs(totalAccounted - invoiceValue) > 0.01) {
    setCollectionMessage(`Cash + bank + credit must match invoice value ${formatCurrency(invoiceValue)}.`, true);
    return;
  }
  pendingCollection = {
    mode: bankAmount > 0 && cashAmount > 0 ? "Cash + Bank" : cashAmount > 0 ? "Cash" : bankAmount > 0 ? "Bank" : "Credit",
    amount: totalReceived,
    cashAmount,
    bankAmount,
    creditAmount,
    cashReference,
    bankReference,
    receivedDate: elements.collectionFields.date.value,
    reference: [cashReference, bankReference].filter(Boolean).join(" / "),
    confirmed: true,
    confirmedBy: currentUser.id,
    confirmedAt: new Date().toISOString()
  };
  elements.collectionConfirmationDialog.close();
  pendingAction = "completeOrder";
  elements.form.requestSubmit();
}

function closeCollectionConfirmation() {
  pendingCollection = null;
  elements.collectionConfirmationDialog.close();
}

function setCollectionMessage(message, isError = false) {
  elements.collectionConfirmationMessage.textContent = message;
  elements.collectionConfirmationMessage.classList.toggle("is-error", isError);
}

async function saveOrder(event) {
  event.preventDefault();
  if (hasAdminAccess() && elements.fields.currentStage.value === "cancelled" && !elements.fields.cancelReason.value.trim()) {
    elements.cancelReasonField.classList.add("is-visible");
    elements.fields.cancelReason.focus();
    return;
  }

  const existing = orders.find((item) => item.id === elements.fields.id.value);
  const previousStage = existing?.stage || "quotation";
  const next = buildOrderFromForm(existing);
  const quotationFileReady = await attachQuotationFileDetails(next, existing);
  if (!quotationFileReady) return;

  applyPendingAction(next, previousStage);

  const existingIndex = orders.findIndex((item) => item.id === next.id);
  if (existingIndex >= 0) {
    orders[existingIndex] = next;
  } else {
    orders = [next, ...orders];
  }

  createWorkflowNotification(next, existing);
  createSalesProgressNotification(next, existing);
  createSalesCompletionNotification(next, existing);
  createTicketCreatorProgressNotification(next, existing);

  persistOrders();
  closeDialog();
  render();
  if (existing && previousStage !== next.stage) {
    showExperienceMessage("Handoff complete", next.customerName, `Moved to ${stageLabel(next.stage)} successfully.`);
    if (previousStage === "billing" && next.stage === "delivery") openInvoiceWhatsApp(next);
    if (previousStage === "delivery" && next.stage === "completed") openDeliveryCompletedWhatsApp(next);
  } else {
    showExperienceMessage("Saved", next.customerName, existing ? "Ticket details are up to date." : "New quotation created successfully.");
  }
}

function createWorkflowNotification(order, previous) {
  if (!previous) return;
  const recipient = staff.find((person) => person.id === order.assignedTo);
  const sender = staff.find((person) => person.id === previous.assignedTo) || currentUser;
  if (!recipient || recipient.department === sender?.department) return;
  const alreadyCreated = notifications.some((item) =>
    item.orderId === order.id && item.toStage === order.stage && item.createdForHistoryLength === order.history.length
  );
  if (alreadyCreated) return;
  notifications = [{
    id: `NTF-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    orderId: order.id,
    customerName: order.customerName,
    salesOrderNo: order.salesOrderNo || "SOD pending",
    fromDepartment: getCompanyDepartment(sender?.department).label,
    recipientDepartment: recipient.department,
    recipientId: recipient.id,
    toStage: order.stage,
    createdForHistoryLength: order.history.length,
    createdAt: new Date().toISOString(),
    readBy: []
  }, ...notifications];
  persistNotifications();
}

function createSalesCompletionNotification(order, previous) {
  if (!previous || previous.stage !== "delivery" || order.stage !== "completed") return;
  const salesman = staff.find((person) => person.id === getResponsibleSalesmanId(order));
  if (!salesman) return;
  const collection = order.deliveryDetails?.collection;
  const mode = collection?.mode || order.deliveryDetails?.collectionMode || "Collection";
  const amount = Number(collection?.amount) || 0;
  const collectionSummary = formatCollectionSummary(collection);
  const amountText = mode === "Credit" ? "Credit sale" : formatCurrency(amount);
  notifications = [{
    id: `NTF-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: "salesCompletion",
    recipientOnly: true,
    orderId: order.id,
    customerName: order.customerName,
    salesOrderNo: order.salesOrderNo || "SOD pending",
    label: "Delivery completed",
    title: `${order.customerName} - ${collectionSummary || amountText}`,
    message: mode === "Credit"
      ? `Delivery completed for ${order.customerName}. Collection mode: Credit.`
      : `${collectionSummary || `${mode} received ${formatCurrency(amount)}`}. Customer: ${order.customerName}.`,
    fromDepartment: "Delivery and Logistics",
    recipientDepartment: salesman.department || "sales",
    recipientId: salesman.id,
    toStage: "completed",
    createdForHistoryLength: order.history.length,
    createdAt: new Date().toISOString(),
    readBy: []
  }, ...notifications];
  persistNotifications();
}

function createSalesProgressNotification(order, previous) {
  if (!previous || previous.stage === order.stage) return;
  const salesman = staff.find((person) => person.id === getResponsibleSalesmanId(order));
  if (!salesman) return;
  const milestones = {
    "packing:logisticsCheck": {
      label: "Items packed",
      message: `Items are packed for ${order.customerName} and sent to the Logistics Manager for checking.`
    },
    "logisticsCheck:billing": {
      label: "Logistics check completed",
      message: `The Logistics Manager completed the item check for ${order.customerName} and sent it to Billing.`
    },
    "billing:delivery": {
      label: "Invoice made",
      message: `Invoice ${order.invoiceNo || "pending"} was made for ${order.customerName} and the order was sent to Delivery.`
    }
  };
  const milestone = milestones[`${previous.stage}:${order.stage}`];
  if (!milestone) return;
  notifications = [{
    id: `NTF-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: "salesProgress",
    recipientOnly: true,
    orderId: order.id,
    customerName: order.customerName,
    salesOrderNo: order.salesOrderNo || "SOD pending",
    label: milestone.label,
    title: `${order.customerName} - ${order.salesOrderNo || "SOD pending"}`,
    message: milestone.message,
    fromDepartment: getCompanyDepartment(currentUser?.department).label,
    recipientDepartment: salesman.department || "sales",
    recipientId: salesman.id,
    toStage: order.stage,
    createdForHistoryLength: order.history.length,
    createdAt: new Date().toISOString(),
    readBy: []
  }, ...notifications];
  persistNotifications();
}

function createTicketCreatorProgressNotification(order, previous) {
  if (!previous || previous.stage === order.stage) return;
  const creatorId = order.createdBy || order.salesmanId;
  if (!creatorId) return;
  const creator = staff.find((person) => person.id === creatorId);
  if (!creator) return;
  const alreadyCreated = notifications.some((item) =>
    item.type === "creatorProgress" &&
    item.orderId === order.id &&
    item.toStage === order.stage &&
    item.createdForHistoryLength === order.history.length &&
    item.recipientId === creator.id
  );
  if (alreadyCreated) return;
  notifications = [{
    id: `NTF-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: "creatorProgress",
    recipientOnly: true,
    orderId: order.id,
    customerName: order.customerName,
    salesOrderNo: order.salesOrderNo || "SOD pending",
    label: "Ticket updated",
    title: `${order.customerName} - ${stageLabel(order.stage)}`,
    message: `Your created ticket moved from ${stageLabel(previous.stage)} to ${stageLabel(order.stage)}.`,
    fromDepartment: getCompanyDepartment(currentUser?.department).label,
    recipientDepartment: creator.department || "sales",
    recipientId: creator.id,
    toStage: order.stage,
    createdForHistoryLength: order.history.length,
    createdAt: new Date().toISOString(),
    readBy: []
  }, ...notifications];
  persistNotifications();
}

function renderWorkflowNotifications() {
  if (!currentUser) {
    elements.notificationStack.innerHTML = "";
    return;
  }
  const visible = getVisibleNotificationsForCurrentUser().slice(0, 3);
  elements.notificationStack.innerHTML = visible.map((item) => `
    <article class="workflow-notification" data-notification-id="${item.id}">
      <button class="notification-close" type="button" data-notification-action="dismiss" aria-label="Dismiss">x</button>
      <span>${escapeHtml(item.label || "New department handoff")}</span>
      <strong>${escapeHtml(item.title || `${item.customerName} - ${item.salesOrderNo}`)}</strong>
      <p>${escapeHtml(item.message || `Sent from ${item.fromDepartment} to ${stageLabel(item.toStage)}`)}</p>
      <button class="ghost-button" type="button" data-notification-action="open">${item.type === "proformaDifference" ? "Open outsourcing" : "Open ticket"}</button>
    </article>
  `).join("");
  scheduleNotificationAutoDismiss(visible);
  notifyVisibleWorkflowNotifications();
}

function getVisibleNotificationsForCurrentUser() {
  if (!currentUser) return [];
  return notifications.filter((item) =>
    !item.readBy?.includes(currentUser.id) &&
    (item.recipientOnly
      ? item.recipientId === currentUser.id
      : hasDepartmentAccess(currentUser, item.recipientDepartment) || item.recipientId === currentUser.id)
  );
}

function scheduleNotificationAutoDismiss(visible) {
  const visibleIds = new Set(visible.map((item) => item.id));
  [...notificationDismissTimers.keys()].forEach((id) => {
    if (visibleIds.has(id)) return;
    clearTimeout(notificationDismissTimers.get(id));
    notificationDismissTimers.delete(id);
  });
  visible.forEach((item) => {
    if (notificationDismissTimers.has(item.id)) return;
    const timer = setTimeout(() => markNotificationRead(item.id), 5000);
    notificationDismissTimers.set(item.id, timer);
  });
}

function markNotificationRead(id) {
  const notification = notifications.find((item) => item.id === id);
  if (!notification || !currentUser) return;
  notification.readBy = [...new Set([...(notification.readBy || []), currentUser.id])];
  notificationDismissTimers.delete(id);
  persistNotifications();
  renderWorkflowNotifications();
}

function startNotificationLiveSync() {
  setInterval(() => {
    if (!currentUser) return;
    const latest = loadNotifications();
    const currentSerialized = JSON.stringify(notifications);
    const latestSerialized = JSON.stringify(latest);
    if (currentSerialized !== latestSerialized) {
      notifications = latest;
      renderWorkflowNotifications();
    }
    const latestMessages = loadTeamMessages();
    const currentMessagesSerialized = JSON.stringify(teamMessages);
    const latestMessagesSerialized = JSON.stringify(latestMessages);
    if (currentMessagesSerialized !== latestMessagesSerialized) {
      teamMessages = latestMessages;
      notifyUnreadTeamMessages();
      renderTeamMessages();
    }
  }, 2000);
}

async function registerEasyOpsServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    updateNotificationPermissionButton();
    return;
  }
  if (location.protocol === "file:") {
    updateNotificationPermissionButton();
    return;
  }
  try {
    easyOpsServiceWorkerRegistration = await navigator.serviceWorker.register("./sw.js");
    navigator.serviceWorker.addEventListener("message", handleServiceWorkerMessage);
  } catch (error) {
    console.warn("EasyOps service worker registration failed.", error);
  } finally {
    updateNotificationPermissionButton();
  }
}

async function requestBrowserNotificationPermission() {
  if (!("Notification" in window)) {
    showExperienceMessage("Notifications unavailable", "Browser not supported", "This browser does not support notification-bar alerts.");
    return;
  }
  if (!("serviceWorker" in navigator)) {
    showExperienceMessage("Notifications unavailable", "Service worker needed", "Host EasyOps from a server to enable notification-bar alerts.");
    return;
  }
  if (location.protocol === "file:") {
    showExperienceMessage("Host EasyOps first", "Notifications need server mode", "Open EasyOps through http:// or https://, not directly as a file.");
    return;
  }
  const permission = await Notification.requestPermission();
  updateNotificationPermissionButton();
  if (permission === "granted") {
    showExperienceMessage("Notifications enabled", "EasyOps alerts are ready", "Ticket progress and team messages can now appear in your notification bar.");
    notifyVisibleWorkflowNotifications();
    notifyUnreadTeamMessages();
  } else {
    showExperienceMessage("Notifications not enabled", "Permission was not allowed", "You can enable notifications later from browser settings.");
  }
}

function canShowBrowserNotifications() {
  return Boolean(currentUser) &&
    "Notification" in window &&
    Notification.permission === "granted" &&
    "serviceWorker" in navigator &&
    location.protocol !== "file:";
}

function getBrowserNotifiedIds() {
  const saved = readSavedJson(browserNotificationStorageKey, {});
  return new Set(saved[currentUser?.id] || []);
}

function saveBrowserNotifiedIds(ids) {
  if (!currentUser) return;
  const saved = readSavedJson(browserNotificationStorageKey, {});
  saved[currentUser.id] = [...ids].slice(-500);
  localStorage.setItem(browserNotificationStorageKey, JSON.stringify(saved));
}

function markBrowserNotificationShown(id) {
  const ids = getBrowserNotifiedIds();
  ids.add(id);
  saveBrowserNotifiedIds(ids);
}

function hasShownBrowserNotification(id) {
  return getBrowserNotifiedIds().has(id);
}

async function showBrowserNotification(id, title, body, data = {}) {
  if (!canShowBrowserNotifications() || hasShownBrowserNotification(id)) return;
  markBrowserNotificationShown(id);
  const payload = {
    type: "EASYOPS_NOTIFY",
    title,
    body,
    tag: id,
    data: { ...data, url: "./index.html" }
  };
  try {
    const registration = easyOpsServiceWorkerRegistration || await navigator.serviceWorker.ready;
    if (registration?.active) {
      registration.active.postMessage(payload);
    } else if (registration?.showNotification) {
      registration.showNotification(title, { body, icon: "./easyops-logo.png", badge: "./easyops-logo.png", tag: id, data: payload.data });
    }
  } catch (error) {
    try {
      new Notification(title, { body, icon: "./easyops-logo.png", tag: id, data: payload.data });
    } catch {
      console.warn("EasyOps browser notification failed.", error);
    }
  }
}

function notifyVisibleWorkflowNotifications() {
  if (!canShowBrowserNotifications()) return;
  getVisibleNotificationsForCurrentUser().forEach((item) => {
    const title = item.title || `${item.customerName} - ${item.salesOrderNo}`;
    const body = item.message || `Sent from ${item.fromDepartment} to ${stageLabel(item.toStage)}`;
    showBrowserNotification(`workflow-${item.id}`, `EasyOps: ${item.label || "Ticket update"}`, body, {
      kind: "workflow",
      notificationId: item.id,
      orderId: item.orderId || "",
      view: item.type === "proformaDifference" ? "outsourcing" : "workflow"
    });
  });
}

function notifyUnreadTeamMessages() {
  if (!canShowBrowserNotifications() || !currentUser) return;
  teamMessages
    .filter((message) =>
      message.senderId !== currentUser.id &&
      !(message.readBy || []).includes(currentUser.id) &&
      (message.targetType === "channel" || message.recipientId === currentUser.id)
    )
    .slice(-5)
    .forEach((message) => {
      const sender = staff.find((person) => person.id === message.senderId);
      const targetName = message.targetType === "channel"
        ? teamChannels.find((channel) => channel.id === message.targetId)?.label || "Team channel"
        : sender?.name || message.senderName || "Staff";
      showBrowserNotification(`message-${message.id}`, `EasyOps message: ${targetName}`, message.text || "New team message", {
        kind: "message",
        messageId: message.id,
        target: message.targetType === "direct" ? `direct:${message.senderId}` : `channel:${message.targetId}`,
        view: "messages"
      });
    });
}

function handleServiceWorkerMessage(event) {
  if (event.data?.type !== "EASYOPS_NOTIFICATION_CLICK") return;
  const data = event.data.data || {};
  if (data.view === "messages") {
    setActiveView("messages");
    if (data.target) activeMessageTarget = data.target;
    renderTeamMessages();
    return;
  }
  if (data.view === "outsourcing") {
    setActiveView("outsourcing");
    return;
  }
  if (data.view === "officialDocuments") {
    setActiveView("officialDocuments");
    return;
  }
  if (data.orderId) {
    setActiveView("workflow");
    openOrderDialog(data.orderId);
  }
}

function dismissWorkflowNotification(event) {
  const button = event.target.closest("button[data-notification-action]");
  if (!button) return;
  const card = button.closest("[data-notification-id]");
  const notification = notifications.find((item) => item.id === card?.dataset.notificationId);
  if (!notification) return;
  markNotificationRead(notification.id);
  if (button.dataset.notificationAction === "open") {
    if (notification.type === "proformaDifference") {
      setActiveView("outsourcing");
      setOutsourceTab("poCreation");
      const batch = outsourcing.find((item) => item.id === notification.batchId);
      if (batch) {
        elements.procurementFields.batch.value = batch.supplierId;
        renderProcurementDocuments();
      }
      return;
    }
    if (notification.orderId) {
      setActiveView("workflow");
      openOrderDialog(notification.orderId);
    }
  }
}

function showWelcomeMessage() {
  if (!currentUser) return;
  const key = `easyops-welcome-${currentUser.id}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, "shown");
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const mine = orders.filter((order) => order.assignedTo === currentUser.id && !["completed", "cancelled"].includes(order.stage)).length;
  showExperienceMessage("Welcome back", `${greeting}, ${currentUser.name}`, `${mine} active task${mine === 1 ? "" : "s"} are waiting in your workspace.`);
}

function showExperienceMessage(label, title, message) {
  clearTimeout(experienceToastTimer);
  elements.experienceToastLabel.textContent = label;
  elements.experienceToastTitle.textContent = title;
  elements.experienceToastMessage.textContent = message;
  elements.experienceToast.classList.remove("is-hidden");
  experienceToastTimer = setTimeout(hideExperienceMessage, 5000);
}

function hideExperienceMessage() {
  clearTimeout(experienceToastTimer);
  elements.experienceToast.classList.add("is-hidden");
}

function maybeCelebrateMilestone() {
  if (!currentUser) return;
  const completed = countCompletedTickets(currentUser);
  const milestone = Math.floor(completed / 10) * 10;
  if (milestone < 10) return;
  const storageKey = `easyops-celebrated-staff-milestones-${currentUser.id}`;
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (saved.includes(milestone)) return;
  localStorage.setItem(storageKey, JSON.stringify([...saved, milestone]));
  const kicker = document.querySelector(".celebration-kicker");
  if (kicker) kicker.textContent = "Personal milestone";
  elements.celebrationTitle.textContent = `${currentUser.name}, ${milestone} tasks completed`;
  elements.celebrationMessage.textContent = "Great work. Your completed jobs are moving the team forward.";
  elements.celebrationOverlay.classList.remove("is-hidden");
  clearTimeout(celebrationTimer);
  celebrationTimer = setTimeout(hideCelebration, 6000);
}

function hideCelebration() {
  clearTimeout(celebrationTimer);
  elements.celebrationOverlay.classList.add("is-hidden");
}

function toggleAssistantPanel() {
  const isClosed = elements.assistantPanel.classList.toggle("is-hidden");
  elements.assistantFab.setAttribute("aria-expanded", String(!isClosed));
  if (!isClosed) {
    renderAssistantWelcome();
    setTimeout(() => elements.assistantInput.focus(), 100);
  }
}

function closeAssistantPanel() {
  elements.assistantPanel?.classList.add("is-hidden");
  elements.assistantFab?.setAttribute("aria-expanded", "false");
}

function renderAssistantWelcome() {
  if (elements.assistantMessages.dataset.ready === "true") return;
  elements.assistantMessages.dataset.ready = "true";
  addAssistantMessage("assistant", "Hi. Ask me about EasyOps workflow, access rules, outsourcing, credit collection, reports, documents, attendance, or field sales.");
}

function handleAssistantSuggestion(event) {
  const button = event.target.closest("[data-assistant-question]");
  if (!button) return;
  askEasyOpsAssistant(button.dataset.assistantQuestion);
}

function handleAssistantQuestion(event) {
  event.preventDefault();
  const question = elements.assistantInput.value.trim();
  if (!question) return;
  elements.assistantInput.value = "";
  askEasyOpsAssistant(question);
}

function askEasyOpsAssistant(question) {
  renderAssistantWelcome();
  addAssistantMessage("user", question);
  addAssistantMessage("assistant", getEasyOpsGuidelineAnswer(question));
}

function addAssistantMessage(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `assistant-message ${role}`;
  bubble.textContent = text;
  elements.assistantMessages.appendChild(bubble);
  elements.assistantMessages.scrollTop = elements.assistantMessages.scrollHeight;
}

function getEasyOpsGuidelineAnswer(question) {
  const text = question.toLowerCase();
  if (isOtherStaffCredentialQuestion(text)) {
    return "Credential details of other staff cannot be shared. This request will be informed to the General Manager.";
  }
  if (text.includes("workflow") || text.includes("step") || text.includes("process")) {
    return "EasyOps workflow is: Pre sales quotation, Sales order, Procurement/PO if outsourcing is needed, Packing, Logistics check, Billing, Delivery, then Completed. Staff can move work forward or back, but saved quotation, sales order, and invoice numbers are protected.";
  }
  if (text.includes("credit") || text.includes("collection") || text.includes("receipt")) {
    return "Credit collection belongs to the responsible sales staff. Staff can save collections as under verification. Only admins and accounts staff can verify collection by adding a valid receipt or bank reference. Verified cash and bank collections reflect in reports.";
  }
  if (text.includes("outsourcing") || text.includes("supplier") || text.includes("purchase order") || text.includes("po")) {
    return "For outsourcing, create the supplier, create the PO with supplier, PO number, date, and proforma, then link pending sales orders to that PO. A linked SOD can pass to packing only after procurement or purchase marks the PO received.";
  }
  if (text.includes("official") || text.includes("license") || text.includes("expiry") || text.includes("renew")) {
    return "Official Documents is for admins and accounts only. Upload the document with expiry date. Documents expiring within 20 days are highlighted. To renew, click Renew, upload the renewed file, enter the new expiry date, and save renewal.";
  }
  if (text.includes("report") || text.includes("sales") || text.includes("cash") || text.includes("bank")) {
    return "Reports are for admins and accounts. They show cash sales, bank sales, credit sales, total sales, staff sales, monthly graph, ledger uploads, and verified older credit collections. Reports can be viewed daily or monthly and exported to Excel.";
  }
  if (text.includes("field") || text.includes("visit") || text.includes("marketing")) {
    return "Field Sales is for site visits and engineer or architect visits. Field tickets stay as visit records. A quotation ticket is created only when a quotation is entered for that site or customer.";
  }
  if (text.includes("attendance")) {
    return "Attendance is marked manually in a list. Admin or allowed staff can tick status and enter time in and time out. Monthly attendance reports can be exported.";
  }
  if (text.includes("delete") || text.includes("cancel")) {
    return "Tickets should not be deleted. Unnecessary tickets must be moved to Cancelled with a reason. User deletion and access control are restricted to Susmith only.";
  }
  if (text.includes("access") || text.includes("permission") || text.includes("menu")) {
    return "Menu access is controlled from Users. Susmith can give or change staff access. Sales staff normally need Workflow, Credit Collection, Products and Prices, Field Sales and Marketing, Team Messages, and Change Password.";
  }
  if (text.includes("password")) {
    return "Every staff can change their own password from Change Password. Admin can reset staff passwords from Users, based on access permission.";
  }
  return "I can help with EasyOps rules. Try asking about workflow, outsourcing, PO linking, credit collection, official documents, reports, field visits, attendance, access, or password rules.";
}

function isOtherStaffCredentialQuestion(text) {
  const asksCredential = ["credential", "credentials", "password", "login", "staff id", "user id", "username"].some((word) => text.includes(word));
  if (!asksCredential) return false;
  const selfHelp = text.includes("my password") ||
    text.includes("own password") ||
    text.includes("change password") ||
    text.includes("reset my password") ||
    text.includes("forgot password");
  if (selfHelp) return false;
  return text.includes("other staff") ||
    text.includes("another staff") ||
    text.includes("all staff") ||
    text.includes("someone") ||
    text.includes("any staff") ||
    text.includes("staff password") ||
    text.includes("staff login") ||
    staff.some((person) => text.includes(person.id.toLowerCase()) || text.includes(person.name.toLowerCase()));
}

function buildOrderFromForm(existing) {
  const formStage = hasAdminAccess() ? elements.fields.currentStage.value : existing?.stage;
  const id = elements.fields.id.value || createOrderId();
  const assignedStaff = staff.find((person) => person.id === elements.fields.assignedTo.value);
  const assignedSalesmanId = assignedStaff && isSalesStaff(assignedStaff) ? assignedStaff.id : "";
  return {
    id,
    customerName: elements.fields.customerName.value.trim(),
    customerPhone: elements.fields.customerPhone.value.trim(),
    materialCategory: elements.fields.materialCategory.value,
    itemDetails: elements.fields.itemDetails.value.trim(),
    priority: elements.fields.priority.value,
    stage: formStage || "quotation",
    assignedTo: elements.fields.assignedTo.value,
    createdBy: existing?.createdBy || currentUser.id,
    createdAt: existing?.createdAt || new Date().toISOString(),
    salesmanId: existing?.salesmanId || (isSalesStaff(currentUser) ? currentUser.id : assignedSalesmanId),
    quotationNo: protectedDocumentNumber(existing, "quotationNo") || createDocumentNumber("QT"),
    salesOrderNo: protectedDocumentNumber(existing, "salesOrderNo"),
    purchaseOrderNo: protectedDocumentNumber(existing, "purchaseOrderNo"),
    invoiceNo: protectedDocumentNumber(existing, "invoiceNo"),
    salesOrderValue: pendingSalesOrderValue ?? existing?.salesOrderValue ?? 0,
    invoiceValue: pendingInvoiceValue ?? pendingDeliveryDetails?.invoiceValue ?? existing?.invoiceValue ?? existing?.deliveryDetails?.invoiceValue ?? 0,
    dueDate: elements.fields.dueDate.value,
    needsPurchase: existing?.needsPurchase || ["purchaseOrder", "packing"].includes(formStage),
    cancelReason: elements.fields.cancelReason.value.trim(),
    notes: {
      preSales: elements.fields.preSalesNote.value.trim(),
      sales: elements.fields.salesNote.value.trim(),
      purchase: elements.fields.purchaseNote.value.trim(),
      packing: elements.fields.packingNote.value.trim(),
      billingDelivery: elements.fields.billingDeliveryNote.value.trim()
    },
    deliveryDetails: buildDeliveryDetails(existing),
    history: existing?.history ? [...existing.history] : [`Quotation created by ${currentUser.name}`]
  };
}

function buildDeliveryDetails(existing) {
  const details = pendingDeliveryDetails || existing?.deliveryDetails;
  if (!details) return null;
  const merged = {
    ...details,
    invoiceValue: pendingInvoiceValue ?? details.invoiceValue ?? existing?.invoiceValue ?? 0
  };
  return pendingCollection ? { ...merged, collection: pendingCollection } : merged;
}

async function attachQuotationFileDetails(order, existing) {
  const file = elements.fields.quotationFile.files[0];
  const existingFile = existing?.quotationFileStored ? {
    quotationFileId: existing.quotationFileId,
    quotationFileName: existing.quotationFileName,
    quotationFileType: existing.quotationFileType,
    quotationFileSize: existing.quotationFileSize,
    quotationFileStored: true
  } : {};

  if ((order.stage === "quotation" || !existing) && !file && !existingFile.quotationFileStored) {
    elements.fields.quotationFile.focus();
    showExperienceMessage("Quotation PDF required", order.customerName || "Pre-sales", "Upload the quotation PDF before saving pre-sales.");
    return false;
  }
  if (file && file.type && file.type !== "application/pdf") {
    elements.fields.quotationFile.focus();
    showExperienceMessage("Quotation PDF only", order.customerName || "Pre-sales", "Upload the quotation as a PDF file.");
    return false;
  }

  if (!file) {
    Object.assign(order, existingFile);
    return true;
  }

  try {
    const fileId = `QUOTEFILE-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    await saveSalesInvoiceFile(fileId, file);
    Object.assign(order, {
      quotationFileId: fileId,
      quotationFileName: file.name,
      quotationFileType: file.type || "application/pdf",
      quotationFileSize: file.size,
      quotationFileStored: true
    });
    order.history = [...(order.history || []), `Quotation PDF uploaded by ${currentUser.name}`];
    return true;
  } catch (error) {
    showExperienceMessage("Quotation upload failed", order.customerName || "Pre-sales", "Could not save the quotation PDF. Please try again.");
    return false;
  }
}

function protectedDocumentNumber(existing, key) {
  if (existing?.[key] && !hasAdminAccess()) return existing[key];
  if (!canEnterDocumentNumber(key)) return existing?.[key] || "";
  return elements.fields[key].value.trim();
}

function applyPendingAction(order, previousStage) {
  const previous = orders.find((item) => item.id === order.id);
  if (!pendingAction && hasAdminAccess() && previous) {
    if (previous.stage !== order.stage) {
      order.history.push(`Admin moved from ${stageLabel(previous.stage)} to ${stageLabel(order.stage)}`);
      activeStage = order.stage;
    }
    if (previous.assignedTo !== order.assignedTo) {
      const person = staff.find((item) => item.id === order.assignedTo);
      order.history.push(`Admin assigned to ${person ? person.name : "another staff"}`);
      if (person && isSalesStaff(person) && ["quotation", "salesOrder"].includes(order.stage)) {
        order.salesmanId = person.id;
        order.history.push(`Sales responsibility changed to ${person.name}`);
      }
    }
    return;
  }

  if (!pendingAction) return;

  const transition = {
    passQuotation: () => {
      order.stage = "salesOrder";
      order.assignedTo = currentUser.id;
      order.salesmanId = currentUser.id;
      order.history.push(`Quotation passed to sales order by ${currentUser.name}`);
    },
    cancelQuotation: () => {
      order.stage = "cancelled";
      order.assignedTo = currentUser.id;
      order.cancelReason ||= "Cancelled from quotation stage";
      order.history.push(`Quotation cancelled by ${currentUser.name}`);
    },
    returnToQuotation: () => {
      order.stage = "quotation";
      order.assignedTo = getAssigneeForStage("quotation", "suhal");
      order.history.push(`Returned to quotation by ${currentUser.name}`);
    },
    sendPurchase: () => {
      order.stage = "purchaseOrder";
      order.assignedTo = getAssigneeForDesignation(["Purchase Supervisor", "Purchase Accountant"], "muhammed");
      order.needsPurchase = true;
      order.history.push(`Purchase order requested by ${currentUser.name}`);
    },
    returnToSalesOrder: () => {
      order.stage = "salesOrder";
      order.assignedTo = getAssigneeForStage("salesOrder", "zakariya");
      order.history.push(`Returned to sales order by ${currentUser.name}`);
    },
    sendToPacking: () => {
      if (hasPendingLinkedOutsourcing(order)) {
        order.history.push(`Packing blocked because linked PO is still pending`);
        return;
      }
      order.stage = "packing";
      order.assignedTo = getAssigneeForDesignation(["Storekeeper"], "shibu");
      order.history.push(`Sales Order passed directly to Packing by ${currentUser.name}`);
    },
    sendToLogistics: () => {
      order.stage = "logisticsCheck";
      order.assignedTo = getAssigneeForDesignation(["Logistics Manager"], "salih");
      order.history.push(`Packing completed and sent to Logistics by ${currentUser.name}`);
    },
    returnToPacking: () => {
      order.stage = "packing";
      order.assignedTo = getAssigneeForDesignation(["Storekeeper"], "shibu");
      order.history.push(`Returned to Packing by ${currentUser.name}`);
    },
    logisticsReadyForBilling: () => {
      order.stage = "billing";
      order.assignedTo = getAssigneeForDesignation(["Billing Accountant"], "ahlam");
      order.history.push(`Items checked ready and passed to Billing by ${currentUser.name}`);
    },
    poReceived: () => {
      if (!canMoveLinkedOrderToPacking(order)) {
        order.history.push(`Packing blocked because linked PO is still pending`);
        return;
      }
      order.stage = "packing";
      order.assignedTo = getAssigneeForDesignation(["Storekeeper"], "shibu");
      order.history.push(`PO received and sent to Packing by ${currentUser.name}`);
    },
    returnToPurchase: () => {
      order.stage = "purchaseOrder";
      order.assignedTo = getAssigneeForDesignation(["Purchase Supervisor", "Purchase Accountant"], "muhammed");
      order.history.push(`Returned to purchase by ${currentUser.name}`);
    },
    returnFromBilling: () => {
      order.stage = "logisticsCheck";
      order.assignedTo = getAssigneeForDesignation(["Logistics Manager"], "salih");
      order.history.push(`Returned from billing for item check by ${currentUser.name}`);
    },
    invoiceDone: () => {
      order.stage = "delivery";
      order.assignedTo = order.deliveryDetails?.driverId || getAssigneeForDesignation(["Driver"], "abishek");
      order.history.push(`Invoice made by ${currentUser.name}; assigned to ${order.deliveryDetails?.driverName || "Driver"} using ${order.deliveryDetails?.vehicleNumber || "vehicle pending"}`);
    },
    returnFromDelivery: () => {
      order.stage = "billing";
      order.assignedTo = getAssigneeForDesignation(["Billing Accountant"], "ahlam");
      order.history.push(`Returned from Delivery to ${stageLabel(order.stage)} by ${currentUser.name}`);
    },
    completeOrder: () => {
      order.stage = "completed";
      order.assignedTo = currentUser.id;
      order.completedAt = new Date().toISOString();
      order.completedBy = currentUser.id;
      const collection = order.deliveryDetails?.collection;
      const collectionText = collection
        ? `; ${formatCollectionSummary(collection)} confirmed`
        : "";
      order.history.push(`Delivery completed by ${currentUser.name}${collectionText}`);
    },
    returnToDelivery: () => {
      order.stage = "delivery";
      order.assignedTo = getAssigneeForStage("delivery", "abishek");
      order.history.push(`Returned to delivery by ${currentUser.name}`);
    },
    reopenQuotation: () => {
      order.stage = "quotation";
      order.assignedTo = getAssigneeForStage("quotation", "suhal");
      order.cancelReason = "";
      order.history.push(`Cancelled quotation reopened by ${currentUser.name}`);
    },
    forward: () => {
      const person = staff.find((item) => item.id === order.assignedTo);
      order.history.push(`Forwarded to ${person ? person.name : "another staff"} by ${currentUser.name}`);
    }
  };

  transition[pendingAction]?.();
  if (previousStage !== order.stage) activeStage = order.stage;
  pendingAction = "";
}

function getAssigneeForStage(stageId, fallbackId) {
  return staff.find((person) => person.stage === stageId)?.id ||
    staff.find((person) => person.id === fallbackId)?.id || currentUser.id;
}

function getAssigneeForRole(role, fallbackId) {
  return staff.find((person) => person.role === role)?.id ||
    staff.find((person) => person.id === fallbackId)?.id || currentUser.id;
}

function getAssigneeForDesignation(designations, fallbackId) {
  return staff.find((person) => designations.includes(person.role))?.id ||
    staff.find((person) => person.id === fallbackId)?.id || currentUser.id;
}

function isSalesStaff(person) {
  return person?.role === "Salesman" || hasDepartmentAccess(person, "sales");
}

function isPurchaseStaff(person) {
  return ["Purchase Supervisor", "Purchase Accountant"].includes(person?.role) || hasDepartmentAccess(person, "purchase");
}

function isAccountsStaff(person) {
  const access = getPersonAccessText(person);
  return hasDepartmentAccess(person, "billing") ||
    access.includes("accountant") ||
    access.includes("accounts");
}

function canUseReports() {
  return canUseReportsForPerson(currentUser) || hasSavedMenuAccess(currentUser, "reports");
}

function canUseOfficialDocuments() {
  return canUseOfficialDocumentsForPerson(currentUser);
}

function canUseCreditCollection() {
  return canUseCreditCollectionForPerson(currentUser) || hasSavedMenuAccess(currentUser, "creditCollection");
}

function canVerifyCreditCollection() {
  return hasAdminAccess() || isAccountsStaff(currentUser);
}

function canUseReportsForPerson(person) {
  return Boolean(person?.admin) || isAccountsStaff(person);
}

function canUseOfficialDocumentsForPerson(person) {
  return Boolean(person?.admin) || isAccountsStaff(person);
}

function canUseCreditCollectionForPerson(person) {
  return Boolean(person?.admin) || isAccountsStaff(person) || isSalesStaff(person);
}

function toggleCancelReason() {
  const order = orders.find((item) => item.id === elements.fields.id.value);
  const selectedStage = elements.fields.currentStage?.value;
  const show = order?.stage === "cancelled" || selectedStage === "cancelled" || pendingAction === "cancelQuotation";
  elements.cancelReasonField.classList.toggle("is-visible", show);
}

function toggleAdminControls() {
  const admin = hasAdminAccess();
  elements.fields.currentStage.disabled = !admin;
  document.querySelector("#currentStageField").classList.toggle("is-visible", admin);
  elements.fields.assignedTo.disabled = false;
}

function hasAdminAccess() {
  return Boolean(currentUser?.admin);
}

function closeDialog() {
  pendingAction = "";
  pendingDeliveryAction = "";
  pendingDeliveryDetails = null;
  pendingCollection = null;
  pendingSalesOrderValue = null;
  pendingInvoiceValue = null;
  elements.dialog.close();
}

function cancelOrderFromDialog() {
  if (!hasAdminAccess()) {
    showExperienceMessage("Admin approval required", "Cancel blocked", "Only admin can cancel tickets.");
    return;
  }
  const id = elements.fields.id.value;
  if (!id) return;
  const order = orders.find((item) => item.id === id);
  if (!order) return;
  if (!elements.fields.cancelReason.value.trim()) {
    elements.cancelReasonField.classList.add("is-visible");
    elements.fields.cancelReason.focus();
    elements.fields.cancelReason.setCustomValidity("Enter the cancellation reason before cancelling this ticket.");
    elements.fields.cancelReason.reportValidity();
    elements.fields.cancelReason.setCustomValidity("");
    return;
  }
  const previousStage = order.stage;
  order.stage = "cancelled";
  order.assignedTo = currentUser.id;
  order.cancelReason = elements.fields.cancelReason.value.trim();
  order.cancelledAt = new Date().toISOString();
  order.cancelledBy = currentUser.id;
  order.history = [...(order.history || []), `Ticket cancelled by ${currentUser.name}: ${order.cancelReason}`];
  addEventLog("ticketCancelled", `Ticket cancelled: ${order.customerName}`, {
    ticketId: order.id,
    customer: order.customerName,
    quotationNo: order.quotationNo || "",
    salesOrderNo: order.salesOrderNo || "",
    fromStage: stageLabel(previousStage),
    reason: order.cancelReason,
    assignedTo: getStaffName(order.assignedTo)
  });
  persistOrders();
  closeDialog();
  render();
  showExperienceMessage("Ticket cancelled", order.customerName, "The ticket is retained in Cancelled for admin review.");
}

function createOrderId() {
  const largest = orders
    .map((order) => Number(order.id.replace("ORD-", "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `ORD-${largest + 1}`;
}

function createDocumentNumber(prefix) {
  const largest = orders
    .flatMap((order) => [order.quotationNo, order.salesOrderNo, order.purchaseOrderNo, order.invoiceNo])
    .filter((value) => value && value.startsWith(`${prefix}-`))
    .map((value) => Number(value.replace(`${prefix}-`, "")))
    .filter(Boolean)
    .reduce((max, value) => Math.max(max, value), 1000);
  return `${prefix}-${largest + 1}`;
}

function stageLabel(stageId) {
  return stages.find((stage) => stage.id === stageId)?.label || "Work order";
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
    new Date(year, month - 1, day)
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(value) || 0);
}

function formatCollectionSummary(collection) {
  if (!collection) return "";
  const parts = [];
  const cashAmount = Number(collection.cashAmount ?? (collection.mode === "Cash" ? collection.amount : 0));
  const bankAmount = Number(collection.bankAmount ?? (["Bank", "Cheque"].includes(collection.mode) ? collection.amount : 0));
  const creditAmount = Number(collection.creditAmount || 0);
  if (cashAmount > 0) parts.push(`Cash ${formatCurrency(cashAmount)}`);
  if (bankAmount > 0) parts.push(`Bank/Cheque ${formatCurrency(bankAmount)}`);
  if (creditAmount > 0) parts.push(`Credit ${formatCurrency(creditAmount)}`);
  return parts.join(" + ") || `${collection.mode || "Collection"} ${formatCurrency(collection.amount)}`;
}

async function saveServerFile(bucket, id, file) {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch(`/api/files/${bucket}/${encodeURIComponent(id)}`, { method: "PUT", body });
  if (!response.ok) throw new Error((await response.json()).detail || "File upload failed");
}

async function getServerFile(bucket, id) {
  const response = await fetch(`/api/files/${bucket}/${encodeURIComponent(id)}`);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error("File download failed");
  const file = await response.blob();
  const disposition = response.headers.get("Content-Disposition") || "";
  const fileName = disposition.match(/filename="([^"]+)"/)?.[1] || "attachment";
  return { id, file, fileName, fileType: file.type };
}

async function deleteServerFile(bucket, id) {
  await fetch(`/api/files/${bucket}/${encodeURIComponent(id)}`, { method: "DELETE" });
}

saveCatalogueFile = (id, file) => saveServerFile("catalogue", id, file);
getCatalogueFile = (id) => getServerFile("catalogue", id);
deleteCatalogueFile = (id) => deleteServerFile("catalogue", id);
saveProcurementFile = (id, file) => saveServerFile("procurement", id, file);
getProcurementFile = (id) => getServerFile("procurement", id);
saveSalesInvoiceFile = (id, file) => saveServerFile("sales-invoice", id, file);
getSalesInvoiceFile = (id) => getServerFile("sales-invoice", id);
saveLedgerFile = (id, file) => saveServerFile("ledger", id, file);
getLedgerFile = (id) => getServerFile("ledger", id);
saveOfficialDocumentFile = (id, file) => saveServerFile("official-document", id, file);
getOfficialDocumentFile = (id) => getServerFile("official-document", id);
saveUpcomingProjectFile = (id, file) => saveServerFile("upcoming-project", id, file);
getUpcomingProjectFile = (id) => getServerFile("upcoming-project", id);
saveComplaintFile = (id, file) => saveServerFile("complaint", id, file);
getComplaintFile = (id) => getServerFile("complaint", id);

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}



