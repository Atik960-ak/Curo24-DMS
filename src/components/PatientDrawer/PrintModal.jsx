
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

const PrintModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Print Documents">
      <div className="space-y-4">
        <div className="p-4 border rounded hover:bg-muted/50 cursor-pointer flex justify-between items-center">
          <div><h4 className="font-semibold">Patient Summary</h4><p className="text-sm text-muted-foreground">Complete medical history</p></div>
          <Button size="sm" onClick={onSave}><Printer className="w-4 h-4 mr-2"/> Print</Button>
        </div>
        <div className="p-4 border rounded hover:bg-muted/50 cursor-pointer flex justify-between items-center">
          <div><h4 className="font-semibold">Latest Prescription</h4><p className="text-sm text-muted-foreground">Active medications</p></div>
          <Button size="sm" onClick={onSave}><Printer className="w-4 h-4 mr-2"/> Print</Button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default PrintModal;
