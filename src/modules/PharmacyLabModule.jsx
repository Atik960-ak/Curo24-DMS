import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Plus, Users, DollarSign, Send, FlaskConical, Search, FileDown, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const partners = [
  { name: 'CVS Pharmacy', location: '123 Main St', status: 'Online', delivery: true },
  { name: 'Walgreens', location: '456 Oak Ave', status: 'Online', delivery: true },
  { name: 'LabCorp Diagnostics', location: '789 Pine Ln', status: 'Online', delivery: false },
  { name: 'Quest Labs', location: '101 Maple Rd', status: 'Offline', delivery: false },
];

const testTracking = [
  { test: 'Complete Blood Count', patient: 'John S.', status: 'Completed', lab: 'LabCorp' },
  { test: 'Lipid Panel', patient: 'Emma W.', status: 'In Process', lab: 'Quest Labs' },
  { test: 'Thyroid Panel', patient: 'Michael B.', status: 'Sample Collected', lab: 'LabCorp' },
  { test: 'MRI Scan', patient: 'Sarah D.', status: 'Test Ordered', lab: 'City Imaging' },
];

const PharmacyLabModule = ({ showToast }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Online':
      case 'Completed':
        return 'bg-green-500/20 text-green-400';
      case 'In Process':
        return 'bg-blue-500/20 text-blue-400';
      case 'Sample Collected':
        return 'bg-purple-500/20 text-purple-400';
       case 'Test Ordered':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Building2 className="w-6 h-6 mr-3 text-violet-400" />
          Pharmacy & Lab Collaboration
        </h2>
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-violet-500 to-purple-500">
          <Plus className="w-4 h-4 mr-2" />
          Add Partner
        </Button>
      </div>

      <Tabs defaultValue="partners" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-4 lg:grid-cols-7 bg-gray-800/50">
          <TabsTrigger value="partners"><Users className="w-4 h-4 mr-2" />Partners</TabsTrigger>
          <TabsTrigger value="commission"><DollarSign className="w-4 h-4 mr-2" />Commission</TabsTrigger>
          <TabsTrigger value="forward"><Send className="w-4 h-4 mr-2" />Auto-Forward</TabsTrigger>
          <TabsTrigger value="order"><FlaskConical className="w-4 h-4 mr-2" />Order Tests</TabsTrigger>
          <TabsTrigger value="track"><Search className="w-4 h-4 mr-2" />Track Status</TabsTrigger>
          <TabsTrigger value="reports"><FileDown className="w-4 h-4 mr-2" />Reports</TabsTrigger>
          <TabsTrigger value="chat"><MessageSquare className="w-4 h-4 mr-2" />Chat</TabsTrigger>
        </TabsList>
        
        <TabsContent value="partners" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Linked Partners</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {partners.map((partner, index) => (
                <div key={index} className="p-4 rounded-xl bg-gray-700/30 hover:bg-gray-600/30 transition-colors border border-gray-600/50">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-white">{partner.name}</p>
                      <p className="text-sm text-gray-400">{partner.location}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(partner.status)}`}>
                      {partner.status}
                    </span>
                  </div>
                  <div className="mt-3 text-xs text-gray-400">
                    {partner.delivery ? 'Delivery Supported' : 'No Delivery'}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="track" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Track Test Status</h3>
            <div className="space-y-3">
              {testTracking.map((item, index) => (
                <div key={index} className="p-4 rounded-xl bg-gray-700/30 flex items-center justify-between hover:bg-gray-600/30 transition-colors">
                  <div>
                    <p className="font-medium text-white">{item.test}</p>
                    <p className="text-sm text-gray-400">Patient: {item.patient} | Lab: {item.lab}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </TabsContent>
        
        {[ 'commission', 'forward', 'order', 'reports', 'chat'].map(tab => (
            <TabsContent value={tab} key={tab} className="mt-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center">
                    <div>
                        <Building2 className="w-12 h-12 mx-auto text-violet-400 mb-4" />
                        <h3 className="text-xl font-semibold text-white mb-2 capitalize">{tab.replace('-', ' ')}</h3>
                        <p className="text-gray-400">This feature is under development.</p>
                        <Button onClick={() => showToast()} className="mt-4 bg-gradient-to-r from-violet-500 to-purple-500">
                            Coming Soon
                        </Button>
                    </div>
                </motion.div>
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default PharmacyLabModule;