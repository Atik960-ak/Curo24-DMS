
import React from 'react';
import { formatDate, formatCurrency } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const BillingTab = ({ data }) => {
  return (
    <div className="space-y-4">
      {data?.invoices?.map((inv) => (
        <div key={inv.id} className="p-4 bg-card border rounded-lg flex justify-between items-center">
          <div>
            <h4 className="font-semibold font-mono text-sm">{inv.id}</h4>
            <p className="text-sm text-muted-foreground">Date: {formatDate(inv.date)}</p>
            <p className="text-xs text-muted-foreground mt-1">Method: {inv.method}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="font-bold text-lg">{formatCurrency(inv.amount)}</span>
            <Badge variant="outline" className={inv.status === 'Paid' ? 'text-success border-success' : 'text-warning border-warning'}>{inv.status}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BillingTab;
