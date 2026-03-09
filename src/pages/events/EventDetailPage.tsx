import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  ArrowLeft, 
  Edit, 
  Trash2,
  CheckCircle,
  User,
  Share2
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { getEventById, isUserRegistered, getRegistrationsByEvent } from '@/data/mockData';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(() => 
    user ? isUserRegistered(user.id, id || '') : false
  );

  const event = getEventById(id || '');
  const registrations = getRegistrationsByEvent(id || '');

  if (!event) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-display font-bold">Event not found</h2>
          <p className="text-muted-foreground mt-2">The event you're looking for doesn't exist.</p>
          <Link to="/events">
            <Button className="mt-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Events
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const isFull = event.registeredCount >= event.capacity;
  const isOrganizer = user?.id === event.organizerId || user?.role === 'organizer';
  const isAdmin = user?.role === 'admin';
  const canRegister = user?.role === 'attendee' && !isRegistered && !isFull && event.status === 'upcoming';
  const fillPercentage = Math.min((event.registeredCount / event.capacity) * 100, 100);

  const handleRegister = () => {
    setIsRegistered(true);
    toast.success('Successfully registered for the event!');
  };

  const handleUnregister = () => {
    setIsRegistered(false);
    toast.success('Registration cancelled');
  };

  const handleDelete = () => {
    toast.success('Event deleted successfully');
    navigate('/events');
  };

  const statusColors = {
    upcoming: 'bg-accent text-accent-foreground',
    completed: 'bg-muted text-muted-foreground',
    cancelled: 'bg-destructive text-destructive-foreground',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Back button */}
        <Link to="/events" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Link>

        {/* Event header */}
        <div className="relative h-64 rounded-2xl overflow-hidden gradient-primary">
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className={cn('text-xs', statusColors[event.status])}>
                {event.status}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {event.category}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
              {event.title}
            </h1>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date & Time</p>
                    <p className="font-semibold">{format(new Date(event.eventDate), 'MMM d, yyyy')}</p>
                    <p className="text-sm text-muted-foreground">{format(new Date(event.eventDate), 'h:mm a')}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold">{event.location}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </CardContent>
            </Card>

            {/* Organizer actions */}
            {(isOrganizer || isAdmin) && (
              <Card>
                <CardHeader>
                  <CardTitle>Event Management</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                  <Link to={`/events/${event.id}/edit`}>
                    <Button variant="outline">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Event
                    </Button>
                  </Link>
                  <Button variant="outline" className="text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={handleDelete}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Event
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Attendees list (for organizers) */}
            {(isOrganizer || isAdmin) && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Registered Attendees</CardTitle>
                  <Badge variant="secondary">{registrations.length}</Badge>
                </CardHeader>
                <CardContent>
                  {registrations.length > 0 ? (
                    <div className="space-y-3">
                      {registrations.map((reg) => (
                        <div key={reg.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>{reg.userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{reg.userName}</p>
                              <p className="text-sm text-muted-foreground">{reg.userEmail}</p>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(reg.registeredAt), 'MMM d, yyyy')}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No registrations yet</p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Registration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Capacity */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-medium">{event.registeredCount} / {event.capacity}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        fillPercentage >= 90 ? "bg-destructive" : fillPercentage >= 70 ? "bg-warning" : "bg-accent"
                      )}
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {event.capacity - event.registeredCount} spots remaining
                  </p>
                </div>

                {/* Organizer */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {event.organizerName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm text-muted-foreground">Organized by</p>
                    <p className="font-medium">{event.organizerName}</p>
                  </div>
                </div>

                {/* Action button */}
                {user?.role === 'attendee' && (
                  <>
                    {isRegistered ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/10 text-accent">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-medium">You're registered!</span>
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full text-destructive hover:bg-destructive hover:text-destructive-foreground"
                          onClick={handleUnregister}
                        >
                          Cancel Registration
                        </Button>
                      </div>
                    ) : isFull ? (
                      <Button disabled className="w-full">
                        Event is Full
                      </Button>
                    ) : event.status !== 'upcoming' ? (
                      <Button disabled className="w-full">
                        Registration Closed
                      </Button>
                    ) : (
                      <Button className="w-full gradient-primary text-primary-foreground" onClick={handleRegister}>
                        Register Now
                      </Button>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
