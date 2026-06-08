
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Button } from '@/components/ui/button';
import { Video, PhoneOff } from 'lucide-react';

const VideoCallModal = ({ isOpen, onClose, onSave }) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose} title="Teleconsultation">
      <div className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-lg h-64 mb-4">
        <div className="w-20 h-20 rounded-full bg-slate-800 animate-pulse flex items-center justify-center mb-4">
          <Video className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-white font-medium text-lg">Ready to start consultation</h3>
      </div>
      <div className="flex justify-center gap-4">
        <Button variant="destructive" onClick={onClose} className="rounded-full w-14 h-14 p-0"><PhoneOff className="w-6 h-6" /></Button>
        <Button onClick={onSave} className="rounded-full w-14 h-14 p-0 bg-green-500 hover:bg-green-600"><Video className="w-6 h-6" /></Button>
      </div>
    </ModalWrapper>
  );
};

export default VideoCallModal;
