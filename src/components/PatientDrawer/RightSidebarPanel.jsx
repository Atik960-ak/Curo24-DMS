
import React from 'react';
import { getStatusColor, getRiskLevelColor, formatCurrency } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, Mail, User, Activity } from 'lucide-react';

const RightSidebarPanel = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="hidden lg:flex flex-col w-72 border-l border-border bg-muted/10 p-6 h-full overflow-y-auto space-y-6 shrink-0 custom-scrollbar">
      
      <div>
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Patient Status</h3>
        <Badge className={`w-full justify-center py-2 text-sm ${getStatusColor(patient.status)}`} variant="outline">
          {patient.status}
        </Badge>
      </div>

      <div>
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Risk Level</h3>
        <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg shadow-sm">
          <Activity className={`w-5 h-5 ${getRiskLevelColor(patient.riskLevel)}`} />
          <span className={`font-semibold ${getRiskLevelColor(patient.riskLevel)}`}>{patient.riskLevel} Risk</span>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Assigned Doctor</h3>
        <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg shadow-sm">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">{patient.assignedDoctor || patient.doctor}</p>
            <p className="text-xs text-muted-foreground">Primary Care</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Financials</h3>
        <div className="p-4 bg-card border border-border rounded-lg shadow-sm">
          <p className="text-xs text-muted-foreground mb-1">Outstanding Balance</p>
          <p className="text-2xl font-bold text-destructive">{formatCurrency(patient.outstandingBalance || 0)}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="w-full text-xs h-9 bg-card text-foreground hover:bg-muted" onClick={() => window.location.href = `tel:${patient.contact?.mobile}`}><Phone className="w-3 h-3 mr-2" /> Call</Button>
          <Button variant="outline" className="w-full text-xs h-9 bg-card text-foreground hover:bg-muted" onClick={() => window.location.href = `mailto:${patient.contact?.email}`}><Mail className="w-3 h-3 mr-2" /> Email</Button>
        </div>
      </div>
    </div>
  );
};

export default RightSidebarPanel;
