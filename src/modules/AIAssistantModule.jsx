import React from 'react';
import { motion } from 'framer-motion';
import { Brain, FileText, Target, Stethoscope, Shield, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AIAssistantModule = ({ showToast }) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
        <Brain className="w-6 h-6 mr-3 text-green-400" />
        AI-Powered Medical Assistant
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {[
            { title: 'Patient History Summary', desc: 'Auto-generated comprehensive summaries', icon: FileText, color: 'from-blue-500 to-cyan-500' },
            { title: 'Disease Prediction', desc: 'AI-powered diagnosis suggestions', icon: Target, color: 'from-red-500 to-pink-500' },
            { title: 'Treatment Recommendations', desc: 'Evidence-based treatment options', icon: Stethoscope, color: 'from-green-500 to-emerald-500' },
            { title: 'Drug Interaction Checker', desc: 'Real-time medication safety alerts', icon: Shield, color: 'from-yellow-500 to-orange-500' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-gradient-to-br from-gray-700/30 to-gray-800/30 border border-gray-600/30 hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => showToast()}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${feature.color} bg-opacity-20`}>
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-700/30 to-gray-800/30 rounded-xl p-4 border border-gray-600/30 flex flex-col">
          <h3 className="font-semibold text-white mb-4 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-blue-400" />
            AI Medical Consultation
          </h3>
          <div className="space-y-3 flex-1 overflow-y-auto mb-4 p-2">
            <div className="bg-blue-500/20 p-3 rounded-lg max-w-md">
              <p className="text-blue-300 text-sm font-semibold">AI Assistant</p>
              <p className="text-white">Hello Dr. Johnson! I'm ready to assist with patient analysis, diagnosis suggestions, and treatment recommendations. How can I help you today?</p>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-lg max-w-md ml-auto">
              <p className="text-purple-300 text-sm font-semibold text-right">You</p>
              <p className="text-white">Analyze symptoms for patient with chest pain and shortness of breath.</p>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-lg max-w-md">
              <p className="text-blue-300 text-sm font-semibold">AI Assistant</p>
              <p className="text-white">Based on the symptoms, I recommend immediate ECG and cardiac enzyme tests. Differential diagnosis includes acute coronary syndrome, pulmonary embolism, or aortic dissection. Would you like detailed protocols?</p>
            </div>
          </div>
          <div className="flex space-x-2 mt-auto">
            <input
              type="text"
              placeholder="Ask AI assistant..."
              className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
            <Button onClick={() => showToast()} className="bg-gradient-to-r from-blue-500 to-purple-500">
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AIAssistantModule;