
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useUser } from '@/contexts/UserContext';
import { Loader2 } from 'lucide-react';

const UpdateRiskLevelModal = ({ isOpen, onClose, onSave, isLoading, newRiskLevel }) => {
  const { currentUser } = useUser();
  const [reason, setReason] = useState('');
  const [reviewDate, setReviewDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(newRiskLevel, reason, reviewDate);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Update Risk Level</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>New Risk Level</Label>
            <Input readOnly value={newRiskLevel || ''} className="bg-muted font-bold" />
          </div>
          <div className="space-y-2">
            <Label>Risk Reason *</Label>
            <Textarea required value={reason} onChange={e => setReason(e.target.value)} placeholder="Why is the risk level changing?" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Review Date</Label>
              <Input type="date" value={reviewDate} onChange={e => setReviewDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Updated By</Label>
              <Input readOnly value={currentUser?.name || ''} className="bg-muted" />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Update Risk
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateRiskLevelModal;
