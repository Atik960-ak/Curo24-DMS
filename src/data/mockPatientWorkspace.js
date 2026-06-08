
export const getPatientWorkspaceData = (id) => ({
  id: id || "PAT0001",
  uhid: "UHID10001",
  status: "Admitted",
  riskLevel: "High",
  assignedDoctor: "Dr. Sarah Johnson",
  outstandingBalance: 1250.00,
  lastVisit: "2026-05-28",
  personal: {
    firstName: "John", lastName: "Doe", dob: "1985-06-15", age: 40,
    gender: "Male", bloodGroup: "O+", maritalStatus: "Married", occupation: "Software Engineer"
  },
  contact: {
    mobile: "+1 (555) 123-4567", email: "john.doe@example.com",
    address: "123 Main St, Apt 4B", city: "New York", state: "NY"
  },
  emergency: { name: "Jane Doe", relation: "Spouse", phone: "+1 (555) 111-2222" },
  insurance: { provider: "Blue Cross", policyNumber: "POL123456", coverageStatus: "Active", pendingAmount: 500 },
  summary: { totalVisits: 15, activePrescriptions: 3, openLabOrders: 2, activeTreatments: 1 }
});

export const getAppointments = () => [
  { id: 1, doctor: "Dr. Sarah Johnson", dept: "Cardiology", date: "2026-06-15", time: "10:00 AM", type: "Follow-Up", status: "Scheduled", notes: "Regular BP check." },
  { id: 2, doctor: "Dr. Michael Chen", dept: "Internal Medicine", date: "2026-05-28", time: "02:30 PM", type: "In-Person", status: "Completed", notes: "Patient complained of chest pain." },
  { id: 3, doctor: "Dr. Sarah Johnson", dept: "Cardiology", date: "2026-04-10", time: "11:00 AM", type: "Teleconsultation", status: "Cancelled", notes: "Patient rescheduled." },
  { id: 4, doctor: "Dr. Emily Williams", dept: "Neurology", date: "2026-03-05", time: "09:15 AM", type: "In-Person", status: "Missed", notes: "No show." }
];

export const getPrescriptions = () => [
  { id: 1, medicine: "Lisinopril", strength: "10mg", route: "Oral", dosage: "1 tablet", frequency: "1x Daily", duration: "30 Days", doctor: "Dr. Johnson", date: "2026-05-28", status: "Active" },
  { id: 2, medicine: "Metformin", strength: "500mg", route: "Oral", dosage: "1 tablet", frequency: "2x Daily", duration: "60 Days", doctor: "Dr. Chen", date: "2026-05-28", status: "Active" },
  { id: 3, medicine: "Amoxicillin", strength: "250mg", route: "Oral", dosage: "1 capsule", frequency: "3x Daily", duration: "7 Days", doctor: "Dr. Johnson", date: "2026-01-15", status: "Completed" },
  { id: 4, medicine: "Ibuprofen", strength: "400mg", route: "Oral", dosage: "1 tablet", frequency: "As needed", duration: "5 Days", doctor: "Dr. Chen", date: "2025-11-10", status: "Expired" }
];

export const getLabReports = () => [
  { id: 1, test: "Complete Blood Count", code: "CBC-01", date: "2026-06-01", collectionDate: "2026-06-01", status: "Completed", result: "Normal", doctor: "Dr. Johnson", isCritical: false, isAbnormal: false },
  { id: 2, test: "Lipid Panel", code: "LIP-02", date: "2026-06-05", collectionDate: "2026-06-05", status: "Processing", result: "Pending", doctor: "Dr. Chen", isCritical: false, isAbnormal: false },
  { id: 3, test: "HbA1c", code: "HBA-03", date: "2026-06-08", collectionDate: null, status: "Ordered", result: "Pending", doctor: "Dr. Chen", isCritical: false, isAbnormal: false },
  { id: 4, test: "Troponin", code: "TRO-04", date: "2026-05-28", collectionDate: "2026-05-28", status: "Reviewed", result: "Elevated", doctor: "Dr. Johnson", isCritical: true, isAbnormal: true }
];

export const getClinicalNotes = () => [
  { id: 1, date: "2026-05-28", doctor: "Dr. Johnson", type: "Progress Note", subjective: "Patient reports feeling better. Occasional mild chest tightness.", objective: "BP 130/85, HR 78. Clear lungs.", assessment: "Hypertension stable. Mild angina.", plan: "Continue current meds. Follow up in 2 weeks." },
  { id: 2, date: "2026-04-10", doctor: "Dr. Chen", type: "Initial Consultation", subjective: "Patient presented with mild hypertension and elevated blood sugar.", objective: "BP 145/90, HR 82. Weight 85kg.", assessment: "New onset Type 2 Diabetes.", plan: "Ordered labs. Started Metformin." }
];

export const getFollowUps = () => [
  { id: 1, date: "2026-06-15", purpose: "BP Check", doctor: "Dr. Johnson", status: "Scheduled", notes: "Check response to Lisinopril." },
  { id: 2, date: "2026-06-01", purpose: "Post-discharge review", doctor: "Dr. Chen", status: "Due", notes: "Overdue by 7 days." },
  { id: 3, date: "2026-05-15", purpose: "Lab Review", doctor: "Dr. Chen", status: "Completed", notes: "Reviewed HbA1c." }
];

export const getActivityTimeline = () => [
  { id: 1, type: "appointment", date: "2026-06-08T09:00:00", description: "Appointment scheduled for Jun 15", staff: "Receptionist A." },
  { id: 2, type: "lab", date: "2026-06-05T14:30:00", description: "Lipid Panel sample collected", staff: "Lab Tech M." },
  { id: 3, type: "payment", date: "2026-06-01T11:20:00", description: "Payment received for INV-2026-001 ($250)", staff: "Billing Dept" },
  { id: 4, type: "admission", date: "2026-05-30T08:00:00", description: "Patient admitted to Room 402", staff: "Dr. Johnson" },
  { id: 5, type: "prescription", date: "2026-05-28T15:45:00", description: "New prescription generated: Lisinopril", staff: "Dr. Johnson" },
  { id: 6, type: "consultation", date: "2026-05-28T14:30:00", description: "In-Person Consultation completed", staff: "Dr. Chen" }
];

export const getVitals = () => ({
  bp: "140/90", bpTrend: "up",
  heartRate: 88, hrTrend: "stable",
  temperature: 98.6, tempTrend: "stable",
  oxygen: 97, oxTrend: "down",
  weight: 85, weightTrend: "down",
  height: 175,
  bloodSugar: 110, sugarTrend: "stable"
});

export const getMedicalAlerts = () => [
  { id: 1, type: "Allergy", value: "Penicillin", level: "Critical" },
  { id: 2, type: "Condition", value: "Type 2 Diabetes", level: "Warning" },
  { id: 3, type: "Condition", value: "Hypertension", level: "Warning" },
  { id: 4, type: "Info", value: "Family history of heart disease", level: "Info" }
];
