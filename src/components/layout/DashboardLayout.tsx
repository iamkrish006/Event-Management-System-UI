/**
 * ============================================
 * Project: Event Management System
 * Developed By: Krish Kumawat
 * Year: 2026
 * Project Type: Academic Mini Project
 * ============================================
 */

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  LogOut, 
  Plus,
  User,
  ClipboardList,
  BarChart3,
  Menu,
  Info
} from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['admin', 'organizer', 'attendee'] },
  { label: 'Events', href: '/events', icon: <Calendar size={20} />, roles: ['admin', 'organizer', 'attendee'] },
  { label: 'My Registrations', href: '/registrations', icon: <ClipboardList size={20} />, roles: ['attendee'] },
  { label: 'Create Event', href: '/events/create', icon: <Plus size={20} />, roles: ['organizer'] },
  { label: 'Attendees', href: '/attendees', icon: <Users size={20} />, roles: ['organizer'] },
  { label: 'Users', href: '/users', icon: <Users size={20} />, roles: ['admin'] },
  { label: 'Analytics', href: '/analytics', icon: <BarChart3 size={20} />, roles: ['admin'] },
  { label: 'About Project', href: '/about-project', icon: <Info size={20} />, roles: ['admin'] },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const filteredNavItems = navItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-destructive text-destructive-foreground';
      case 'organizer': return 'bg-primary text-primary-foreground';
      case 'attendee': return 'bg-accent text-accent-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex flex-1">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-in-out lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-6 border-b border-sidebar-border">
              <Link to="/dashboard" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-display font-bold">EventHub</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {filteredNavItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                      isActive 
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow" 
                        : "hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground"
                    )}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-sidebar-border">
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-sidebar-accent">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user?.name}</p>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full capitalize", getRoleBadgeColor(user?.role || 'attendee'))}>
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top header */}
          <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between h-16 px-4 lg:px-6">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-muted"
              >
                <Menu size={24} />
              </button>

              <div className="flex-1" />

              <div className="flex items-center gap-4">
                {/* Role Switcher (Demo Only) */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="hidden sm:flex">
                      <User size={16} className="mr-2" />
                      Switch Role (Demo)
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Select Role</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => switchRole('admin')}>
                      <span className="w-2 h-2 rounded-full bg-destructive mr-2" />
                      Admin
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => switchRole('organizer')}>
                      <span className="w-2 h-2 rounded-full bg-primary mr-2" />
                      Organizer
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => switchRole('attendee')}>
                      <span className="w-2 h-2 rounded-full bg-accent mr-2" />
                      Attendee
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut size={20} />
                </Button>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 p-4 lg:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-4 px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>© 2026 | Event Management System</p>
          <p>Designed & Developed by <span className="font-semibold text-foreground">Krish Kumawat</span></p>
        </div>
      </footer>
    </div>
  );
}
