
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const DischargePatientModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Discharge Patient">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="space-y-2"><Label>Discharge Date</Label><Input type="datetime-local" /></div>
        <div className="space-y-2"><Label>Discharge Summary / Instructions</Label><Textarea className="h-32" /></div>
        <div className="flex justify-between gap-2 pt-4">
          <Button variant="outline" type="button">Generate Summary PDF</Button>
          <div className="flex gap-2">
            <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">Process Discharge</Button>
          </div>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default DischargePatientModal;
