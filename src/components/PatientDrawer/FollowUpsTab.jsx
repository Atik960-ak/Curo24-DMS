
import React from 'react';
import { formatDate } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const FollowUpsTab = ({ data, onOpenModal }) => {
  if (!data?.followUps) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">Follow-Ups</h3>
        <Button size="sm" onClick={() => onOpenModal('followUp')}>Schedule Follow-Up</Button>
      </div>

      {data.followUps.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">No follow-ups found.</div>
      ) : (
        <div className="space-y-3">
          {data.followUps.map((follow) => (
            <div key={follow.id} className={`p-4 bg-card border rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-shadow hover:shadow-sm ${follow.status === 'Due' ? 'border-destructive/40 bg-destructive/5' : 'border-border'}`}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-foreground">{follow.purpose}</h4>
                  <Badge variant="outline" className={
                    follow.status === 'Due' ? 'bg-destructive/10 text-destructive border-destructive/20' :
                    follow.status === 'Scheduled' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                    'bg-success/10 text-success border-success/20'
                  }>{follow.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">With {follow.doctor} on <span className={follow.status === 'Due' ? 'text-destructive font-medium' : ''}>{formatDate(follow.date)}</span></p>
                {follow.notes && <p className="text-xs text-muted-foreground mt-2 italic">"{follow.notes}"</p>}
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                {(follow.status === 'Scheduled' || follow.status === 'Due') && (
                  <>
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">Mark Done</Button>
                    <Button size="sm" variant="ghost" className="flex-1 sm:flex-none text-destructive hover:text-destructive">Cancel</Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FollowUpsTab;
