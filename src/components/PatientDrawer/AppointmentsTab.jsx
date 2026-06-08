
import React, { useState } from 'react';
import { formatDate, formatTime } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const AppointmentsTab = ({ data, onOpenModal }) => {
  const [filter, setFilter] = useState('upcoming');

  const filterAppointments = (statusGroup) => {
    if (!data?.appointments) return [];
    return data.appointments.filter(apt => {
      if (statusGroup === 'upcoming') return apt.status === 'Scheduled' || apt.status === 'Checked In';
      if (statusGroup === 'completed') return apt.status === 'Completed';
      if (statusGroup === 'missed') return apt.status === 'Missed';
      if (statusGroup === 'cancelled') return apt.status === 'Cancelled';
      return true;
    });
  };

  const renderList = (statusGroup) => {
    const list = filterAppointments(statusGroup);
    if (!list.length) return <div className="p-8 text-center text-muted-foreground">No appointments found.</div>;
    
    return (
      <div className="space-y-4 mt-4">
        {list.map((apt) => (
          <div key={apt.id} className="flex justify-between items-start p-4 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-foreground">{apt.type}</h4>
                <Badge variant="outline" className={
                  apt.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-500' :
                  apt.status === 'Completed' ? 'bg-success/10 text-success' :
                  apt.status === 'Cancelled' ? 'bg-muted text-muted-foreground' :
                  'bg-destructive/10 text-destructive'
                }>{apt.status}</Badge>
              </div>
              <p className="text-sm text-foreground font-medium">With {apt.doctor} ({apt.dept})</p>
              <p className="text-sm text-muted-foreground">{formatDate(apt.date)} at {formatTime(apt.time)}</p>
              {apt.notes && <p className="text-xs text-muted-foreground mt-2 italic">"{apt.notes}"</p>}
            </div>
            <div className="flex flex-col items-end gap-2">
              {apt.status === 'Scheduled' && (
                <>
                  <Button variant="outline" size="sm" className="h-8 w-24">Check-In</Button>
                  <Button variant="ghost" size="sm" className="h-8 w-24 text-destructive">Cancel</Button>
                </>
              )}
              {apt.status === 'Completed' && <Button variant="outline" size="sm" className="h-8">View Details</Button>}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">Appointments</h3>
        <Button size="sm" onClick={() => onOpenModal('appointment')}>New Appointment</Button>
      </div>
      
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="missed">Missed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">{renderList('upcoming')}</TabsContent>
        <TabsContent value="completed">{renderList('completed')}</TabsContent>
        <TabsContent value="missed">{renderList('missed')}</TabsContent>
        <TabsContent value="cancelled">{renderList('cancelled')}</TabsContent>
      </Tabs>
    </div>
  );
};

export default AppointmentsTab;
