import { 
  LayoutDashboard, Users, Calendar, FileText, Pill, FlaskConical,
  CreditCard, Building2, UserCheck, Brain, BarChart3, Settings,
  Heart, Activity, Stethoscope, ClipboardList
} from 'lucide-react';
import { PERMISSIONS } from '@/contexts/UserContext';

export const navigationGroups = [
  {
    label: 'Main',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
        permissions: [],
      },
    ],
  },
  {
    label: 'Patient Care',
    items: [
      {
        id: 'patients',
        label: 'Patient Management',
        icon: Users,
        href: '/patients',
        permissions: [PERMISSIONS.VIEW_PATIENTS],
      },
      {
        id: 'appointments',
        label: 'Appointments',
        icon: Calendar,
        href: '/appointments',
        permissions: [PERMISSIONS.VIEW_APPOINTMENTS],
      },
      {
        id: 'emr',
        label: 'EMR/EHR',
        icon: FileText,
        href: '/emr',
        permissions: [PERMISSIONS.VIEW_EMR],
      },
      {
        id: 'prescriptions',
        label: 'Prescriptions',
        icon: Pill,
        href: '/prescriptions',
        permissions: [PERMISSIONS.VIEW_PRESCRIPTIONS],
      },
    ],
  },
  {
    label: 'Clinical Services',
    items: [
      {
        id: 'laboratory',
        label: 'Laboratory',
        icon: FlaskConical,
        href: '/laboratory',
        permissions: [PERMISSIONS.VIEW_LAB_REPORTS],
      },
      {
        id: 'pharmacy',
        label: 'Pharmacy',
        icon: Building2,
        href: '/pharmacy',
        permissions: [PERMISSIONS.VIEW_PHARMACY],
      },
      {
        id: 'critical-monitoring',
        label: 'Critical Monitoring',
        icon: Activity,
        href: '/critical-monitoring',
        permissions: [PERMISSIONS.VIEW_PATIENTS],
      },
    ],
  },
  {
    label: 'Operations',
    items: [
      {
        id: 'billing',
        label: 'Billing & Insurance',
        icon: CreditCard,
        href: '/billing',
        permissions: [PERMISSIONS.VIEW_BILLING],
      },
      {
        id: 'staff',
        label: 'Staff Management',
        icon: UserCheck,
        href: '/staff',
        permissions: [PERMISSIONS.VIEW_STAFF],
      },
      {
        id: 'queue',
        label: 'Queue Management',
        icon: ClipboardList,
        href: '/queue',
        permissions: [PERMISSIONS.VIEW_APPOINTMENTS],
      },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      {
        id: 'ai-assistant',
        label: 'AI Assistant',
        icon: Brain,
        href: '/ai-assistant',
        permissions: [],
      },
      {
        id: 'analytics',
        label: 'Analytics & Reports',
        icon: BarChart3,
        href: '/analytics',
        permissions: [PERMISSIONS.VIEW_ANALYTICS],
      },
    ],
  },
  {
    label: 'System',
    items: [
      {
        id: 'settings',
        label: 'Settings',
        icon: Settings,
        href: '/settings',
        permissions: [],
      },
    ],
  },
];