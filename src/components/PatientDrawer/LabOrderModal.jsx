
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const LabOrderModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Order Lab Test">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="space-y-2">
          <Label>Test Name</Label>
          <Select>
            <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="cbc">Complete Blood Count (CBC)</SelectItem>
              <SelectItem value="lipid">Lipid Panel</SelectItem>
              <SelectItem value="hba1c">HbA1c</SelectItem>
              <SelectItem value="cmp">Comprehensive Metabolic Panel</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Priority</Label>
          <Select defaultValue="routine">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="routine">Routine</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="stat">STAT</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Clinical Notes</Label>
          <Input placeholder="Reason for test..." />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Place Order</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default LabOrderModal;
