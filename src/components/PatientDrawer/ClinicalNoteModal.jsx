
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const ClinicalNoteModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Add Clinical Note (SOAP)" className="max-w-4xl">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4 grid grid-cols-2 gap-4">
        <div className="space-y-2 col-span-1"><Label>Subjective</Label><Textarea className="h-24" placeholder="Patient symptoms..." /></div>
        <div className="space-y-2 col-span-1"><Label>Objective</Label><Textarea className="h-24" placeholder="Examination findings..." /></div>
        <div className="space-y-2 col-span-1"><Label>Assessment</Label><Textarea className="h-24" placeholder="Diagnosis..." /></div>
        <div className="space-y-2 col-span-1"><Label>Plan</Label><Textarea className="h-24" placeholder="Treatment plan..." /></div>
        <div className="col-span-2 flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Note</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default ClinicalNoteModal;
