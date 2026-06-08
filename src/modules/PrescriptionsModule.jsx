import React from 'react';
import { motion } from 'framer-motion';
import { Pill, Plus, Search, Brain, Shield, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PrescriptionsModule = ({ showToast }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white flex items-center">
        <Pill className="w-6 h-6 mr-3 text-green-400" />
        Prescription Management
      </h2>
      <div className="flex space-x-3">
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-green-500 to-emerald-500">
          <Plus className="w-4 h-4 mr-2" />
          New Prescription
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500/10 hover:text-blue-300">
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Recent Prescriptions</h3>
        <div className="space-y-3">
          {[
            { patient: 'John Smith', medication: 'Lisinopril 10mg', date: 'Today', status: 'sent', pharmacy: 'CVS Pharmacy' },
            { patient: 'Emma Wilson', medication: 'Metformin 500mg', date: 'Yesterday', status: 'filled', pharmacy: 'Walgreens' },
            { patient: 'Michael Brown', medication: 'Atorvastatin 20mg', date: '2 days ago', status: 'pending', pharmacy: 'Rite Aid' },
            { patient: 'Sarah Davis', medication: 'Amlodipine 5mg', date: '3 days ago', status: 'sent', pharmacy: 'CVS Pharmacy' }
          ].map((prescription, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30 hover:bg-gray-600/30 transition-colors cursor-pointer"
              onClick={() => showToast()}
            >
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <Pill className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">{prescription.patient}</h4>
                  <p className="text-gray-400 text-sm">{prescription.medication}</p>
                  <p className="text-gray-500 text-xs">{prescription.pharmacy}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  prescription.status === 'filled' ? 'bg-green-500/20 text-green-400' :
                  prescription.status === 'sent' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {prescription.status}
                </span>
                <p className="text-gray-400 text-xs mt-1">{prescription.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Smart Tools</h3>
          <div className="space-y-3">
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              <Brain className="w-4 h-4 mr-2" />
              AI Suggestions
            </Button>
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
              <Shield className="w-4 h-4 mr-2" />
              Drug Interactions
            </Button>
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
              <FileText className="w-4 h-4 mr-2" />
              Templates
            </Button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Today's Prescriptions</span>
              <span className="text-white font-semibold">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Pending Refills</span>
              <span className="text-yellow-400 font-semibold">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Partner Pharmacies</span>
              <span className="text-green-400 font-semibold">5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PrescriptionsModule;