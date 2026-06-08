import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, Video, Clock, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AppointmentsModule = ({ showToast }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white flex items-center">
        <Calendar className="w-6 h-6 mr-3 text-blue-400" />
        Appointments & Schedule
      </h2>
      <div className="flex space-x-3">
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-blue-500 to-purple-500">
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
        <Button onClick={() => showToast()} variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10 hover:text-green-300">
          <Video className="w-4 h-4 mr-2" />
          Start Video Call
        </Button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Today's Schedule</h3>
        <div className="space-y-3">
          {[
            { time: '09:00 AM', patient: 'John Smith', type: 'Consultation', status: 'confirmed', color: 'green' },
            { time: '10:30 AM', patient: 'Emma Wilson', type: 'Follow-up', status: 'in-progress', color: 'blue' },
            { time: '11:45 AM', patient: 'Michael Brown', type: 'Check-up', status: 'waiting', color: 'yellow' },
            { time: '02:00 PM', patient: 'Sarah Davis', type: 'Consultation', status: 'confirmed', color: 'green' },
            { time: '03:30 PM', patient: 'Robert Johnson', type: 'Emergency', status: 'urgent', color: 'red' }
          ].map((appointment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30 hover:bg-gray-600/30 transition-colors cursor-pointer"
              onClick={() => showToast()}
            >
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-white font-semibold">{appointment.time}</p>
                </div>
                <div>
                  <h4 className="text-white font-medium">{appointment.patient}</h4>
                  <p className="text-gray-400 text-sm">{appointment.type}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  appointment.color === 'green' ? 'bg-green-500/20 text-green-400' :
                  appointment.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                  appointment.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {appointment.status}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Today's Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Appointments</span>
              <span className="text-white font-semibold">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Completed</span>
              <span className="text-green-400 font-semibold">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Remaining</span>
              <span className="text-blue-400 font-semibold">4</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">No-shows</span>
              <span className="text-red-400 font-semibold">1</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
              <Clock className="w-4 h-4 mr-2" />
              Set Availability
            </Button>
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
            <Button onClick={() => showToast()} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              <Users className="w-4 h-4 mr-2" />
              Patient Queue
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AppointmentsModule;