import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  DollarSign, 
  Activity 
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockEvents, mockRegistrations } from '@/data/mockData';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Mock analytics data
const registrationTrend = [
  { month: 'Jan', registrations: 120 },
  { month: 'Feb', registrations: 180 },
  { month: 'Mar', registrations: 250 },
  { month: 'Apr', registrations: 220 },
  { month: 'May', registrations: 340 },
  { month: 'Jun', registrations: 410 },
];

const eventsByCategory = [
  { category: 'Technology', count: 12 },
  { category: 'Business', count: 8 },
  { category: 'Design', count: 6 },
  { category: 'Entertainment', count: 5 },
  { category: 'Education', count: 4 },
];

const usersByRole = [
  { name: 'Attendees', value: 2100, color: 'hsl(160 84% 39%)' },
  { name: 'Organizers', value: 180, color: 'hsl(239 84% 67%)' },
  { name: 'Admins', value: 20, color: 'hsl(0 84% 60%)' },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Overview of platform performance and metrics
          </p>
        </div>

        {/* Key metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Revenue"
            value="$124,500"
            change="+12.5%"
            isPositive
            icon={<DollarSign className="w-5 h-5" />}
          />
          <MetricCard
            title="Total Users"
            value="2,340"
            change="+8.2%"
            isPositive
            icon={<Users className="w-5 h-5" />}
          />
          <MetricCard
            title="Total Events"
            value={mockEvents.length.toString()}
            change="+23.1%"
            isPositive
            icon={<Calendar className="w-5 h-5" />}
          />
          <MetricCard
            title="Avg. Attendance"
            value="85%"
            change="-2.4%"
            isPositive={false}
            icon={<Activity className="w-5 h-5" />}
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Registration trend */}
          <Card>
            <CardHeader>
              <CardTitle>Registration Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={registrationTrend}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-muted-foreground text-xs" />
                    <YAxis className="text-muted-foreground text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.5rem'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="registrations" 
                      stroke="hsl(239 84% 67%)" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(239 84% 67%)', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Events by category */}
          <Card>
            <CardHeader>
              <CardTitle>Events by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={eventsByCategory} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis type="number" className="text-muted-foreground text-xs" />
                    <YAxis type="category" dataKey="category" className="text-muted-foreground text-xs" width={100} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.5rem'
                      }}
                    />
                    <Bar 
                      dataKey="count" 
                      fill="hsl(330 81% 60%)" 
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users by role */}
        <Card>
          <CardHeader>
            <CardTitle>Users by Role</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="h-64 w-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={usersByRole}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {usersByRole.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.5rem'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-4">
                {usersByRole.map((role) => (
                  <div key={role.name} className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: role.color }}
                    />
                    <span className="font-medium">{role.name}</span>
                    <span className="text-muted-foreground">({role.value.toLocaleString()})</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function MetricCard({ 
  title, 
  value, 
  change, 
  isPositive, 
  icon 
}: { 
  title: string; 
  value: string; 
  change: string; 
  isPositive: boolean;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{title}</span>
          <div className="p-2 rounded-lg bg-muted">{icon}</div>
        </div>
        <div className="text-3xl font-display font-bold">{value}</div>
        <div className={`flex items-center gap-1 mt-1 text-sm ${isPositive ? 'text-accent' : 'text-destructive'}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{change} from last month</span>
        </div>
      </CardContent>
    </Card>
  );
}
