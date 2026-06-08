
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const PrescriptionCreatorModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Create Prescription" className="max-w-3xl">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="grid grid-cols-4 gap-4 items-end bg-muted/20 p-4 rounded-lg">
          <div className="space-y-2"><Label>Medicine</Label><Input placeholder="e.g. Amoxicillin" /></div>
          <div className="space-y-2"><Label>Dosage</Label><Input placeholder="e.g. 500mg" /></div>
          <div className="space-y-2"><Label>Frequency</Label><Input placeholder="e.g. 1x Daily" /></div>
          <Button type="button" variant="secondary">Add</Button>
        </div>
        <div className="flex justify-between pt-4">
          <Button variant="outline" type="button">Generate PDF</Button>
          <div className="flex gap-2">
            <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Prescription</Button>
          </div>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default PrescriptionCreatorModal;
