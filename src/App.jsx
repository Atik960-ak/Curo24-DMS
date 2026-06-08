
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import { UserProvider } from '@/contexts/UserContext';
import { PatientFilterProvider } from '@/contexts/PatientFilterContext';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import PatientManagementPage from '@/pages/PatientManagementPage';
import DashboardPage from '@/pages/DashboardPage';
import PlaceholderPage from '@/pages/PlaceholderPage';
import PatientProfileDrawer from '@/components/PatientProfileDrawer';
import { navigationGroups } from '@/config/navigation';

function AppContent() {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { toast } = useToast();

  const showToast = (message) => {
    toast({
      title: "Feature Coming Soon! 🚧",
      description: message || "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      duration: 3000,
    });
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedPatient(null), 300);
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardPage showToast={showToast} setActiveModule={setActiveModule} />;
      case 'patients':
        return (
          <PatientManagementPage
            onPatientSelect={handlePatientSelect}
            onOpenDrawer={() => setIsDrawerOpen(true)}
          />
        );
      default:
        const moduleName = navigationGroups
          .flatMap(g => g.items)
          .find(item => item.id === activeModule)?.label || 'Module';
        return <PlaceholderPage moduleName={moduleName} showToast={showToast} />;
    }
  };

  const activeModuleName = navigationGroups
    .flatMap(g => g.items)
    .find(item => item.id === activeModule)?.label || 'Dashboard';

  return (
    <>
      <Helmet>
        <title>CURO24 DMS - Healthcare Management Platform</title>
        <meta name="description" content="Comprehensive healthcare management platform with patient management, EMR/EHR, appointments, prescriptions, laboratory, billing, and analytics." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <div className="flex">
          <Sidebar
            activeModule={activeModule}
            setActiveModule={setActiveModule}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />

          <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
            <Header
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
              activeModuleName={activeModuleName}
              showToast={showToast}
            />

            <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
              {renderModule()}
            </main>
          </div>
        </div>

        <PatientProfileDrawer
          patient={selectedPatient}
          isOpen={isDrawerOpen}
          onClose={handleCloseDrawer}
        />

        <Toaster />
      </div>
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <PatientFilterProvider>
        <AppContent />
      </PatientFilterProvider>
    </UserProvider>
  );
}

export default App;
