export const generateMockPatients = () => {
  const firstNames = ['John', 'Emma', 'Michael', 'Sophia', 'William', 'Olivia', 'James', 'Ava', 'Robert', 'Isabella', 'David', 'Mia', 'Richard', 'Charlotte', 'Joseph', 'Amelia', 'Thomas', 'Harper', 'Charles', 'Evelyn'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  
  const diagnoses = [
    'Hypertension', 'Type 2 Diabetes', 'Coronary Artery Disease', 'Asthma', 'COPD',
    'Arthritis', 'Migraine', 'Depression', 'Anxiety Disorder', 'Pneumonia',
    'Gastroesophageal Reflux', 'Chronic Kidney Disease', 'Hyperlipidemia', 'Atrial Fibrillation',
    'Heart Failure', 'Stroke Recovery', 'Cancer Follow-up', 'Thyroid Disorder', 'Anemia', 'Osteoporosis'
  ];
  
  const doctors = [
    'Dr. Sarah Johnson', 'Dr. Michael Chen', 'Dr. Emily Williams', 'Dr. James Anderson',
    'Dr. Maria Garcia', 'Dr. Robert Taylor', 'Dr. Lisa Martinez', 'Dr. David Brown'
  ];
  
  const departments = ['Cardiology', 'Internal Medicine', 'Endocrinology', 'Pulmonology', 'Orthopedics', 'Neurology', 'Oncology'];
  
  const statuses = ['Active', 'Critical', 'Recovering', 'Admitted', 'ICU', 'Discharged', 'Follow-Up Pending'];
  const riskLevels = ['Low', 'Medium', 'High', 'Emergency'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const genders = ['Male', 'Female'];
  
  const insuranceProviders = ['Blue Cross', 'Aetna', 'United Health', 'Cigna', 'Medicare', 'Medicaid', 'Self-Pay'];
  const billingStatuses = ['Paid', 'Pending', 'Overdue', 'Partially Paid', 'Insurance Claim'];

  const patients = [];
  
  for (let i = 1; i <= 120; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const age = 18 + Math.floor(Math.random() * 70);
    const gender = genders[Math.floor(Math.random() * genders.length)];
    
    const avatarGender = gender === 'Male' ? 'men' : 'women';
    const avatarNum = Math.floor(Math.random() * 99);
    
    patients.push({
      id: `PAT${String(i).padStart(4, '0')}`,
      uhid: `UHID${String(10000 + i).padStart(6, '0')}`,
      mrn: `MRN${String(20000 + i).padStart(6, '0')}`,
      name: `${firstName} ${lastName}`,
      age,
      gender,
      bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
      phone: `+1 (555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      avatar: `https://randomuser.me/api/portraits/${avatarGender}/${avatarNum}.jpg`,
      diagnosis: diagnoses[Math.floor(Math.random() * diagnoses.length)],
      doctor: doctors[Math.floor(Math.random() * doctors.length)],
      department: departments[Math.floor(Math.random() * departments.length)],
      lastVisit: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      nextAppointment: Math.random() > 0.3 ? new Date(Date.now() + Math.floor(Math.random() * 60) * 24 * 60 * 60 * 1000).toLocaleDateString() : 'Not Scheduled',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      riskLevel: riskLevels[Math.floor(Math.random() * riskLevels.length)],
      insurance: insuranceProviders[Math.floor(Math.random() * insuranceProviders.length)],
      billingStatus: billingStatuses[Math.floor(Math.random() * billingStatuses.length)],
      admissionDate: Math.random() > 0.7 ? new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toLocaleDateString() : null,
      roomNumber: Math.random() > 0.7 ? `${Math.floor(Math.random() * 5) + 1}${String(Math.floor(Math.random() * 20) + 1).padStart(2, '0')}` : null,
      allergies: Math.random() > 0.5 ? ['Penicillin', 'Peanuts'][Math.floor(Math.random() * 2)] : 'None',
      chronicConditions: Math.random() > 0.6 ? ['Diabetes', 'Hypertension'][Math.floor(Math.random() * 2)] : 'None',
      lastLabReport: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      pendingLabReports: Math.floor(Math.random() * 3),
      vitals: {
        bp: `${100 + Math.floor(Math.random() * 40)}/${60 + Math.floor(Math.random() * 30)}`,
        heartRate: 60 + Math.floor(Math.random() * 40),
        temperature: (36 + Math.random() * 2).toFixed(1),
        oxygen: 95 + Math.floor(Math.random() * 5),
        sugar: 80 + Math.floor(Math.random() * 60),
      },
    });
  }
  
  return patients;
};