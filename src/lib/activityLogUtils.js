
export const createActivityEntry = (action, oldValue, newValue, userName, userRole, reason = '') => {
  return {
    id: `ACT-${Date.now()}`,
    action,
    oldValue,
    newValue,
    userName,
    userRole,
    reason,
    timestamp: new Date().toISOString()
  };
};

export const saveActivityLog = (patientId, entry) => {
  const logs = JSON.parse(localStorage.getItem(`activity_log_${patientId}`) || '[]');
  logs.unshift(entry);
  localStorage.setItem(`activity_log_${patientId}`, JSON.stringify(logs));
};

export const getActivityLog = (patientId) => {
  return JSON.parse(localStorage.getItem(`activity_log_${patientId}`) || '[]');
};
