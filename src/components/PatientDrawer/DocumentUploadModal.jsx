
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

const DocumentUploadModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Upload Document">
      <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center text-center">
        <Upload className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="font-semibold text-lg">Drag & Drop Files</h3>
        <p className="text-muted-foreground mb-6">or click to browse from your computer</p>
        <Button onClick={onSave}>Select Files</Button>
      </div>
    </ModalWrapper>
  );
};

export default DocumentUploadModal;
