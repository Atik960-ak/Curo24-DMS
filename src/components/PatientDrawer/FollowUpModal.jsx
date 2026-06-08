
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const FollowUpModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Schedule Follow-Up">
      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Date</Label>
            <Input type="date" />
          </div>
          <div className="space-y-2">
            <Label>Time</Label>
            <Input type="time" />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Purpose</Label>
          <Input placeholder="e.g. Lab results review" />
        </div>
        <div className="space-y-2">
          <Label>Notes</Label>
          <Textarea placeholder="Any specific instructions for the follow-up..." />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Schedule</Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default FollowUpModal;
