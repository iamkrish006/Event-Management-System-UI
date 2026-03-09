/**
 * ============================================
 * Project: Event Management System
 * Developed By: Krish Kumawat
 * Year: 2026
 * Project Type: Academic Mini Project
 * ============================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  Clock, 
  ArrowUpRight,
  Plus,
  Star
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockEvents, mockRegistrations, getEventsByOrganizer, getRegistrationsByUser, getFeaturedEvents } from '@/data/mockData';
import { EventCard } from '@/components/events/EventCard';

export default function DashboardPage() {
  const { user } = useAuth();
  const featuredEvents = getFeaturedEvents();

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">
              Welcome back, {user.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your events today.
            </p>
          </div>
          {user.role === 'organizer' && (
            <Link to="/events/create">
              <Button className="gradient-primary text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            </Link>
          )}
        </div>

        {/* Stats cards */}
        {user.role === 'admin' && <AdminStats />}
        {user.role === 'organizer' && <OrganizerStats userId={user.id} />}
        {user.role === 'attendee' && <AttendeeStats userId={user.id} />}

        {/* Featured Events Section */}
        {featuredEvents.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-warning fill-warning" />
              <h2 className="text-xl font-display font-semibold">Featured Events</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.slice(0, 3).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {/* Recent events */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold">
              {user.role === 'attendee' ? 'Recommended Events' : 'Recent Events'}
            </h2>
            <Link to="/events" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockEvents.filter(e => !e.isFeatured).slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({ 
  title, 
  value, 
  icon, 
  trend, 
  trendUp,
  gradient 
}: { 
  title: string; 
  value: string | number; 
  icon: React.ReactNode; 
  trend?: string;
  trendUp?: boolean;
  gradient?: boolean;
}) {
  return (
    <Card className={`relative overflow-hidden ${gradient ? 'gradient-primary text-primary-foreground' : ''}`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className={`text-sm font-medium ${gradient ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg ${gradient ? 'bg-primary-foreground/20' : 'bg-muted'}`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-display font-bold">{value}</div>
        {trend && (
          <p className={`text-xs mt-1 flex items-center gap-1 ${gradient ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
            {trendUp ? (
              <TrendingUp className="w-3 h-3 text-accent" />
            ) : null}
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function AdminStats() {
  const totalEvents = mockEvents.length;
  const featuredCount = mockEvents.filter(e => e.isFeatured).length;
  const upcomingEvents = mockEvents.filter(e => e.status === 'upcoming').length;
  const totalCapacity = mockEvents.reduce((acc, e) => acc + e.registeredCount, 0);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Events"
        value={totalEvents}
        icon={<Calendar className="w-5 h-5" />}
        trend="+12% from last month"
        trendUp
        gradient
      />
      <StatCard
        title="Total Registrations"
        value={totalCapacity.toLocaleString()}
        icon={<Users className="w-5 h-5" />}
        trend="+23% from last month"
        trendUp
      />
      <StatCard
        title="Featured Events"
        value={featuredCount}
        icon={<Star className="w-5 h-5" />}
      />
      <StatCard
        title="Upcoming Events"
        value={upcomingEvents}
        icon={<Clock className="w-5 h-5" />}
      />
    </div>
  );
}

function OrganizerStats({ userId }: { userId: string }) {
  const myEvents = getEventsByOrganizer(userId);
  const totalRegistrations = myEvents.reduce((acc, e) => acc + e.registeredCount, 0);
  const upcomingEvents = myEvents.filter(e => e.status === 'upcoming').length;
  const featuredCount = myEvents.filter(e => e.isFeatured).length;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="My Events"
        value={myEvents.length}
        icon={<Calendar className="w-5 h-5" />}
        gradient
      />
      <StatCard
        title="Total Attendees"
        value={totalRegistrations.toLocaleString()}
        icon={<Users className="w-5 h-5" />}
        trend="+15% from last event"
        trendUp
      />
      <StatCard
        title="Featured"
        value={featuredCount}
        icon={<Star className="w-5 h-5" />}
      />
      <StatCard
        title="Upcoming"
        value={upcomingEvents}
        icon={<Clock className="w-5 h-5" />}
      />
    </div>
  );
}

function AttendeeStats({ userId }: { userId: string }) {
  const myRegistrations = getRegistrationsByUser(userId);
  const upcomingEvents = myRegistrations.filter(r => {
    const event = mockEvents.find(e => e.id === r.eventId);
    return event?.status === 'upcoming';
  }).length;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <StatCard
        title="My Registrations"
        value={myRegistrations.length}
        icon={<Calendar className="w-5 h-5" />}
        gradient
      />
      <StatCard
        title="Upcoming Events"
        value={upcomingEvents}
        icon={<Clock className="w-5 h-5" />}
      />
      <StatCard
        title="Events Attended"
        value={myRegistrations.length - upcomingEvents}
        icon={<TrendingUp className="w-5 h-5" />}
      />
    </div>
  );
}
