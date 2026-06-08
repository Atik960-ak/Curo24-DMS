
import React from 'react';
import { formatDate } from '@/lib/patientWorkspaceUtils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Printer, AlertCircle } from 'lucide-react';

const LabReportsTab = ({ data, onOpenModal }) => {
  if (!data?.labReports) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">Laboratory</h3>
        <Button size="sm" onClick={() => onOpenModal('labOrder')}>Order New Lab</Button>
      </div>

      {data.labReports.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">No lab reports found.</div>
      ) : (
        <div className="space-y-3">
          {data.labReports.map((lab) => (
            <div key={lab.id} className={`p-4 bg-card border rounded-lg flex flex-col sm:flex-row justify-between gap-4 transition-shadow hover:shadow-sm ${lab.isCritical ? 'border-destructive/50 bg-destructive/5' : 'border-border'}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-foreground">{lab.test}</h4>
                  <span className="text-xs text-muted-foreground font-mono">{lab.code}</span>
                  {lab.isCritical && <Badge variant="destructive" className="ml-2 gap-1"><AlertCircle className="w-3 h-3"/> Critical</Badge>}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-2">
                  <p><span className="text-muted-foreground">Status:</span> 
                    <Badge variant="outline" className="ml-1 px-1.5 py-0 text-[10px]">{lab.status}</Badge>
                  </p>
                  <p><span className="text-muted-foreground">Ordered:</span> {formatDate(lab.date)}</p>
                  {lab.collectionDate && <p><span className="text-muted-foreground">Collected:</span> {formatDate(lab.collectionDate)}</p>}
                </div>
                {lab.status === 'Completed' || lab.status === 'Reviewed' ? (
                  <p className="text-sm mt-3 flex items-center gap-2">
                    Result: <strong className={lab.isAbnormal ? (lab.isCritical ? 'text-destructive' : 'text-warning') : 'text-success'}>{lab.result}</strong>
                  </p>
                ) : null}
              </div>
              <div className="flex sm:flex-col gap-2 items-end justify-center">
                {(lab.status === 'Completed' || lab.status === 'Reviewed') && (
                  <>
                    <Button variant="outline" size="sm" className="w-full sm:w-28">View Details</Button>
                    <div className="flex gap-2 w-full">
                      <Button variant="ghost" size="icon" className="flex-1"><Download className="w-4 h-4"/></Button>
                      <Button variant="ghost" size="icon" className="flex-1"><Printer className="w-4 h-4"/></Button>
                    </div>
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

export default LabReportsTab;
