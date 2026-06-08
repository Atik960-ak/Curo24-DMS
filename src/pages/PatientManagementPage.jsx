
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { UserPlus, Download } from 'lucide-react';
import PatientTable from '@/components/healthcare/PatientTable';
import PatientAnalyticsCards from '@/components/healthcare/PatientAnalyticsCards';
import AppointmentsTodayModal from '@/components/healthcare/AppointmentsTodayModal';
import ConfirmationModal from '@/components/PatientDrawer/ConfirmationModal';
import UpdateDiagnosisModal from '@/components/PatientDrawer/UpdateDiagnosisModal';
import UpdateRiskLevelModal from '@/components/PatientDrawer/UpdateRiskLevelModal';
import AddPatientModal from '@/components/healthcare/AddPatientModal';
import { generateMockPatients } from '@/data/mockPatients';
import { usePatientActions } from '@/hooks/usePatientActions';
import { exportPatientsToCSV } from '@/lib/exportUtils';
import { useToast } from '@/components/ui/use-toast';

const PatientManagementPage = ({ onPatientSelect, onOpenDrawer }) => {
  const [patients, setPatients] = useState([]);
  const [activeAction, setActiveAction] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [confirmData, setConfirmData] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isAppointmentsModalOpen, setIsAppointmentsModalOpen] = useState(false);
  
  const { toast } = useToast();

  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('curo24_patients') || '[]');
    if (local.length > 0) {
      setPatients(local);
    } else {
      const generatedList = generateMockPatients();
      setPatients(generatedList);
      localStorage.setItem('curo24_patients', JSON.stringify(generatedList));
    }
  }, []);

  const handleSyncTable = (updatedPatient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  const { updateDiagnosis, updateRiskLevel, updateStatus, isLoading } = usePatientActions(selectedPatient?.id, handleSyncTable);

  const handleAction = (action, patient) => {
    if (action === 'delete') {
       toast({
         title: "Cannot delete patient",
         description: "Patient records cannot be permanently deleted. Try setting status to Inactive.",
         variant: "destructive"
       });
       return;
    }
    setSelectedPatient(patient);
    setActiveAction(action);
  };

  const handleStatusUpdate = (patient, newStatus) => {
    if (['Critical', 'Discharged', 'ICU'].includes(newStatus)) {
      setSelectedPatient(patient);
      setConfirmData({ type: 'status', value: newStatus, message: `Are you sure you want to change status to ${newStatus}?` });
    } else {
      setSelectedPatient(patient);
      updateStatus(newStatus);
    }
  };

  const handleRiskUpdate = (patient, newRisk) => {
    setSelectedPatient(patient);
    if (['High', 'Emergency'].includes(newRisk) && patient.riskLevel !== newRisk) {
      setConfirmData({ type: 'risk', value: newRisk, message: `Are you sure you want to elevate risk to ${newRisk}?` });
    } else {
      setActiveAction('risk');
    }
  };

  const handleDiagnosisUpdate = (patient) => {
    setSelectedPatient(patient);
    setActiveAction('diagnosis');
  };

  const handleConfirmAction = async () => {
    if (confirmData?.type === 'status') {
      await updateStatus(confirmData.value);
    } else if (confirmData?.type === 'risk') {
      setActiveAction('risk');
    }
    setConfirmData(null);
  };

  const handleAddPatient = async (newPatient) => {
    const updatedList = [newPatient, ...patients];
    setPatients(updatedList);
    localStorage.setItem('curo24_patients', JSON.stringify(updatedList));
  };

  const handlePatientUpdateDirect = (updatedPatient) => {
    handleSyncTable(updatedPatient);
    localStorage.setItem('curo24_patients', JSON.stringify(patients.map(p => p.id === updatedPatient.id ? updatedPatient : p)));
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      exportPatientsToCSV(patients);
      setIsExporting(false);
      toast({
        title: "Exported successfully",
        description: "Patient data has been downloaded as CSV.",
        className: "bg-success/10 text-success border-success/20",
      });
    }, 800);
  };

  const handleCheckInFromModal = (appointmentData) => {
    // Basic mock implementation: Find the matching patient and update their status to "Checked-In"
    if (!appointmentData.patientId) return;
    const patientIndex = patients.findIndex(p => p.id === appointmentData.patientId);
    if (patientIndex !== -1) {
      const updatedPatient = { ...patients[patientIndex], status: 'Checked-In' };
      handlePatientUpdateDirect(updatedPatient);
    }
  };

  return (
    <>
      <Helmet>
        <title>Patient Management - CURO24 DMS</title>
      </Helmet>
      
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Patient Management</h1>
            <p className="text-muted-foreground mt-1">Manage patient records, clinical information, appointments, and healthcare workflows.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleExport} disabled={isExporting}>
              <Download className="w-4 h-4 mr-2" />
              {isExporting ? 'Exporting...' : 'Export'}
            </Button>
            <Button onClick={() => setIsAddModalOpen(true)}>
              <UserPlus className="w-4 h-4 mr-2" /> Add Patient
            </Button>
          </div>
        </div>

        {/* Analytics Cards Grid placed at the top */}
        <PatientAnalyticsCards 
          patients={patients} 
          onAppointmentsClick={() => setIsAppointmentsModalOpen(true)}
        />

        {/* Search Center and Registry Table */}
        <PatientTable 
          patients={patients} 
          onPatientSelect={(p) => { onPatientSelect(p); onOpenDrawer(); }} 
          onAction={handleAction}
          onStatusUpdate={handleStatusUpdate}
          onRiskUpdate={handleRiskUpdate}
          onDiagnosisUpdate={handleDiagnosisUpdate}
          onPatientUpdate={handlePatientUpdateDirect}
        />

        {/* Modals and Overlays */}
        <AddPatientModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddPatient}
        />

        <AppointmentsTodayModal 
          isOpen={isAppointmentsModalOpen} 
          onClose={() => setIsAppointmentsModalOpen(false)}
          onCheckIn={handleCheckInFromModal}
        />

        <ConfirmationModal 
          isOpen={!!confirmData} 
          onClose={() => setConfirmData(null)} 
          onConfirm={handleConfirmAction}
          title="Confirm Status Change"
          message={confirmData?.message}
          isLoading={isLoading}
        />

        <UpdateDiagnosisModal 
          isOpen={activeAction === 'diagnosis'} 
          onClose={() => setActiveAction(null)} 
          onSave={updateDiagnosis}
          currentDiagnosis={selectedPatient?.diagnosis}
          isLoading={isLoading}
        />

        <UpdateRiskLevelModal 
          isOpen={activeAction === 'risk'} 
          onClose={() => setActiveAction(null)} 
          onSave={updateRiskLevel}
          newRiskLevel={confirmData?.value || selectedPatient?.riskLevel}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default PatientManagementPage;
