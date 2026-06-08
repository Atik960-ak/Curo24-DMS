
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { createActivityEntry, saveActivityLog } from '@/lib/activityLogUtils';
import { useUser } from '@/contexts/UserContext';
import { Clock, User, FileText, CheckCircle2 } from 'lucide-react';

const AppointmentsTodayModal = ({ isOpen, onClose, onCheckIn }) => {
  const { toast } = useToast();
  const { currentUser } = useUser();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (isOpen) {
      // Mock appointments for today
      setAppointments([
        { id: 'APT001', patientId: 'PAT0001', patientName: 'John Doe', time: '09:00 AM', doctor: 'Dr. Sarah Johnson', type: 'Follow-Up', status: 'Scheduled' },
        { id: 'APT002', patientId: 'PAT0002', patientName: 'Emma Smith', time: '10:30 AM', doctor: 'Dr. Michael Chen', type: 'Initial Consultation', status: 'Scheduled' },
        { id: 'APT003', patientId: 'PAT0003', patientName: 'Robert Brown', time: '01:15 PM', doctor: 'Dr. Sarah Johnson', type: 'Lab Review', status: 'Scheduled' },
        { id: 'APT004', patientId: 'PAT0004', patientName: 'Olivia Davis', time: '03:45 PM', doctor: 'Dr. Emily Williams', type: 'Teleconsultation', status: 'Checked-In' },
      ]);
    }
  }, [isOpen]);

  const handleCheckIn = (apt) => {
    // Update local state
    setAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: 'Checked-In' } : a));
    
    // Log activity
    const entry = createActivityEntry('Check-In', 'Scheduled', 'Checked-In', currentUser?.name || 'System', currentUser?.role || 'Admin', 'Patient checked in for appointment');
    saveActivityLog(apt.patientId, entry);

    toast({
      title: "Check-In Successful",
      description: `${apt.patientName} has been checked in for their ${apt.time} appointment.`,
    });

    if (onCheckIn) {
      onCheckIn(apt);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Appointments Today</DialogTitle>
          <DialogDescription>
            Manage and check-in patients scheduled for today.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3 mt-4">
          {appointments.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No appointments for today.</p>
          ) : (
            appointments.map(apt => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-card border border-border rounded-lg shadow-sm hover:border-primary/50 transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{apt.patientName}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${apt.status === 'Checked-In' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                      {apt.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {apt.time}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3"/> {apt.doctor}</span>
                    <span className="flex items-center gap-1"><FileText className="w-3 h-3"/> {apt.type}</span>
                  </div>
                </div>
                <div>
                  {apt.status === 'Scheduled' ? (
                    <Button size="sm" onClick={() => handleCheckIn(apt)}>Check-In</Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled className="text-success border-success/30">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Checked-In
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentsTodayModal;
