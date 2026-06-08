
import React from 'react';
import { formatDate } from '@/lib/patientWorkspaceUtils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit2, Printer } from 'lucide-react';

const ClinicalNotesTab = ({ data, onOpenModal }) => {
  if (!data?.clinicalNotes) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">Clinical Notes</h3>
        <Button size="sm" onClick={() => onOpenModal('clinicalNote')}>Add New Note</Button>
      </div>

      {data.clinicalNotes.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">No clinical notes found.</div>
      ) : (
        <div className="space-y-4">
          {data.clinicalNotes.map((note) => (
            <div key={note.id} className="p-5 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow">
              <div className="flex justify-between items-start mb-4 pb-3 border-b border-border">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground text-lg">{note.type}</h4>
                    <Badge variant="secondary">{formatDate(note.date)}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">By {note.doctor}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Edit2 className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Printer className="w-4 h-4" /></Button>
                </div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Subjective</h5>
                  <p className="text-muted-foreground bg-muted/30 p-2 rounded">{note.subjective}</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Objective</h5>
                  <p className="text-muted-foreground bg-muted/30 p-2 rounded">{note.objective}</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Assessment</h5>
                  <p className="text-muted-foreground bg-muted/30 p-2 rounded">{note.assessment}</p>
                </div>
                <div>
                  <h5 className="font-semibold text-foreground mb-1">Plan</h5>
                  <p className="text-muted-foreground bg-muted/30 p-2 rounded">{note.plan}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClinicalNotesTab;
