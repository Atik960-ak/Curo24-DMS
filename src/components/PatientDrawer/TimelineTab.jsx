
import React from 'react';
import { formatDate, formatTime } from '@/lib/patientWorkspaceUtils';
import { Calendar, Pill, FlaskConical, UserPlus, LogOut, CreditCard, Clock, FileText, Activity } from 'lucide-react';

const TimelineTab = ({ data }) => {
  const getEventConfig = (type) => {
    switch (type) {
      case 'appointment': return { icon: Calendar, color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' };
      case 'prescription': return { icon: Pill, color: 'text-green-500 bg-green-500/10 border-green-500/20' };
      case 'lab': return { icon: FlaskConical, color: 'text-purple-500 bg-purple-500/10 border-purple-500/20' };
      case 'admission': return { icon: UserPlus, color: 'text-red-500 bg-red-500/10 border-red-500/20' };
      case 'discharge': return { icon: LogOut, color: 'text-orange-500 bg-orange-500/10 border-orange-500/20' };
      case 'payment': return { icon: CreditCard, color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20' };
      case 'follow-up': return { icon: Clock, color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20' };
      case 'consultation': return { icon: FileText, color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20' };
      default: return { icon: Activity, color: 'text-muted-foreground bg-muted border-border' };
    }
  };

  if (!data?.timeline?.length) {
    return <div className="p-8 text-center text-muted-foreground">No timeline events found.</div>;
  }

  return (
    <div className="space-y-6 pl-4 border-l-2 border-border ml-4 py-4">
      {data.timeline.map((event) => {
        const config = getEventConfig(event.type);
        const Icon = config.icon;
        return (
          <div key={event.id} className="relative pl-8 pb-4">
            <div className={`absolute -left-[21px] p-2 rounded-full border-2 bg-background ${config.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold capitalize text-foreground">{event.type}</h4>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {formatDate(event.date)} at {formatTime(event.date)}
                </span>
              </div>
              <p className="text-sm text-foreground mb-2">{event.description}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                By {event.staff}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TimelineTab;
