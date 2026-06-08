
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import PatientAnalyticsCards from '@/components/healthcare/PatientAnalyticsCards';
import AppointmentsTodayModal from '@/components/healthcare/AppointmentsTodayModal';
import { usePatientFilter } from '@/contexts/PatientFilterContext';

const DashboardPage = ({ showToast, setActiveModule }) => {
  const { setFilter } = usePatientFilter();
  const [patients, setPatients] = useState([]);
  const [isAppointmentsModalOpen, setIsAppointmentsModalOpen] = useState(false);

  useEffect(() => {
    // Load local patients data to feed real-time metrics to cards
    const local = JSON.parse(localStorage.getItem('curo24_patients') || '[]');
    setPatients(local);
  }, []);

  const { activeCard } = usePatientFilter();

  useEffect(() => {
    // Navigate to patients page if a card is selected (excluding "appointments" modal and "all")
    if (activeCard && activeCard !== 'all' && activeCard !== 'appointments') {
      setActiveModule('patients');
    }
  }, [activeCard, setActiveModule]);

  return (
    <>
      <Helmet>
        <title>Dashboard - CURO24 DMS</title>
        <meta name="description" content="CURO24 DMS Dashboard - Healthcare management overview with analytics and insights." />
      </Helmet>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">
            Real-time insights and operational metrics. Click on any metric card to filter patient records.
          </p>
        </div>

        {/* Integrated Component providing Total Patients, Active, Critical, New Reg, Appointments, Pending Labs, Admissions, Discharges */}
        <PatientAnalyticsCards 
          patients={patients} 
          onAppointmentsClick={() => setIsAppointmentsModalOpen(true)}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="bg-card border border-border rounded-xl p-6 min-h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">Revenue charts coming soon.</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 min-h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">Patient flow charts coming soon.</p>
          </div>
        </div>
      </div>

      <AppointmentsTodayModal 
        isOpen={isAppointmentsModalOpen} 
        onClose={() => setIsAppointmentsModalOpen(false)}
        onCheckIn={(apt) => {
           // Handles Check-in logic, could also emit to global context if needed
        }}
      />
    </>
  );
};

export default DashboardPage;
