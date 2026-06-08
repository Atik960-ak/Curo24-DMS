import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, CheckSquare, ClipboardList, Calendar, Award, MessageSquare, Clock, Plus, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const staff = [
  { name: 'Alice Smith', role: 'Nurse', status: 'Present', checkIn: '08:55 AM' },
  { name: 'Bob Johnson', role: 'Assistant', status: 'Present', checkIn: '09:02 AM' },
  { name: 'Charlie Brown', role: 'Nurse', status: 'Leave', checkIn: '-' },
  { name: 'Diana Miller', role: 'Technician', status: 'Late', checkIn: '09:15 AM' },
];

const tasks = [
  { task: 'Draw blood sample - P#102', staff: 'Alice S.', priority: 'High', status: 'In Progress' },
  { task: 'Sanitize Room 3', staff: 'Bob J.', priority: 'Medium', status: 'Done' },
  { task: 'Update patient file - P#105', staff: 'Alice S.', priority: 'Low', status: 'Not Started' },
  { task: 'Prepare injection - P#103', staff: 'Unassigned', priority: 'High', status: 'Not Started' },
];

const StaffManagementModule = ({ showToast }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-green-500/20 text-green-400';
      case 'Leave': return 'bg-yellow-500/20 text-yellow-400';
      case 'Late': return 'bg-orange-500/20 text-orange-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };
  const getPriorityPill = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/20 text-red-400';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'Low': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <UserCheck className="w-6 h-6 mr-3 text-teal-400" />
          Staff & Attendees Management
        </h2>
        <Button onClick={() => showToast()} className="bg-gradient-to-r from-teal-500 to-cyan-500">
          <Plus className="w-4 h-4 mr-2" />
          Add Staff
        </Button>
      </div>

      <Tabs defaultValue="attendance" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 bg-gray-800/50">
          <TabsTrigger value="attendance"><CheckSquare className="w-4 h-4 mr-2" />Attendance</TabsTrigger>
          <TabsTrigger value="tasks"><ClipboardList className="w-4 h-4 mr-2" />Tasks</TabsTrigger>
          <TabsTrigger value="leaves"><Calendar className="w-4 h-4 mr-2" />Leaves</TabsTrigger>
          <TabsTrigger value="performance"><Award className="w-4 h-4 mr-2" />Performance</TabsTrigger>
          <TabsTrigger value="chat"><MessageSquare className="w-4 h-4 mr-2" />Chat</TabsTrigger>
          <TabsTrigger value="roster"><Clock className="w-4 h-4 mr-2" />Roster</TabsTrigger>
        </TabsList>
        
        <TabsContent value="attendance" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Daily Attendance Sheet</h3>
              <Button onClick={() => showToast()} variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="p-3">Name</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Check-in Time</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((member, index) => (
                    <tr key={index} className="border-b border-gray-800 hover:bg-gray-700/30 transition-colors">
                      <td className="p-3 font-medium text-white">{member.name}</td>
                      <td className="p-3 text-gray-400">{member.role}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="p-3 text-gray-400">{member.checkIn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Task Assignment Dashboard</h3>
              <Button onClick={() => showToast()} className="bg-gradient-to-r from-teal-500 to-cyan-500">
                <Plus className="w-4 h-4 mr-2" />
                New Task
              </Button>
            </div>
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <div key={index} className="p-4 rounded-xl bg-gray-700/30 flex items-center justify-between hover:bg-gray-600/30 transition-colors">
                  <div>
                    <p className="text-white font-medium">{task.task}</p>
                    <p className="text-sm text-gray-400">Assigned to: {task.staff}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityPill(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${task.status === 'Done' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="leaves" className="mt-4">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center">
              <div>
                <Calendar className="w-12 h-12 mx-auto text-teal-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Leave Tracker</h3>
                <p className="text-gray-400">Manage and view staff leave requests here.</p>
                <Button onClick={() => showToast()} className="mt-4 bg-gradient-to-r from-teal-500 to-cyan-500">View Leave Calendar</Button>
              </div>
            </motion.div>
        </TabsContent>
        <TabsContent value="performance" className="mt-4">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center">
              <div>
                <Award className="w-12 h-12 mx-auto text-yellow-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Performance Score System</h3>
                <p className="text-gray-400">Evaluate and reward your team's performance.</p>
                <Button onClick={() => showToast()} className="mt-4 bg-gradient-to-r from-yellow-500 to-orange-500">View Performance Reports</Button>
              </div>
            </motion.div>
        </TabsContent>
        <TabsContent value="chat" className="mt-4">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center">
              <div>
                <MessageSquare className="w-12 h-12 mx-auto text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Team Chat & Notes</h3>
                <p className="text-gray-400">Collaborate with your team on patient care.</p>
                <Button onClick={() => showToast()} className="mt-4 bg-gradient-to-r from-blue-500 to-purple-500">Open Chat</Button>
              </div>
            </motion.div>
        </TabsContent>
        <TabsContent value="roster" className="mt-4">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center">
              <div>
                <Clock className="w-12 h-12 mx-auto text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Shift & Roster Generator</h3>
                <p className="text-gray-400">Plan and manage staff shifts and rotations.</p>
                <Button onClick={() => showToast()} className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500">Create Roster</Button>
              </div>
            </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StaffManagementModule;