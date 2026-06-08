
import React from 'react';
import { formatDate, formatTime } from '@/lib/patientWorkspaceUtils';

const MedicalTimelineTab = ({ data }) => {
  return (
    <div className="space-y-6 pl-4 border-l-2 border-border ml-2">
      {data?.timeline?.map((event) => (
        <div key={event.id} className="relative pl-6">
          <div className="absolute -left-[33px] bg-card p-1 rounded-full border-2 border-primary">
            <div className="w-3 h-3 bg-primary rounded-full" />
          </div>
          <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold capitalize">{event.type}</h4>
            <p className="text-sm text-muted-foreground mb-2">{formatDate(event.date)} at {formatTime(event.date)}</p>
            <p className="text-sm">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MedicalTimelineTab;
