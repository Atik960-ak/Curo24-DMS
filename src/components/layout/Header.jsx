import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Bell, Menu, Search, AlertCircle, MessageSquare, Moon, Sun, ChevronDown 
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { useUser, ROLES } from '@/contexts/UserContext';

const Header = ({ sidebarOpen, setSidebarOpen, activeModuleName, showToast }) => {
  const { currentUser, switchRole, theme, toggleTheme } = useUser();
  const [notifications] = useState(5);
  const [emergencies] = useState(2);
  const [messages] = useState(3);

  return (
    <header className="sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 gap-4">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          <Button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            variant="ghost"
            size="icon"
            className="lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="hidden lg:block">
            <h2 className="text-lg font-semibold text-foreground">{activeModuleName}</h2>
          </div>

          {/* Global Search */}
          <div className="hidden md:block flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search patients, UHID, appointments..."
                className="pl-10 bg-background/50 border-border text-foreground"
                onClick={() => showToast('Global search feature')}
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Emergency Alerts */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative text-muted-foreground hover:text-critical"
            onClick={() => showToast('Emergency alerts')}
          >
            <AlertCircle className="w-5 h-5" />
            {emergencies > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-critical text-white text-xs rounded-full flex items-center justify-center font-bold blink-critical">
                {emergencies}
              </span>
            )}
          </Button>

          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative text-muted-foreground hover:text-foreground"
            onClick={() => showToast('Notifications')}
          >
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold">
                {notifications}
              </span>
            )}
          </Button>

          {/* Messages */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative text-muted-foreground hover:text-foreground hidden sm:flex"
            onClick={() => showToast('Messages')}
          >
            <MessageSquare className="w-5 h-5" />
            {messages > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-success text-white text-xs rounded-full flex items-center justify-center font-bold">
                {messages}
              </span>
            )}
          </Button>

          {/* Theme Toggle */}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground hidden sm:flex"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 px-2">
                <img
                  src={currentUser?.avatar || 'https://randomuser.me/api/portraits/women/44.jpg'}
                  alt={currentUser?.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-foreground">{currentUser?.name}</p>
                  <p className="text-xs text-muted-foreground">{currentUser?.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div>
                  <p className="font-medium">{currentUser?.name}</p>
                  <p className="text-xs text-muted-foreground">{currentUser?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Switch Role
              </DropdownMenuLabel>
              {Object.values(ROLES).map((role) => (
                <DropdownMenuItem 
                  key={role}
                  onClick={() => {
                    switchRole(role);
                    showToast(`Switched to ${role} role`);
                  }}
                  className={currentUser?.role === role ? 'bg-muted' : ''}
                >
                  {role}
                  {currentUser?.role === role && ' ✓'}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => showToast('Profile settings')}>
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => showToast('Logout')}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;