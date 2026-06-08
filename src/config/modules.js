import { 
  BarChart3, User, Brain, Calendar, Pill, DollarSign, UserCheck, 
  TrendingUp, Building2, FileText, GraduationCap, Bell, Settings 
} from 'lucide-react';

export const modules = [
  { id: 'dashboard', name: 'Dashboard', icon: BarChart3, color: 'from-blue-500 to-cyan-500' },
  { id: 'profile', name: 'Profile', icon: User, color: 'from-purple-500 to-pink-500' },
  { id: 'ai-assistant', name: 'AI Assistant', icon: Brain, color: 'from-green-500 to-emerald-500' },
  { id: 'appointments', name: 'Appointments', icon: Calendar, color: 'from-orange-500 to-red-500' },
  { id: 'prescriptions', name: 'Prescriptions', icon: Pill, color: 'from-indigo-500 to-purple-500' },
  { id: 'records', name: 'Medical Records', icon: FileText, color: 'from-emerald-500 to-teal-500' },
  { id: 'earnings', name: 'Earnings', icon: DollarSign, color: 'from-yellow-500 to-orange-500' },
  { id: 'staff', name: 'Staff Management', icon: UserCheck, color: 'from-teal-500 to-cyan-500' },
  { id: 'analytics', name: 'Analytics', icon: TrendingUp, color: 'from-rose-500 to-pink-500' },
  { id: 'pharmacy', name: 'Pharmacy & Labs', icon: Building2, color: 'from-violet-500 to-purple-500' },
  { id: 'learning', name: 'Learning Hub', icon: GraduationCap, color: 'from-amber-500 to-yellow-500' },
  { id: 'notifications', name: 'Notifications', icon: Bell, color: 'from-red-500 to-rose-500' },
  { id: 'settings', name: 'Settings', icon: Settings, color: 'from-slate-500 to-gray-500' }
];