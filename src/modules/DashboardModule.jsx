import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Video, Plus, Calendar, Pill, DollarSign, Star, Zap, FileText, Brain, Activity, User
} from 'lucide-react';

const DashboardModule = ({ userProfile, showToast }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Welcome back, {userProfile.name}
        </h1>
        <p className="text-gray-400 mt-2">Here's what's happening with your practice today</p>
      </div>
      <div className="flex space-x-3">
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
          <Video className="w-4 h-4 mr-2" />
          Start Consultation
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10 hover:text-purple-300">
          <Plus className="w-4 h-4 mr-2" />
          Quick Actions
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { title: 'Today\'s Appointments', value: '12', change: '+3', icon: Calendar, color: 'from-blue-500 to-cyan-500' },
        { title: 'Pending Prescriptions', value: '8', change: '-2', icon: Pill, color: 'from-green-500 to-emerald-500' },
        { title: 'Monthly Earnings', value: '$12,450', change: '+15%', icon: DollarSign, color: 'from-yellow-500 to-orange-500' },
        { title: 'Patient Satisfaction', value: '4.8', change: '+0.2', icon: Star, color: 'from-purple-500 to-pink-500' }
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
              <span className={`text-sm font-medium px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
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
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-yellow-400" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'New Prescription', icon: Pill, color: 'from-green-500 to-emerald-500' },
            { name: 'Schedule Appointment', icon: Calendar, color: 'from-blue-500 to-cyan-500' },
            { name: 'Patient Records', icon: FileText, color: 'from-purple-500 to-pink-500' },
            { name: 'AI Diagnosis', icon: Brain, color: 'from-orange-500 to-red-500' }
          ].map((action, index) => (
            <Button
              key={index}
              onClick={() => showToast()}
              className={`h-20 flex flex-col items-center justify-center bg-gradient-to-br ${action.color} hover:scale-105 transition-transform duration-300`}
            >
              <action.icon className="w-6 h-6 mb-2" />
              <span className="text-sm">{action.name}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-400" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            { action: 'Prescribed medication to John Doe', time: '10 minutes ago', icon: Pill, color: 'text-green-400' },
            { action: 'Completed consultation with Sarah Smith', time: '25 minutes ago', icon: Video, color: 'text-blue-400' },
            { action: 'Reviewed lab results for Mike Johnson', time: '1 hour ago', icon: FileText, color: 'text-purple-400' },
            { action: 'Updated patient record for Emma Wilson', time: '2 hours ago', icon: User, color: 'text-orange-400' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-800/30 hover:bg-gray-700/30 transition-colors">
              <activity.icon className={`w-5 h-5 ${activity.color}`} />
              <div className="flex-1">
                <p className="text-white text-sm">{activity.action}</p>
                <p className="text-gray-400 text-xs">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default DashboardModule;