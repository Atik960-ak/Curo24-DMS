
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
};

export const formatTime = (timeString) => {
  if (!timeString) return 'N/A';
  // Attempt to parse if it's an ISO string or just a time string
  try {
    const d = new Date(`1970-01-01T${timeString}`);
    if (isNaN(d.getTime())) {
      const d2 = new Date(timeString);
      return d2.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  } catch {
    return timeString;
  }
};

export const formatCurrency = (amount) => {
  if (amount == null) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD'
  }).format(amount);
};

export const formatVitals = (value, unit) => {
  return value && unit ? `${value} ${unit}` : 'N/A';
};

export const calculateAge = (dob) => {
  if (!dob) return 0;
  const diffMs = Date.now() - new Date(dob).getTime();
  const ageDt = new Date(diffMs);
  return Math.abs(ageDt.getUTCFullYear() - 1970);
};

export const getStatusColor = (status) => {
  const colors = {
    'Active': 'bg-success/10 text-success border-success/20',
    'Admitted': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'Critical': 'bg-destructive/10 text-destructive border-destructive/20',
    'Recovering': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    'Follow-Up Required': 'bg-warning/10 text-warning border-warning/20',
    'Discharged': 'bg-muted text-muted-foreground border-border',
  };
  return colors[status] || 'bg-primary/10 text-primary border-primary/20';
};

export const getRiskLevelColor = (level) => {
  const colors = {
    'Low': 'text-success',
    'Medium': 'text-warning',
    'High': 'text-destructive',
    'Emergency': 'text-destructive font-bold animate-pulse',
  };
  return colors[level] || 'text-foreground';
};

export const getAlertLevelColor = (level) => {
  const colors = {
    'Critical': 'bg-destructive/20 text-destructive border-destructive/30',
    'Warning': 'bg-warning/20 text-warning border-warning/30',
    'Info': 'bg-blue-500/20 text-blue-500 border-blue-500/30',
  };
  return colors[level] || 'bg-muted text-muted-foreground';
};

export const generatePDF = (type, data) => {
  console.log(`Generating ${type} PDF for:`, data);
  // Simulated PDF generation
  return true;
};
