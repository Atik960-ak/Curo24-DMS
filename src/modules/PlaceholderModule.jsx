import React from 'react';
import { Button } from '@/components/ui/button';
import { modules } from '@/config/modules';

const PlaceholderModule = ({ activeModuleId, showToast }) => {
  const activeModule = modules.find(m => m.id === activeModuleId);

  if (!activeModule) {
    return (
      <div className="flex items-center justify-center h-96">
        <h3 className="text-xl font-semibold text-white">Module not found</h3>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <div className={`w-16 h-16 bg-gradient-to-r ${activeModule.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
          <activeModule.icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          {activeModule.name}
        </h3>
        <p className="text-gray-400 mb-4">This module is under development.</p>
        <Button onClick={() => showToast()} className={`bg-gradient-to-r ${activeModule.color}`}>
          Coming Soon
        </Button>
      </div>
    </div>
  );
};

export default PlaceholderModule;