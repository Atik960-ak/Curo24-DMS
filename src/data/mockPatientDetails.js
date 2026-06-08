export const getPatientDetails = (id) => {
  return {
    id: id || "PAT0001",
    uhid: "UHID10001",
    personal: {
      firstName: "John",
      lastName: "Doe",
      dob: "1985-06-15",
      age: 38,
      gender: "Male",
      bloodGroup: "O+",
      maritalStatus: "Married",
      occupation: "Software Engineer"
    },
    contact: {
      mobile: "+1 (555) 123-4567",
      alternateMobile: "+1 (555) 987-6543",
      email: "john.doe@example.com",
      address: "123 Main St, Apt 4B",
      city: "New York",
      state: "NY",
      country: "USA",
      postalCode: "10001"
    },
    emergency: {
      name: "Jane Doe",
      relation: "Spouse",
      phone: "+1 (555) 111-2222",
      alternatePhone: ""
    },
    identification: {
      aadhaar: "1234-5678-9012",
      pan: "ABCDE1234F",
      passport: "A1234567",
      nationalId: "NID987654321"
    },
    insurance: {
      provider: "Blue Cross Blue Shield",
      policyNumber: "POL123456789",
      coverageAmount: "500,000",
      expiryDate: "2027-12-31",
      status: "Active"
    },
    alerts: [
      { type: "allergy", value: "Penicillin", severity: "high" },
      { type: "allergy", value: "Peanuts", severity: "high" },
      { type: "condition", value: "Hypertension", severity: "medium" },
      { type: "condition", value: "Type 2 Diabetes", severity: "medium" }
    ],
    vitals: {
      bp: "120/80",
      pulse: 72,
      temperature: "98.6",
      weight: "75",
      height: "175",
      bmi: "24.5",
      respRate: 16,
      oxygen: 98,
      trends: {
        bp: [125, 122, 120, 118, 120],
        pulse: [75, 74, 72, 70, 72]
      }
    },
    timeline: [
      { id: 1, type: "appointment", date: "2026-05-28", description: "Follow-up consultation with Dr. Smith" },
      { id: 2, type: "lab", date: "2026-05-25", description: "Complete Blood Count uploaded" },
      { id: 3, type: "prescription", date: "2026-05-15", description: "New prescription for Lisinopril" },
      { id: 4, type: "payment", date: "2026-05-15", description: "Payment received for consultation" }
    ],
    summary: {
      totalVisits: 12,
      lastVisit: "2026-05-28",
      nextAppointment: "2026-06-15",
      activePrescriptions: 2,
      openBills: 0,
      outstandingBalance: "$0.00"
    }
  };
};

export const getMockDocuments = () => [
  { id: 1, name: "Aadhaar_Card.pdf", category: "Aadhaar", date: "2026-01-10", size: "1.2 MB", uploader: "System" },
  { id: 2, name: "CBC_Report_May.pdf", category: "Lab Reports", date: "2026-05-25", size: "2.5 MB", uploader: "Lab Tech" },
  { id: 3, name: "Prescription_May15.pdf", category: "Prescriptions", date: "2026-05-15", size: "0.8 MB", uploader: "Dr. Smith" }
];