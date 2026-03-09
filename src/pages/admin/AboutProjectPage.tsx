/**
 * ============================================
 * Project: Event Management System
 * Developed By: Krish Kumawat
 * Year: 2026
 * Project Type: Academic Mini Project
 * ============================================
 */

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code2, 
  User, 
  Calendar, 
  Database, 
  Layers,
  GraduationCap,
  Server,
  Palette
} from 'lucide-react';
import { projectSettings, getProjectSetting } from '@/data/mockData';

export default function AboutProjectPage() {
  const projectInfo = [
    { 
      icon: <Layers className="w-5 h-5" />, 
      label: 'Project Name', 
      value: getProjectSetting('project_name'),
      color: 'bg-primary/10 text-primary'
    },
    { 
      icon: <User className="w-5 h-5" />, 
      label: 'Developed By', 
      value: getProjectSetting('developer_name'),
      color: 'bg-secondary/10 text-secondary'
    },
    { 
      icon: <GraduationCap className="w-5 h-5" />, 
      label: 'Project Type', 
      value: getProjectSetting('project_type'),
      color: 'bg-accent/10 text-accent'
    },
    { 
      icon: <Calendar className="w-5 h-5" />, 
      label: 'Year', 
      value: getProjectSetting('developed_year'),
      color: 'bg-warning/10 text-warning'
    },
  ];

  const technologies = getProjectSetting('technologies').split(', ');

  const techIcons: Record<string, React.ReactNode> = {
    'PHP': <Server className="w-4 h-4" />,
    'MySQL': <Database className="w-4 h-4" />,
    'HTML': <Code2 className="w-4 h-4" />,
    'CSS': <Palette className="w-4 h-4" />,
    'JavaScript': <Code2 className="w-4 h-4" />,
    'Bootstrap': <Layers className="w-4 h-4" />,
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl gradient-primary flex items-center justify-center">
            <Calendar className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-display font-bold">About This Project</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            This Event Management System is designed and developed as an academic mini project to demonstrate proficiency in web development technologies.
          </p>
        </div>

        {/* Project Info Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {projectInfo.map((info, index) => (
            <Card key={index} className="card-hover">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${info.color}`}>
                  {info.icon}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{info.label}</p>
                  <p className="text-lg font-display font-bold">{info.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technologies Used */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              Technologies Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm flex items-center gap-2"
                >
                  {techIcons[tech] || <Code2 className="w-4 h-4" />}
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Database Schema Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Database Structure (project_settings table)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Setting Key</th>
                    <th className="text-left py-3 px-4 font-semibold">Setting Value</th>
                  </tr>
                </thead>
                <tbody>
                  {projectSettings.map((setting) => (
                    <tr key={setting.id} className="border-b border-border/50 hover:bg-muted/50">
                      <td className="py-3 px-4">{setting.id}</td>
                      <td className="py-3 px-4">
                        <code className="px-2 py-1 bg-muted rounded text-xs">{setting.setting_key}</code>
                      </td>
                      <td className="py-3 px-4">{setting.setting_value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle>Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                'Role-based access control (Admin, Organizer, Attendee)',
                'Event CRUD operations with categories',
                'Featured events highlighting',
                'Smart event status (Upcoming, Ongoing, Completed)',
                'Event registration with capacity management',
                'Duplicate registration prevention',
                'User management for administrators',
                'Analytics and reporting dashboard',
                'Session timeout for security',
                'Responsive modern UI design',
              ].map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-2 h-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Developer Credit */}
        <Card className="gradient-dark text-primary-foreground overflow-hidden">
          <CardContent className="p-8 text-center">
            <p className="text-lg opacity-80 mb-2">Designed & Developed with ❤️ by</p>
            <h2 className="text-3xl font-display font-bold mb-4">Krish Kumawat</h2>
            <p className="text-sm opacity-70">Academic Mini Project • 2026</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
