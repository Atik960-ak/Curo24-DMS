
export const canEditDiagnosis = (role) => ['Admin', 'Doctor'].includes(role);
export const canEditRiskLevel = (role) => ['Admin', 'Doctor', 'Nurse'].includes(role);
export const canEditStatus = (role) => ['Admin', 'Doctor', 'Receptionist', 'Nurse'].includes(role);
export const canEditBloodType = (role) => ['Admin', 'Doctor', 'Nurse', 'Lab Technician'].includes(role);
export const canEditGender = (role) => ['Admin', 'Doctor', 'Receptionist', 'Nurse'].includes(role);
export const canEditDOB = (role) => ['Admin', 'Doctor', 'Receptionist', 'Nurse'].includes(role);
