import React, { useState } from 'react';
import { Upload, FileText, Download, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { getMockDocuments } from '@/data/mockPatientDetails';

const DocumentManagementTab = () => {
  const [docs] = useState(getMockDocuments());
  const { toast } = useToast();

  const handleAction = (action) => {
    toast({
      title: action,
      description: "Action initiated.",
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center bg-muted/10">
        <Upload className="w-8 h-8 text-muted-foreground mb-3" />
        <p className="text-sm font-medium text-foreground mb-1">Click to upload or drag and drop</p>
        <p className="text-xs text-muted-foreground mb-4">SVG, PNG, JPG, PDF (max. 10MB)</p>
        <Button variant="outline" size="sm" onClick={() => handleAction('Upload')}>Select Files</Button>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Recent Documents</h3>
        {docs.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No documents found.</p>
        ) : (
          docs.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-3 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.category} • {doc.date} • {doc.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => handleAction('Preview')}>
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleAction('Download')}>
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleAction('Delete')}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DocumentManagementTab;