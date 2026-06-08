
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AdmitPatientModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Admit Patient">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Ward/Room</Label>
            <Select><SelectTrigger><SelectValue placeholder="Select Ward" /></SelectTrigger>
            <SelectContent><SelectItem value="icu">ICU</SelectItem><SelectItem value="general">General Ward</SelectItem></SelectContent></Select>
          </div>
          <div className="space-y-2"><Label>Bed Number</Label><Input placeholder="e.g. B-12" /></div>
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="default" className="bg-blue-600">Confirm Admission</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default AdmitPatientModal;
