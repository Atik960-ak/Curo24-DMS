
import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Minus, Users, Activity, AlertCircle, UserPlus, Calendar, FileText, Bed, LogOut, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { usePatientFilter } from '@/contexts/PatientFilterContext';
import { Button } from '@/components/ui/button';

const PatientAnalyticsCard = ({ 
  icon: Icon, title, value, trend, trendValue, color = 'blue', sparklineData = [], filterType, isActive, onClick 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-destructive';
    return 'text-muted-foreground';
  };

  const themeColors = {
    blue: { stroke: '#3b82f6', fill: '#3b82f6', icon: 'text-blue-500 bg-blue-500/10 border-blue-500/20' },
    green: { stroke: '#10b981', fill: '#10b981', icon: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
    red: { stroke: '#ef4444', fill: '#ef4444', icon: 'text-red-500 bg-red-500/10 border-red-500/20' },
    yellow: { stroke: '#eab308', fill: '#eab308', icon: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20' },
    purple: { stroke: '#a855f7', fill: '#a855f7', icon: 'text-purple-500 bg-purple-500/10 border-purple-500/20' },
    cyan: { stroke: '#06b6d4', fill: '#06b6d4', icon: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20' },
  };

  const currentTheme = themeColors[color] || themeColors.blue;
  const chartData = sparklineData.map((val, idx) => typeof val === 'number' ? { value: val, index: idx } : val);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(filterType)}
      className={`bg-card border rounded-xl p-5 cursor-pointer flex flex-col justify-between h-full shadow-sm transition-all duration-200
        ${isActive ? `ring-2 ring-primary border-primary bg-primary/5 shadow-md` : `border-border hover:shadow-md hover:border-primary/50`}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2.5 rounded-lg border ${currentTheme.icon}`}>
          <Icon className="w-5 h-5" />
        </div>
        
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getTrendColor()} bg-muted border border-border`}>
          {getTrendIcon()}
          <span>{trendValue}</span>
        </div>
      </div>
      
      <div className="space-y-1 mb-4 relative z-10">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-3xl font-bold text-foreground">{value}</p>
      </div>
      
      {chartData.length > 0 && (
        <div className="h-12 w-full mt-auto -mx-1 opacity-70">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gradient-${color}-${title.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={currentTheme.fill} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={currentTheme.fill} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke={currentTheme.stroke} strokeWidth={2} fillOpacity={1} fill={`url(#gradient-${color}-${title.replace(/\s/g, '')})`} isAnimationActive={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
};

const PatientAnalyticsCards = ({ patients = [], onAppointmentsClick }) => {
  const { activeCard, setActiveCard, clearFilter } = usePatientFilter();

  const handleCardClick = (filterType) => {
    if (filterType === 'appointments' && onAppointmentsClick) {
      onAppointmentsClick();
      return; // Do not set activeCard for appointments modal unless desired
    }
    
    if (filterType === 'all') {
      clearFilter();
      return;
    }

    if (activeCard === filterType) {
      setActiveCard(null); // Toggle off
    } else {
      setActiveCard(filterType);
    }
  };

  // Calculate real metrics from patients array
  const metrics = useMemo(() => {
    const total = patients.length || 0;
    const active = patients.filter(p => ['Active', 'Recovering', 'In Consultation'].includes(p.status)).length || 0;
    const critical = patients.filter(p => ['Critical', 'Emergency', 'ICU'].includes(p.status) || p.riskLevel === 'Emergency').length || 0;
    const admitted = patients.filter(p => p.status === 'Admitted').length || 0;
    const discharged = patients.filter(p => p.status === 'Discharged').length || 0;
    const pendingLabs = patients.filter(p => p.pendingLabReports > 0).length || 0;
    
    return {
      total, 
      active, 
      critical, 
      admitted, 
      discharged,
      newReg: Math.min(20, Math.floor(total * 0.15)), // Mocked new registrations based on total
      appointments: 4, // From mock AppointmentsTodayModal data
      pendingLabs
    };
  }, [patients]);

  const cards = [
    { icon: Users, title: 'Total Patients', value: metrics.total.toLocaleString(), trend: 'up', trendValue: '+12%', color: 'blue', sparklineData: [40, 45, 42, 50, 48, 55, 60, 65], filterType: 'all' },
    { icon: Activity, title: 'Active Patients', value: metrics.active.toLocaleString(), trend: 'up', trendValue: '+8%', color: 'green', sparklineData: [30, 35, 32, 40, 42, 48, 50, 52], filterType: 'active' },
    { icon: AlertCircle, title: 'Critical Patients', value: metrics.critical.toLocaleString(), trend: 'down', trendValue: '-2%', color: 'red', sparklineData: [35, 30, 32, 28, 25, 27, 24, 23], filterType: 'critical' },
    { icon: UserPlus, title: 'New Registrations', value: metrics.newReg.toLocaleString(), trend: 'up', trendValue: '+5%', color: 'purple', sparklineData: [10, 15, 12, 18, 20, 18, 22, 25], filterType: 'new' },
    { icon: Calendar, title: 'Appointments Today', value: metrics.appointments.toLocaleString(), trend: 'up', trendValue: '+15%', color: 'cyan', sparklineData: [20, 25, 28, 35, 38, 40, 42, 45], filterType: 'appointments' },
    { icon: FileText, title: 'Pending Lab Reports', value: metrics.pendingLabs.toLocaleString(), trend: 'down', trendValue: '-3%', color: 'yellow', sparklineData: [45, 42, 44, 40, 38, 35, 36, 34], filterType: 'labs' },
    { icon: Bed, title: 'Admissions', value: metrics.admitted.toLocaleString(), trend: 'up', trendValue: '+4%', color: 'blue', sparklineData: [5, 8, 7, 10, 9, 11, 10, 12], filterType: 'admitted' },
    { icon: LogOut, title: 'Discharges', value: metrics.discharged.toLocaleString(), trend: 'up', trendValue: '+1%', color: 'green', sparklineData: [2, 4, 3, 5, 4, 6, 7, 8], filterType: 'discharged' },
  ];

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {activeCard && activeCard !== 'all' && activeCard !== 'appointments' && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }} 
            className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-lg shadow-sm"
          >
            <span className="font-semibold text-sm">
              Filtered by: {cards.find(c => c.filterType === activeCard)?.title}
            </span>
            <Button variant="ghost" size="sm" onClick={clearFilter} className="h-7 px-3 ml-auto text-primary hover:text-primary-foreground hover:bg-primary transition-colors">
              <X className="w-4 h-4 mr-1"/> Clear Filter
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((data, index) => (
          <motion.div key={data.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
            <PatientAnalyticsCard 
              {...data} 
              isActive={activeCard === data.filterType}
              onClick={handleCardClick} 
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PatientAnalyticsCards;
