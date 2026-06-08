
import React, { useState, useEffect } from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { calculateAge } from '@/lib/patientWorkspaceUtils';
import { Loader2 } from 'lucide-react';

const EditPatientModal = ({ isOpen, onClose, patient, onSave, isLoading }) => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', mobile: '', 
    dob: '', gender: '', bloodGroup: '', reason: ''
  });

  useEffect(() => {
    if (patient && isOpen) {
      setFormData({
        firstName: patient.personal?.firstName || patient.name?.split(' ')[0] || '',
        lastName: patient.personal?.lastName || patient.name?.split(' ').slice(1).join(' ') || '',
        email: patient.contact?.email || '',
        mobile: patient.contact?.mobile || patient.phone || '',
        dob: patient.personal?.dob || '',
        gender: patient.personal?.gender || patient.gender || '',
        bloodGroup: patient.personal?.bloodGroup || patient.bloodGroup || '',
        reason: ''
      });
    }
  }, [patient, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const age = calculateAge(formData.dob);
    await onSave({ ...formData, age });
    onClose();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Edit Patient Details">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2"><Label>First Name</Label><Input value={formData.firstName} onChange={e=>setFormData({...formData, firstName: e.target.value})} /></div>
          <div className="space-y-2"><Label>Last Name</Label><Input value={formData.lastName} onChange={e=>setFormData({...formData, lastName: e.target.value})} /></div>
          <div className="space-y-2"><Label>Email</Label><Input type="email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} /></div>
          <div className="space-y-2"><Label>Mobile</Label><Input value={formData.mobile} onChange={e=>setFormData({...formData, mobile: e.target.value})} /></div>
          
          <div className="space-y-2">
            <Label>Date of Birth</Label>
            <Input type="date" value={formData.dob} onChange={e=>setFormData({...formData, dob: e.target.value})} />
            {formData.dob && <span className="text-xs text-muted-foreground">Age: {calculateAge(formData.dob)} years</span>}
          </div>
          <div className="space-y-2">
            <Label>Gender</Label>
            <Select value={formData.gender} onValueChange={v=>setFormData({...formData, gender: v})}>
              <SelectTrigger><SelectValue placeholder="Select Gender"/></SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
                <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Blood Type</Label>
            <Select value={formData.bloodGroup} onValueChange={v=>setFormData({...formData, bloodGroup: v})}>
              <SelectTrigger><SelectValue placeholder="Select Type"/></SelectTrigger>
              <SelectContent>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'].map(bt => (
                  <SelectItem key={bt} value={bt}>{bt}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Reason for Change *</Label>
          <Textarea required value={formData.reason} onChange={e=>setFormData({...formData, reason: e.target.value})} placeholder="Required for medical audit compliance..." />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" type="button" onClick={onClose} disabled={isLoading}>Cancel</Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save Changes
          </Button>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default EditPatientModal;
