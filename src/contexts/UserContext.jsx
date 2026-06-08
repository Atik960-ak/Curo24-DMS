import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Role definitions with permissions
export const ROLES = {
  ADMIN: 'Admin',
  DOCTOR: 'Doctor',
  RECEPTIONIST: 'Receptionist',
  NURSE: 'Nurse',
  LAB_TECHNICIAN: 'Lab Technician',
  PHARMACIST: 'Pharmacist',
};

export const PERMISSIONS = {
  // Patient Management
  VIEW_PATIENTS: 'view_patients',
  ADD_PATIENT: 'add_patient',
  EDIT_PATIENT: 'edit_patient',
  DELETE_PATIENT: 'delete_patient',
  
  // EMR/EHR
  VIEW_EMR: 'view_emr',
  EDIT_EMR: 'edit_emr',
  
  // Appointments
  VIEW_APPOINTMENTS: 'view_appointments',
  CREATE_APPOINTMENT: 'create_appointment',
  EDIT_APPOINTMENT: 'edit_appointment',
  CANCEL_APPOINTMENT: 'cancel_appointment',
  
  // Prescriptions
  VIEW_PRESCRIPTIONS: 'view_prescriptions',
  CREATE_PRESCRIPTION: 'create_prescription',
  
  // Lab
  VIEW_LAB_REPORTS: 'view_lab_reports',
  UPLOAD_LAB_REPORTS: 'upload_lab_reports',
  EDIT_LAB_REPORTS: 'edit_lab_reports',
  
  // Billing
  VIEW_BILLING: 'view_billing',
  CREATE_INVOICE: 'create_invoice',
  PROCESS_PAYMENT: 'process_payment',
  
  // Pharmacy
  VIEW_PHARMACY: 'view_pharmacy',
  DISPENSE_MEDICINE: 'dispense_medicine',
  
  // Staff
  VIEW_STAFF: 'view_staff',
  MANAGE_STAFF: 'manage_staff',
  
  // Analytics
  VIEW_ANALYTICS: 'view_analytics',
  
  // Settings
  MANAGE_SETTINGS: 'manage_settings',
};

const rolePermissions = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
  [ROLES.DOCTOR]: [
    PERMISSIONS.VIEW_PATIENTS,
    PERMISSIONS.EDIT_PATIENT,
    PERMISSIONS.VIEW_EMR,
    PERMISSIONS.EDIT_EMR,
    PERMISSIONS.VIEW_APPOINTMENTS,
    PERMISSIONS.CREATE_APPOINTMENT,
    PERMISSIONS.EDIT_APPOINTMENT,
    PERMISSIONS.VIEW_PRESCRIPTIONS,
    PERMISSIONS.CREATE_PRESCRIPTION,
    PERMISSIONS.VIEW_LAB_REPORTS,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.VIEW_ANALYTICS,
  ],
  [ROLES.RECEPTIONIST]: [
    PERMISSIONS.VIEW_PATIENTS,
    PERMISSIONS.ADD_PATIENT,
    PERMISSIONS.EDIT_PATIENT,
    PERMISSIONS.VIEW_APPOINTMENTS,
    PERMISSIONS.CREATE_APPOINTMENT,
    PERMISSIONS.EDIT_APPOINTMENT,
    PERMISSIONS.CANCEL_APPOINTMENT,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.CREATE_INVOICE,
    PERMISSIONS.PROCESS_PAYMENT,
  ],
  [ROLES.NURSE]: [
    PERMISSIONS.VIEW_PATIENTS,
    PERMISSIONS.VIEW_EMR,
    PERMISSIONS.EDIT_EMR,
    PERMISSIONS.VIEW_APPOINTMENTS,
    PERMISSIONS.VIEW_PRESCRIPTIONS,
    PERMISSIONS.VIEW_LAB_REPORTS,
  ],
  [ROLES.LAB_TECHNICIAN]: [
    PERMISSIONS.VIEW_PATIENTS,
    PERMISSIONS.VIEW_LAB_REPORTS,
    PERMISSIONS.UPLOAD_LAB_REPORTS,
    PERMISSIONS.EDIT_LAB_REPORTS,
  ],
  [ROLES.PHARMACIST]: [
    PERMISSIONS.VIEW_PATIENTS,
    PERMISSIONS.VIEW_PRESCRIPTIONS,
    PERMISSIONS.VIEW_PHARMACY,
    PERMISSIONS.DISPENSE_MEDICINE,
  ],
};

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('curo24_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      // Default user for demo
      const defaultUser = {
        id: 'USR001',
        name: 'Dr. Sarah Johnson',
        role: ROLES.DOCTOR,
        email: 'sarah.johnson@curo24.com',
        specialty: 'Cardiology',
        department: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        phone: '+1 (555) 123-4567',
        license: 'MD123456',
        experience: '12 years',
      };
      setCurrentUser(defaultUser);
      localStorage.setItem('curo24_user', JSON.stringify(defaultUser));
    }

    // Load theme
    const savedTheme = localStorage.getItem('curo24_theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const switchRole = (newRole) => {
    if (Object.values(ROLES).includes(newRole)) {
      const updatedUser = { ...currentUser, role: newRole };
      setCurrentUser(updatedUser);
      localStorage.setItem('curo24_user', JSON.stringify(updatedUser));
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('curo24_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const hasPermission = (permission) => {
    if (!currentUser) return false;
    const permissions = rolePermissions[currentUser.role] || [];
    return permissions.includes(permission);
  };

  const hasAnyPermission = (permissions) => {
    return permissions.some(permission => hasPermission(permission));
  };

  const hasAllPermissions = (permissions) => {
    return permissions.every(permission => hasPermission(permission));
  };

  const value = {
    currentUser,
    setCurrentUser,
    switchRole,
    theme,
    toggleTheme,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};