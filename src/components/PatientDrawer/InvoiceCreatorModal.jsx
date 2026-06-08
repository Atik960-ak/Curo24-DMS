
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const InvoiceCreatorModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Generate Invoice">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="space-y-4">
          <div className="flex justify-between items-center gap-4"><Label className="flex-1">Consultation Fee</Label><Input type="number" defaultValue={150} className="w-32" /></div>
          <div className="flex justify-between items-center gap-4"><Label className="flex-1">Lab Charges</Label><Input type="number" defaultValue={0} className="w-32" /></div>
          <div className="flex justify-between items-center gap-4 border-t pt-4 font-bold"><Label className="flex-1 text-lg">Total Due</Label><span>$150.00</span></div>
        </div>
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Invoice</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default InvoiceCreatorModal;
