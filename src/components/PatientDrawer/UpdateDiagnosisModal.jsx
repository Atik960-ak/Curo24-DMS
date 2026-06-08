
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUser } from '@/contexts/UserContext';
import { Loader2 } from 'lucide-react';

const UpdateDiagnosisModal = ({ isOpen, onClose, onSave, isLoading, currentDiagnosis }) => {
  const { currentUser } = useUser();
  const [formData, setFormData] = useState({
    primaryDiagnosis: currentDiagnosis || '',
    secondaryDiagnosis: '',
    diagnosisNotes: '',
    diagnosedDate: new Date().toISOString().split('T')[0],
    diagnosisStatus: 'Active'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(formData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Update Diagnosis</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Primary Diagnosis *</Label>
            <Input required value={formData.primaryDiagnosis} onChange={e => setFormData({...formData, primaryDiagnosis: e.target.value})} placeholder="e.g. Type 2 Diabetes" />
          </div>
          <div className="space-y-2">
            <Label>Secondary Diagnosis</Label>
            <Input value={formData.secondaryDiagnosis} onChange={e => setFormData({...formData, secondaryDiagnosis: e.target.value})} placeholder="e.g. Hypertension" />
          </div>
          <div className="space-y-2">
            <Label>Diagnosis Notes</Label>
            <Textarea value={formData.diagnosisNotes} onChange={e => setFormData({...formData, diagnosisNotes: e.target.value})} placeholder="Enter detailed notes..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Diagnosed Date</Label>
              <Input type="date" required value={formData.diagnosedDate} onChange={e => setFormData({...formData, diagnosedDate: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.diagnosisStatus} onValueChange={v => setFormData({...formData, diagnosisStatus: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Resolved">Resolved</SelectItem>
                  <SelectItem value="Chronic">Chronic</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Diagnosed By</Label>
            <Input readOnly value={currentUser?.name || ''} className="bg-muted" />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Diagnosis
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateDiagnosisModal;
