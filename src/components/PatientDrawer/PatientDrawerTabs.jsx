
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import OverviewTab from './OverviewTab';
import TimelineTab from './TimelineTab';
import AppointmentsTab from './AppointmentsTab';
import PrescriptionsTab from './PrescriptionsTab';
import LabReportsTab from './LabReportsTab';
import ClinicalNotesTab from './ClinicalNotesTab';
import FollowUpsTab from './FollowUpsTab';
import BillingTab from './BillingTab';
import DocumentManagementTab from './DocumentManagementTab';

const PatientDrawerTabs = ({ patient, data, activeTab, setActiveTab, onOpenModal }) => {
  const tabsList = [
    { id: 'overview', label: 'Overview' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'appointments', label: 'Appointments' },
    { id: 'prescriptions', label: 'Rx' },
    { id: 'labs', label: 'Labs' },
    { id: 'billing', label: 'Billing' },
    { id: 'notes', label: 'Notes' },
    { id: 'follow-ups', label: 'Follow-Ups' },
    { id: 'documents', label: 'Documents' }
  ];

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden px-6 pt-4">
      <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent p-0 h-auto gap-4 overflow-x-auto shrink-0 flex-nowrap hide-scrollbar">
        {tabsList.map(tab => (
          <TabsTrigger key={tab.id} value={tab.id} className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-2 pb-2 whitespace-nowrap bg-transparent text-muted-foreground data-[state=active]:text-foreground">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="flex-1 overflow-y-auto py-6 pr-2 custom-scrollbar">
        <TabsContent value="overview" className="m-0"><OverviewTab patient={patient} data={data} /></TabsContent>
        <TabsContent value="timeline" className="m-0"><TimelineTab data={data} /></TabsContent>
        <TabsContent value="appointments" className="m-0"><AppointmentsTab data={data} onOpenModal={onOpenModal} /></TabsContent>
        <TabsContent value="prescriptions" className="m-0"><PrescriptionsTab data={data} onOpenModal={onOpenModal} /></TabsContent>
        <TabsContent value="labs" className="m-0"><LabReportsTab data={data} onOpenModal={onOpenModal} /></TabsContent>
        <TabsContent value="billing" className="m-0"><BillingTab data={data} /></TabsContent>
        <TabsContent value="notes" className="m-0"><ClinicalNotesTab data={data} onOpenModal={onOpenModal} /></TabsContent>
        <TabsContent value="follow-ups" className="m-0"><FollowUpsTab data={data} onOpenModal={onOpenModal} /></TabsContent>
        <TabsContent value="documents" className="m-0"><DocumentManagementTab data={data} /></TabsContent>
      </div>
    </Tabs>
  );
};

export default PatientDrawerTabs;
