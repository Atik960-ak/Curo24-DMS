
export const exportPatientsToCSV = (patients) => {
  if (!patients || !patients.length) return;

  const headers = [
    'Patient Name',
    'UHID',
    'Age',
    'Gender',
    'Blood Type',
    'Diagnosis',
    'Status',
    'Risk Level',
    'Last Visit',
    'Assigned Doctor'
  ];

  const csvRows = [
    headers.join(','),
    ...patients.map(p => {
      return [
        `"${p.name || ''}"`,
        `"${p.uhid || ''}"`,
        `"${p.age || ''}"`,
        `"${p.gender || ''}"`,
        `"${p.bloodGroup || ''}"`,
        `"${p.diagnosis || ''}"`,
        `"${p.status || ''}"`,
        `"${p.riskLevel || ''}"`,
        `"${p.lastVisit || ''}"`,
        `"${p.doctor || p.assignedDoctor || ''}"`
      ].join(',');
    })
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  const date = new Date().toISOString().split('T')[0];
  link.setAttribute('href', url);
  link.setAttribute('download', `patients_${date}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
