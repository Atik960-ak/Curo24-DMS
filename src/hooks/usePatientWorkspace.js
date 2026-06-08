
import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { 
  getPatientWorkspaceData, getAppointments, getPrescriptions, 
  getLabReports, getClinicalNotes, getFollowUps, 
  getActivityTimeline, getVitals, getMedicalAlerts 
} from '@/data/mockPatientWorkspace';

export const usePatientWorkspace = (initialPatientId) => {
  const { toast } = useToast();
  const [patient, setPatient] = useState(null);
  const [data, setData] = useState({
    appointments: [], prescriptions: [], labReports: [], invoices: [],
    clinicalNotes: [], followUps: [], timeline: [], documents: [],
    vitals: null, alerts: []
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [activeModal, setActiveModal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback((id) => {
    setIsLoading(true);
    setTimeout(() => {
      setPatient(getPatientWorkspaceData(id));
      setData({
        appointments: getAppointments(), prescriptions: getPrescriptions(),
        labReports: getLabReports(), clinicalNotes: getClinicalNotes(), 
        followUps: getFollowUps(), timeline: getActivityTimeline(), 
        vitals: getVitals(), alerts: getMedicalAlerts()
      });
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (initialPatientId) loadData(initialPatientId);
  }, [initialPatientId, loadData]);

  const openModal = (modalName) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);

  const addTimelineEvent = (type, description) => {
    const newEvent = {
      id: Date.now(),
      type,
      date: new Date().toISOString(),
      description,
      staff: "Current User"
    };
    setData(prev => ({ ...prev, timeline: [newEvent, ...prev.timeline] }));
  };

  const handleAction = (actionName, successMessage = "Action completed successfully", timelineType, timelineDesc) => {
    toast({ title: "Success", description: successMessage });
    closeModal();
    if (timelineType && timelineDesc) {
      addTimelineEvent(timelineType, timelineDesc);
    }
  };

  return {
    patient, data, activeTab, setActiveTab, activeModal, openModal, closeModal, isLoading,
    actions: {
      updatePatientData: () => handleAction("updatePatient", "Patient details updated", "registration", "Patient details updated"),
      createAppointment: () => handleAction("appointment", "Appointment scheduled", "appointment", "New appointment scheduled"),
      createPrescription: () => handleAction("prescription", "Prescription created", "prescription", "New prescription added"),
      createClinicalNote: () => handleAction("clinicalNote", "Clinical note saved", "consultation", "Clinical note added"),
      uploadDocument: () => handleAction("upload", "Document uploaded successfully", "lab", "New document uploaded"),
      createInvoice: () => handleAction("invoice", "Invoice generated", "payment", "Invoice generated"),
      admitPatient: () => handleAction("admit", "Patient admitted successfully", "admission", "Patient admitted"),
      dischargePatient: () => handleAction("discharge", "Patient discharged", "discharge", "Patient discharged"),
      orderLab: () => handleAction("lab", "Lab test ordered", "lab", "New lab test ordered"),
      scheduleFollowUp: () => handleAction("followup", "Follow-up scheduled", "follow-up", "Follow-up scheduled"),
      startVideoCall: () => toast({ title: "Video Call", description: "Call initiated..." }),
      printDocument: () => toast({ title: "Print", description: "Opening print dialog..." })
    }
  };
};
