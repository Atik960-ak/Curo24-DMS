
import React, { useState } from 'react';
import { formatDate } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Printer, Download, RefreshCw } from 'lucide-react';

const PrescriptionsTab = ({ data, onOpenModal }) => {
  const [filter, setFilter] = useState('active');

  const filterRx = (statusGroup) => {
    if (!data?.prescriptions) return [];
    return data.prescriptions.filter(rx => rx.status.toLowerCase() === statusGroup);
  };

  const renderList = (statusGroup) => {
    const list = filterRx(statusGroup);
    if (!list.length) return <div className="p-8 text-center text-muted-foreground">No prescriptions found.</div>;
    
    return (
      <div className="space-y-4 mt-4">
        {list.map((rx) => (
          <div key={rx.id} className="p-4 bg-card border border-border rounded-lg flex flex-col sm:flex-row justify-between items-start gap-4 hover:shadow-sm transition-shadow">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-lg text-foreground">{rx.medicine} {rx.strength}</h4>
                <Badge variant="outline" className={rx.status === 'Active' ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground'}>
                  {rx.status}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-sm">
                <p><span className="text-muted-foreground">Route:</span> {rx.route}</p>
                <p><span className="text-muted-foreground">Dosage:</span> {rx.dosage}</p>
                <p><span className="text-muted-foreground">Freq:</span> {rx.frequency}</p>
                <p><span className="text-muted-foreground">Duration:</span> {rx.duration}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-3">Prescribed by {rx.doctor} on {formatDate(rx.date)}</p>
            </div>
            <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
              {rx.status === 'Active' && <Button size="sm" variant="outline" className="flex-1 gap-1"><RefreshCw className="w-3 h-3"/> Renew</Button>}
              <div className="flex gap-2 w-full sm:w-auto">
                <Button size="icon" variant="ghost" className="flex-1 sm:flex-none" title="Print"><Printer className="w-4 h-4"/></Button>
                <Button size="icon" variant="ghost" className="flex-1 sm:flex-none" title="Download"><Download className="w-4 h-4"/></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">Prescriptions</h3>
        <Button size="sm" onClick={() => onOpenModal('prescription')}>New Prescription</Button>
      </div>

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
        </TabsList>
        <TabsContent value="active">{renderList('active')}</TabsContent>
        <TabsContent value="completed">{renderList('completed')}</TabsContent>
        <TabsContent value="expired">{renderList('expired')}</TabsContent>
      </Tabs>
    </div>
  );
};

export default PrescriptionsTab;
