import React, { useState, useEffect } from 'react';
import { Shield, Clock, User, FileEdit } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

const AuditLog = ({ entityType, entityId, limit = 10 }) => {
  const { currentUser } = useUser();
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    // Load audit logs from localStorage
    const logs = JSON.parse(localStorage.getItem('curo24_audit_logs') || '[]');
    
    let filteredLogs = logs;
    if (entityType && entityId) {
      filteredLogs = logs.filter(log => 
        log.entityType === entityType && log.entityId === entityId
      );
    }
    
    setAuditLogs(filteredLogs.slice(0, limit));
  }, [entityType, entityId, limit]);

  const getActionColor = (action) => {
    switch (action) {
      case 'CREATE': return 'text-success';
      case 'UPDATE': return 'text-info';
      case 'DELETE': return 'text-critical';
      case 'VIEW': return 'text-muted-foreground';
      default: return 'text-foreground';
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'CREATE': return '+';
      case 'UPDATE': return '✏️';
      case 'DELETE': return '🗑️';
      case 'VIEW': return '👁️';
      default: return '•';
    }
  };

  if (auditLogs.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No audit logs available</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Audit Trail</h3>
      </div>
      
      <div className="space-y-2">
        {auditLogs.map((log, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className={`text-2xl ${getActionColor(log.action)}`}>
              {getActionIcon(log.action)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-medium text-sm ${getActionColor(log.action)}`}>
                  {log.action}
                </span>
                <span className="text-muted-foreground text-xs">•</span>
                <span className="text-xs text-muted-foreground truncate">
                  {log.description}
                </span>
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>{log.userName}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(log.timestamp).toLocaleString()}</span>
                </div>
              </div>
              
              {log.changes && (
                <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                  <div className="flex items-center gap-1 mb-1 text-muted-foreground">
                    <FileEdit className="w-3 h-3" />
                    <span className="font-medium">Changes:</span>
                  </div>
                  <div className="space-y-1">
                    {Object.entries(log.changes).map(([field, change]) => (
                      <div key={field} className="flex items-center gap-2">
                        <span className="font-medium">{field}:</span>
                        <span className="text-critical line-through">{change.old}</span>
                        <span>→</span>
                        <span className="text-success">{change.new}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const logAuditEvent = (action, entityType, entityId, description, changes = null, userName = 'System') => {
  const logs = JSON.parse(localStorage.getItem('curo24_audit_logs') || '[]');
  
  const newLog = {
    id: `AUDIT-${Date.now()}`,
    action,
    entityType,
    entityId,
    description,
    changes,
    userName,
    timestamp: new Date().toISOString(),
  };
  
  logs.unshift(newLog);
  
  // Keep only last 1000 logs
  if (logs.length > 1000) {
    logs.splice(1000);
  }
  
  localStorage.setItem('curo24_audit_logs', JSON.stringify(logs));
};

export default AuditLog;