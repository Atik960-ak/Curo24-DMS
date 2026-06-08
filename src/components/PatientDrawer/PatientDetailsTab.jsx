
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const PatientDetailsTab = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="space-y-8">
      <section>
        <h3 className="font-semibold text-foreground mb-4 border-b border-border pb-2">Medical Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Primary Diagnosis</Label>
            <Input readOnly value={patient.diagnosis || 'N/A'} className="bg-muted text-foreground" />
          </div>
          <div className="space-y-2">
            <Label>Blood Type</Label>
            <Input readOnly value={patient.bloodGroup || patient.personal?.bloodGroup || 'N/A'} className="bg-muted text-foreground text-destructive font-bold" />
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-foreground mb-4 border-b border-border pb-2">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>First Name</Label>
            <Input readOnly value={patient.personal?.firstName || patient.name?.split(' ')[0]} className="bg-muted text-foreground" />
          </div>
          <div className="space-y-2">
            <Label>Last Name</Label>
            <Input readOnly value={patient.personal?.lastName || patient.name?.split(' ').slice(1).join(' ')} className="bg-muted text-foreground" />
          </div>
          <div className="space-y-2">
            <Label>Date of Birth</Label>
            <Input readOnly value={patient.personal?.dob || 'N/A'} className="bg-muted text-foreground" />
          </div>
          <div className="space-y-2">
            <Label>Gender</Label>
            <Input readOnly value={patient.gender || patient.personal?.gender || 'N/A'} className="bg-muted text-foreground" />
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-semibold text-foreground mb-4 border-b border-border pb-2">Contact Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Mobile</Label>
            <Input readOnly value={patient.phone || patient.contact?.mobile || 'N/A'} className="bg-muted text-foreground" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input readOnly value={patient.contact?.email || 'N/A'} className="bg-muted text-foreground" />
          </div>
        </div>
      </section>
      
      {patient.updatedAt && patient.updatedBy && (
        <p className="text-xs text-muted-foreground text-right italic">
          Last updated by {patient.updatedBy} on {new Date(patient.updatedAt).toLocaleDateString()}
        </p>
      )}
    </div>
  );
};

export default PatientDetailsTab;
