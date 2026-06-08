import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Download, Stethoscope, Building2, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Jan', earnings: 9800 },
  { name: 'Feb', earnings: 11200 },
  { name: 'Mar', earnings: 10500 },
  { name: 'Apr', earnings: 13400 },
  { name: 'May', earnings: 12800 },
  { name: 'Jun', earnings: 14100 },
];

const EarningsModule = ({ showToast }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white flex items-center">
        <DollarSign className="w-6 h-6 mr-3 text-yellow-400" />
        Earnings & Commission
      </h2>
      <div className="flex space-x-3">
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-yellow-500 to-orange-500">
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10 hover:text-green-300">
          <DollarSign className="w-4 h-4 mr-2" />
          Withdraw
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { title: 'Monthly Earnings', value: '$12,450', change: '+15%', icon: DollarSign, color: 'from-green-500 to-emerald-500' },
        { title: 'Consultation Fees', value: '$8,200', change: '+12%', icon: Stethoscope, color: 'from-blue-500 to-cyan-500' },
        { title: 'Pharmacy Commission', value: '$3,150', change: '+22%', icon: Building2, color: 'from-purple-500 to-pink-500' },
        { title: 'Referral Bonus', value: '$1,100', change: '+8%', icon: Users, color: 'from-orange-500 to-red-500' }
      ].map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 p-6 hover:scale-105 transition-transform duration-300"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-10`}></div>
          <div className="relative">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.title}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Earnings Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <defs>
                <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#9ca3af' }} />
              <YAxis tick={{ fill: '#9ca3af' }} tickFormatter={(value) => `$${value/1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(31, 41, 55, 0.8)',
                  borderColor: '#4b5563',
                  color: '#ffffff',
                }}
                cursor={{ fill: 'rgba(16, 185, 129, 0.2)' }}
              />
              <Bar dataKey="earnings" fill="url(#colorEarnings)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Commission Breakdown</h3>
        <div className="space-y-4">
          {[
            { source: 'CVS Pharmacy', amount: '$1,250', prescriptions: 45, rate: '8%' },
            { source: 'Walgreens', amount: '$980', prescriptions: 32, rate: '7.5%' },
            { source: 'LabCorp', amount: '$720', prescriptions: 18, rate: '12%' },
            { source: 'Quest Diagnostics', amount: '$200', prescriptions: 8, rate: '10%' }
          ].map((commission, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
              <div>
                <h4 className="text-white font-medium">{commission.source}</h4>
                <p className="text-gray-400 text-sm">{commission.prescriptions} prescriptions</p>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">{commission.amount}</p>
                <p className="text-green-400 text-sm">{commission.rate} rate</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default EarningsModule;