import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Pill, FlaskConical, Scan, MessageSquare, Search, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MedicalRecordsModule = ({ showToast }) => {
  const renderPlaceholder = (title, icon) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-96 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center"
    >
      {icon}
      <h3 className="text-xl font-semibold text-white mt-4 mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">This feature is under development.</p>
      <Button onClick={() => showToast()} className="bg-gradient-to-r from-emerald-500 to-teal-500">
        Coming Soon
      </Button>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <FileText className="w-6 h-6 mr-3 text-emerald-400" />
          Medical Records
        </h2>
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-emerald-500 to-teal-500">
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </Button>
      </div>

      <Tabs defaultValue="search" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 bg-gray-800/50">
          <TabsTrigger value="search"><Search className="w-4 h-4 mr-2" />Smart Search</TabsTrigger>
          <TabsTrigger value="prescriptions"><Pill className="w-4 h-4 mr-2" />Prescriptions</TabsTrigger>
          <TabsTrigger value="labs"><FlaskConical className="w-4 h-4 mr-2" />Lab Reports</TabsTrigger>
          <TabsTrigger value="radiology"><Scan className="w-4 h-4 mr-2" />Radiology</TabsTrigger>
          <TabsTrigger value="notes"><MessageSquare className="w-4 h-4 mr-2" />Treatment Notes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="search" className="mt-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Smart Search</h3>
            <div className="flex gap-2">
              <Input 
                type="text" 
                placeholder="Search by patient, disease, date, tag..." 
                className="bg-gray-900/70 border-gray-700 text-white placeholder:text-gray-500 flex-grow"
              />
              <Button onClick={() => showToast()} className="bg-gradient-to-r from-emerald-500 to-teal-500">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
            <div className="mt-6 text-center text-gray-400">
              <p>Search results will appear here.</p>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-4">
          {renderPlaceholder("Past Prescriptions", <Pill className="w-12 h-12 text-emerald-400" />)}
        </TabsContent>
        
        <TabsContent value="labs" className="mt-4">
          {renderPlaceholder("Lab Reports", <FlaskConical className="w-12 h-12 text-emerald-400" />)}
        </TabsContent>

        <TabsContent value="radiology" className="mt-4">
          {renderPlaceholder("X-Ray / MRI Uploads", <Scan className="w-12 h-12 text-emerald-400" />)}
        </TabsContent>

        <TabsContent value="notes" className="mt-4">
          {renderPlaceholder("Treatment Notes & Attachments", <MessageSquare className="w-12 h-12 text-emerald-400" />)}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MedicalRecordsModule;