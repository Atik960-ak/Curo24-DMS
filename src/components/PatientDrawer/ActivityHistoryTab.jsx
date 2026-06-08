
import React, { useState, useEffect } from 'react';
import { getActivityLog } from '@/lib/activityLogUtils';
import { formatDate, formatTime } from '@/lib/patientWorkspaceUtils';
import { Clock, User } from 'lucide-react';

const ActivityHistoryTab = ({ patientId }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    if (patientId) {
      setLogs(getActivityLog(patientId));
    }
  }, [patientId]);

  if (!logs.length) {
    return <div className="p-8 text-center text-muted-foreground">No activity logs found.</div>;
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg flex items-center gap-2"><Clock className="w-5 h-5 text-primary"/> Audit Trail</h3>
      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="p-4 bg-card border border-border rounded-lg shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="font-semibold text-primary">{log.action}</span>
                <span className="text-xs text-muted-foreground ml-2">{formatDate(log.timestamp)} at {formatTime(log.timestamp)}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                <User className="w-3 h-3"/> {log.userName} ({log.userRole})
              </div>
            </div>
            
            <div className="text-sm text-foreground mt-2">
              <span className="text-muted-foreground line-through mr-2">{log.oldValue}</span>
              <span className="text-success font-medium">→ {log.newValue}</span>
            </div>
            
            {log.reason && (
              <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                <span className="font-semibold">Reason:</span> {log.reason}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityHistoryTab;
