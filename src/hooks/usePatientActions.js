
import { useState, useCallback } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { createActivityEntry, saveActivityLog } from '@/lib/activityLogUtils';
import { useUser } from '@/contexts/UserContext';

export const usePatientActions = (patientId, onSync) => {
  const { toast } = useToast();
  const { currentUser } = useUser();
  const [isLoading, setIsLoading] = useState(false);

  const getLocalPatient = useCallback((id) => {
    const patients = JSON.parse(localStorage.getItem('curo24_patients') || '[]');
    return patients.find(p => p.id === id) || null;
  }, []);

  const updateLocalPatient = useCallback((id, updates, action, oldVal, newVal, reason) => {
    const patients = JSON.parse(localStorage.getItem('curo24_patients') || '[]');
    const index = patients.findIndex(p => p.id === id);
    if (index > -1) {
      patients[index] = { ...patients[index], ...updates, updatedAt: new Date().toISOString(), updatedBy: currentUser?.name };
      localStorage.setItem('curo24_patients', JSON.stringify(patients));
      
      const entry = createActivityEntry(action, oldVal, newVal, currentUser?.name, currentUser?.role, reason);
      saveActivityLog(id, entry);
      
      if (onSync) onSync(patients[index]);
      return true;
    }
    return false;
  }, [currentUser, onSync]);

  const updateDiagnosis = async (diagnosisData) => {
    setIsLoading(true);
    return new Promise(resolve => setTimeout(() => {
      const patient = getLocalPatient(patientId);
      if (patient) {
        const history = JSON.parse(localStorage.getItem(`diagnosis_history_${patientId}`) || '[]');
        const newEntry = {
          ...diagnosisData,
          diagnosedBy: currentUser?.name,
          createdAt: new Date().toISOString()
        };
        history.unshift(newEntry);
        localStorage.setItem(`diagnosis_history_${patientId}`, JSON.stringify(history));

        updateLocalPatient(patientId, { diagnosis: diagnosisData.primaryDiagnosis }, 'Update Diagnosis', patient.diagnosis, diagnosisData.primaryDiagnosis, diagnosisData.diagnosisNotes);
        toast({ title: "Success", description: "Diagnosis updated successfully." });
        resolve(true);
      }
      setIsLoading(false);
    }, 500));
  };

  const updateRiskLevel = async (newRiskLevel, reason, reviewDate) => {
    setIsLoading(true);
    return new Promise(resolve => setTimeout(() => {
      const patient = getLocalPatient(patientId);
      if (patient) {
        const history = JSON.parse(localStorage.getItem(`risk_history_${patientId}`) || '[]');
        history.unshift({ riskLevel: newRiskLevel, riskReason: reason, updatedBy: currentUser?.name, reviewDate, createdAt: new Date().toISOString() });
        localStorage.setItem(`risk_history_${patientId}`, JSON.stringify(history));

        updateLocalPatient(patientId, { riskLevel: newRiskLevel }, 'Update Risk Level', patient.riskLevel, newRiskLevel, reason);
        toast({ title: "Success", description: "Risk level updated successfully." });
        resolve(true);
      }
      setIsLoading(false);
    }, 500));
  };

  const updateStatus = async (newStatus, reason = '') => {
    const patient = getLocalPatient(patientId);
    if (patient) {
      updateLocalPatient(patientId, { status: newStatus }, 'Update Status', patient.status, newStatus, reason);
      toast({ title: "Success", description: `Status changed to ${newStatus}.` });
      return true;
    }
    return false;
  };

  const updatePatientDetails = async (details, reason) => {
    setIsLoading(true);
    return new Promise(resolve => setTimeout(() => {
      const patient = getLocalPatient(patientId);
      if (patient) {
        let changes = [];
        if (details.bloodGroup !== patient.bloodGroup) changes.push(`Blood Type: ${patient.bloodGroup} -> ${details.bloodGroup}`);
        if (details.gender !== patient.gender) changes.push(`Gender: ${patient.gender} -> ${details.gender}`);
        if (details.dob !== patient.personal?.dob) changes.push(`DOB changed`);

        const updates = { 
          bloodGroup: details.bloodGroup, 
          gender: details.gender, 
          age: details.age,
          personal: { ...patient.personal, dob: details.dob, gender: details.gender, bloodGroup: details.bloodGroup } 
        };

        updateLocalPatient(patientId, updates, 'Update Demographics', 'Multiple Fields', changes.join(', '), reason);
        toast({ title: "Success", description: "Patient details updated successfully." });
        resolve(true);
      }
      setIsLoading(false);
    }, 500));
  };

  return { updateDiagnosis, updateRiskLevel, updateStatus, updatePatientDetails, isLoading };
};
