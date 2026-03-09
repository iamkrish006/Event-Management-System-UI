import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Calendar, MapPin, ArrowRight, X } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { getRegistrationsByUser, getEventById } from '@/data/mockData';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function MyRegistrationsPage() {
  const { user } = useAuth();
  const registrations = user ? getRegistrationsByUser(user.id) : [];

  const handleCancelRegistration = (eventId: string) => {
    toast.success('Registration cancelled');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold">My Registrations</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your event registrations
          </p>
        </div>

        {/* Registrations list */}
        {registrations.length > 0 ? (
          <div className="space-y-4">
            {registrations.map((registration) => {
              const event = getEventById(registration.eventId);
              if (!event) return null;

              const isPast = new Date(event.eventDate) < new Date();
              const statusColors = {
                upcoming: 'bg-accent text-accent-foreground',
                completed: 'bg-muted text-muted-foreground',
                cancelled: 'bg-destructive text-destructive-foreground',
              };

              return (
                <Card key={registration.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      {/* Event image */}
                      <div className="sm:w-48 h-32 sm:h-auto gradient-primary relative flex-shrink-0">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Calendar className="w-12 h-12 text-primary-foreground/50" />
                        </div>
                      </div>

                      {/* Event details */}
                      <div className="flex-1 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className={cn('text-xs', statusColors[event.status])}>
                              {event.status}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {event.category}
                            </Badge>
                          </div>
                          <h3 className="text-lg font-display font-bold">{event.title}</h3>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {format(new Date(event.eventDate), 'MMM d, yyyy • h:mm a')}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Registered on {format(new Date(registration.registeredAt), 'MMM d, yyyy')}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex sm:flex-col gap-2">
                          <Link to={`/events/${event.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">
                              View <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                          </Link>
                          {event.status === 'upcoming' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:bg-destructive/10 flex-1"
                              onClick={() => handleCancelRegistration(event.id)}
                            >
                              <X className="w-4 h-4 mr-1" />
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No registrations yet</h3>
            <p className="text-muted-foreground mt-1 mb-4">
              Start exploring events and register for ones that interest you!
            </p>
            <Link to="/events">
              <Button className="gradient-primary text-primary-foreground">
                Browse Events
              </Button>
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
