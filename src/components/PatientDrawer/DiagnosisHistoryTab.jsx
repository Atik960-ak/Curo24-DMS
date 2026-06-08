
import React, { useState, useEffect } from 'react';
import { formatDate } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Activity, Stethoscope } from 'lucide-react';

const DiagnosisHistoryTab = ({ patientId }) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (patientId) {
      setHistory(JSON.parse(localStorage.getItem(`diagnosis_history_${patientId}`) || '[]'));
    }
  }, [patientId]);

  if (!history.length) {
    return <div className="p-8 text-center text-muted-foreground flex flex-col items-center">
      <Stethoscope className="w-12 h-12 mb-3 opacity-20" />
      <p>No diagnosis history available.</p>
    </div>;
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg flex items-center gap-2"><Activity className="w-5 h-5 text-primary"/> Diagnosis History</h3>
      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {history.map((entry, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
              <div className={`w-3 h-3 rounded-full ${entry.diagnosisStatus === 'Active' ? 'bg-success' : entry.diagnosisStatus === 'Resolved' ? 'bg-muted-foreground' : 'bg-warning'}`}></div>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-card border border-border shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-foreground text-lg">{entry.primaryDiagnosis}</h4>
                <Badge variant="outline">{entry.diagnosisStatus}</Badge>
              </div>
              {entry.secondaryDiagnosis && <p className="text-sm text-muted-foreground mb-2">Secondary: {entry.secondaryDiagnosis}</p>}
              {entry.diagnosisNotes && <p className="text-sm text-foreground bg-muted/50 p-2 rounded italic mb-3">"{entry.diagnosisNotes}"</p>}
              <div className="flex justify-between items-center text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                <span>Diagnosed: {formatDate(entry.diagnosedDate)}</span>
                <span>By: {entry.diagnosedBy}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiagnosisHistoryTab;
