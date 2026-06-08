
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { getStatusColor, getRiskLevelColor } from '@/lib/patientWorkspaceUtils';
import { ShieldCheck } from 'lucide-react';

const PatientDrawerHeader = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 border-b border-border bg-card shadow-sm z-10 relative">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl border-2 border-primary overflow-hidden shrink-0">
        {patient.avatar ? (
          <img src={patient.avatar} alt={patient.name} className="w-full h-full object-cover" />
        ) : (
          patient.personal?.firstName?.[0] || patient.name?.[0]
        )}
      </div>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
          <h2 className="text-2xl font-bold text-foreground">
            {patient.personal?.firstName ? `${patient.personal.firstName} ${patient.personal.lastName}` : patient.name}
          </h2>
          <div className="flex gap-2">
            <Badge variant="outline" className={getStatusColor(patient.status)}>{patient.status}</Badge>
            <Badge variant="outline" className={`bg-card ${getRiskLevelColor(patient.riskLevel)} border-border`}>{patient.riskLevel} Risk</Badge>
          </div>
        </div>
        <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-4 gap-y-1">
          <span>UHID: <strong className="text-foreground">{patient.uhid}</strong></span>
          <span>{patient.personal?.age || patient.age}Y / {patient.personal?.gender || patient.gender}</span>
          <span className="flex items-center gap-1">Blood: <strong className="text-destructive">{patient.personal?.bloodGroup || patient.bloodGroup}</strong></span>
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-success"/> Insured ({patient.insurance?.coverageStatus || 'Active'})</span>
        </div>
      </div>
    </div>
  );
};

export default PatientDrawerHeader;
