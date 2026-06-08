
import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { usePatientWorkspace } from '@/hooks/usePatientWorkspace';
import { usePatientActions } from '@/hooks/usePatientActions';

import PatientDrawerHeader from './PatientDrawer/PatientDrawerHeader';
import PatientDrawerActions from './PatientDrawer/PatientDrawerActions';
import PatientDrawerTabs from './PatientDrawer/PatientDrawerTabs';
import RightSidebarPanel from './PatientDrawer/RightSidebarPanel';

import EditPatientModal from './PatientDrawer/EditPatientModal';
import AppointmentSchedulerModal from './PatientDrawer/AppointmentSchedulerModal';
import PrescriptionCreatorModal from './PatientDrawer/PrescriptionCreatorModal';
import ClinicalNoteModal from './PatientDrawer/ClinicalNoteModal';
import DocumentUploadModal from './PatientDrawer/DocumentUploadModal';
import InvoiceCreatorModal from './PatientDrawer/InvoiceCreatorModal';
import AdmitPatientModal from './PatientDrawer/AdmitPatientModal';
import DischargePatientModal from './PatientDrawer/DischargePatientModal';
import VideoCallModal from './PatientDrawer/VideoCallModal';
import PrintModal from './PatientDrawer/PrintModal';
import LabOrderModal from './PatientDrawer/LabOrderModal';
import FollowUpModal from './PatientDrawer/FollowUpModal';
import UpdateDiagnosisModal from './PatientDrawer/UpdateDiagnosisModal';
import UpdateRiskLevelModal from './PatientDrawer/UpdateRiskLevelModal';

const PatientProfileDrawer = ({ patient: selectedPatientData, isOpen, onClose, onSyncTable }) => {
  const { 
    patient, data, activeTab, setActiveTab, activeModal, openModal, closeModal, isLoading, actions 
  } = usePatientWorkspace(isOpen ? selectedPatientData?.id : null);

  const [localPatientState, setLocalPatientState] = useState(null);

  // Sync drawer immediately if prop patient updates (e.g. from table status click)
  useEffect(() => {
    if (selectedPatientData) {
      setLocalPatientState(prev => ({ ...prev, ...selectedPatientData }));
    }
  }, [selectedPatientData]);

  const handleSync = (updatedData) => {
    setLocalPatientState(updatedData);
    if (onSyncTable) onSyncTable(updatedData);
  };

  const { updateDiagnosis, updatePatientDetails, updateRiskLevel, isLoading: actionLoading } = usePatientActions(selectedPatientData?.id, handleSync);

  // Merge table data with workspace data and local updates for immediate header display
  const displayPatient = { ...selectedPatientData, ...patient, ...localPatientState };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" />
            
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} 
              className="fixed right-0 top-0 h-full w-full sm:w-[600px] lg:w-[1000px] bg-background shadow-2xl z-50 overflow-hidden flex"
            >
              <div className="absolute top-4 right-4 z-[60] lg:right-[300px]">
                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full bg-background/80 backdrop-blur shadow border border-border hover:bg-muted text-foreground"><X className="w-5 h-5" /></Button>
              </div>

              {isLoading && !patient ? (
                <div className="flex-1 flex items-center justify-center flex-col gap-4">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  <p className="text-muted-foreground">Loading workspace...</p>
                </div>
              ) : displayPatient ? (
                <>
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    <PatientDrawerHeader patient={displayPatient} />
                    <PatientDrawerActions onOpenModal={openModal} />
                    {/* The tabs component itself wraps the Overview, Timeline, etc. inside its own file */}
                    <PatientDrawerTabs patient={displayPatient} data={data} activeTab={activeTab} setActiveTab={setActiveTab} onOpenModal={openModal} />
                  </div>
                  <RightSidebarPanel patient={displayPatient} />
                </>
              ) : null}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <EditPatientModal isOpen={activeModal === 'edit'} onClose={closeModal} patient={displayPatient} onSave={updatePatientDetails} isLoading={actionLoading} />
      <UpdateDiagnosisModal isOpen={activeModal === 'diagnosis'} onClose={closeModal} currentDiagnosis={displayPatient.diagnosis} onSave={updateDiagnosis} isLoading={actionLoading} />
      <UpdateRiskLevelModal isOpen={activeModal === 'risk'} onClose={closeModal} newRiskLevel={displayPatient.riskLevel} onSave={updateRiskLevel} isLoading={actionLoading} />
      
      <AppointmentSchedulerModal isOpen={activeModal === 'appointment'} onClose={closeModal} onSave={actions.createAppointment} />
      <PrescriptionCreatorModal isOpen={activeModal === 'prescription'} onClose={closeModal} onSave={actions.createPrescription} />
      <ClinicalNoteModal isOpen={activeModal === 'clinicalNote'} onClose={closeModal} onSave={actions.createClinicalNote} />
      <DocumentUploadModal isOpen={activeModal === 'upload'} onClose={closeModal} onSave={actions.uploadDocument} />
      <InvoiceCreatorModal isOpen={activeModal === 'invoice'} onClose={closeModal} onSave={actions.createInvoice} />
      <AdmitPatientModal isOpen={activeModal === 'admit'} onClose={closeModal} onSave={actions.admitPatient} />
      <DischargePatientModal isOpen={activeModal === 'discharge'} onClose={closeModal} onSave={actions.dischargePatient} />
      <VideoCallModal isOpen={activeModal === 'video'} onClose={closeModal} onSave={actions.startVideoCall} />
      <PrintModal isOpen={activeModal === 'print'} onClose={closeModal} onSave={actions.printDocument} />
      <LabOrderModal isOpen={activeModal === 'labOrder'} onClose={closeModal} onSave={actions.orderLab} />
      <FollowUpModal isOpen={activeModal === 'followUp'} onClose={closeModal} onSave={actions.scheduleFollowUp} />
    </>
  );
};

export default PatientProfileDrawer;
