
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AppointmentSchedulerModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Schedule Appointment">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Doctor</Label>
          <Select defaultValue="dr_johnson"><SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="dr_johnson">Dr. Sarah Johnson</SelectItem><SelectItem value="dr_chen">Dr. Michael Chen</SelectItem></SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Date</Label><Input type="date" /></div>
          <div className="space-y-2"><Label>Time</Label><Input type="time" /></div>
        </div>
        <div className="space-y-2"><Label>Consultation Type</Label>
          <Select defaultValue="in_person"><SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="in_person">In-Person</SelectItem><SelectItem value="tele">Teleconsultation</SelectItem></SelectContent>
          </Select>
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Schedule</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default AppointmentSchedulerModal;
