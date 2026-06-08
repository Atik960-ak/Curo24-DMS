
import React from 'react';
import { Edit, Calendar, Pill, FileText, Upload, Receipt, UserPlus, LogOut, Video, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PatientDrawerActions = ({ onOpenModal }) => {
  const actions = [
    { label: "Edit Patient", id: "edit", icon: Edit },
    { label: "Appointment", id: "appointment", icon: Calendar },
    { label: "Prescription", id: "prescription", icon: Pill },
    { label: "Clinical Note", id: "clinicalNote", icon: FileText },
    { label: "Upload Doc", id: "upload", icon: Upload },
    { label: "Invoice", id: "invoice", icon: Receipt },
    { label: "Admit", id: "admit", icon: UserPlus },
    { label: "Discharge", id: "discharge", icon: LogOut },
    { label: "Video Call", id: "video", icon: Video },
    { label: "Print", id: "print", icon: Printer },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-4 bg-muted/30 border-b border-border">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Button
            key={action.id}
            variant="outline"
            size="sm"
            className="w-full flex items-center justify-center gap-2 h-9 bg-card hover:bg-muted"
            onClick={() => onOpenModal(action.id)}
          >
            <Icon className="w-4 h-4" />
            <span className="text-xs truncate">{action.label}</span>
          </Button>
        );
      })}
    </div>
  );
};

export default PatientDrawerActions;
