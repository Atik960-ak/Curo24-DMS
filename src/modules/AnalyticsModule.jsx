import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Activity, Pill, DollarSign, Brain, Download, AlertTriangle, Lightbulb, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const patientFlowData = [
  { day: 'Mon', patients: 22 }, { day: 'Tue', patients: 35 }, { day: 'Wed', patients: 42 },
  { day: 'Thu', patients: 38 }, { day: 'Fri', patients: 51 }, { day: 'Sat', patients: 28 }, { day: 'Sun', patients: 15 },
];

const diseaseData = [
  { name: 'Common Cold', value: 400 }, { name: 'Hypertension', value: 300 },
  { name: 'Diabetes', value: 250 }, { name: 'Allergies', value: 200 }, { name: 'Others', value: 150 },
];

const prescriptionData = [
  { name: 'Lisinopril', value: 120 }, { name: 'Metformin', value: 110 }, { name: 'Amoxicillin', value: 95 },
  { name: 'Atorvastatin', value: 80 }, { name: 'Ibuprofen', value: 75 },
];

const revenueData = [
  { month: 'Jan', revenue: 9800 }, { month: 'Feb', revenue: 11200 }, { month: 'Mar', revenue: 10500 },
  { month: 'Apr', revenue: 13400 }, { month: 'May', revenue: 12800 }, { month: 'Jun', revenue: 14100 },
];

const revenueSourceData = [
  { name: 'Consultations', value: 65 }, { name: 'Pharmacy Comm.', value: 25 }, { name: 'Lab Comm.', value: 10 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#00C49F'];

const aiInsights = [
  { icon: ArrowUpRight, text: '20% increase in cough & cold cases this month.', type: 'trend', color: 'text-green-400' },
  { icon: AlertTriangle, text: 'Dr. Sharma’s patient load is highest on Wednesdays. Consider reallocating staff.', type: 'risk', color: 'text-yellow-400' },
  { icon: Lightbulb, text: 'High patient count from Area Y. Opportunity to add a partner pharmacy.', type: 'opportunity', color: 'text-blue-400' },
  { icon: AlertTriangle, text: 'Repeat prescription of XYZ is up 40% – monitor for resistance risks.', type: 'risk', color: 'text-orange-400' },
];

const AnalyticsModule = ({ showToast }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <TrendingUp className="w-6 h-6 mr-3 text-rose-400" />
          Analytics & Reports
        </h2>
        <Button onClick={() => showToast()} variant="outline" className="border-rose-500 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300">
          <Download className="w-4 h-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      <Tabs defaultValue="patient-flow" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-gray-800/50">
          <TabsTrigger value="patient-flow"><Users className="w-4 h-4 mr-2" />Patient Flow</TabsTrigger>
          <TabsTrigger value="disease-trends"><Activity className="w-4 h-4 mr-2" />Disease Trends</TabsTrigger>
          <TabsTrigger value="prescriptions"><Pill className="w-4 h-4 mr-2" />Prescriptions</TabsTrigger>
          <TabsTrigger value="revenue"><DollarSign className="w-4 h-4 mr-2" />Revenue</TabsTrigger>
          <TabsTrigger value="ai-summary"><Brain className="w-4 h-4 mr-2" />AI Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="patient-flow" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Weekly Patient Volume</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={patientFlowData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" tick={{ fill: '#9ca3af' }} />
                  <YAxis tick={{ fill: '#9ca3af' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563' }} cursor={{ fill: 'rgba(139, 92, 246, 0.2)' }} />
                  <Bar dataKey="patients" fill="url(#colorPatients)" radius={[4, 4, 0, 0]} />
                  <defs>
                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-gray-400">Total Patients (This Week)</h4>
                <p className="text-2xl font-bold text-white">221</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-gray-400">New vs Returning</h4>
                <p className="text-xl font-bold text-white">68 <span className="text-base font-normal text-gray-400">New</span> / 153 <span className="text-base font-normal text-gray-400">Returning</span></p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-gray-400">Peak Hours</h4>
                <p className="text-xl font-bold text-white">10 AM - 12 PM</p>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="disease-trends" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Top Diagnosed Conditions</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={diseaseData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {diseaseData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Seasonal Trends (Placeholder)</h3>
              <div className="h-[300px] flex items-center justify-center bg-gray-700/30 rounded-xl">
                <p className="text-gray-400">Heatmap calendar coming soon</p>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Most Prescribed Drugs</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={prescriptionData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis type="number" tick={{ fill: '#9ca3af' }} />
                  <YAxis type="category" dataKey="name" width={80} tick={{ fill: '#9ca3af' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563' }} cursor={{ fill: 'rgba(130, 202, 157, 0.2)' }} />
                  <Bar dataKey="value" fill="#82ca9d" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-gray-400">Generic vs Branded</h4>
                <p className="text-2xl font-bold text-white">72% <span className="text-base font-normal text-gray-400">Generic</span> / 28% <span className="text-base font-normal text-gray-400">Branded</span></p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h4 className="text-gray-400">Repeat Prescriptions</h4>
                <p className="text-2xl font-bold text-white">45%</p>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="revenue" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Monthly Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" tick={{ fill: '#9ca3af' }} />
                  <YAxis tick={{ fill: '#9ca3af' }} tickFormatter={(value) => `$${value/1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563' }} />
                  <Line type="monotone" dataKey="revenue" stroke="#ffc658" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Income Sources</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={revenueSourceData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} label>
                    {revenueSourceData.map((entry, index) => <Cell key={`cell-${index}`} fill={['#ffc658', '#ff8042', '#8884d8'][index % 3]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: '#4b5563' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="ai-summary" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-green-400" />
              AI-Generated Insights
            </h3>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-700/30 rounded-lg">
                  <insight.icon className={`w-6 h-6 mt-1 flex-shrink-0 ${insight.color}`} />
                  <p className="text-white">{insight.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsModule;