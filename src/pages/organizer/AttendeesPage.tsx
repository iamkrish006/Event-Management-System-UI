import React from 'react';
import { format } from 'date-fns';
import { Search, Download, Mail } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { mockEvents, mockRegistrations, getEventsByOrganizer } from '@/data/mockData';
import { toast } from 'sonner';

export default function AttendeesPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [eventFilter, setEventFilter] = React.useState<string>('all');

  const myEvents = user ? getEventsByOrganizer(user.id) : [];
  
  // Get all registrations for organizer's events
  const attendees = mockRegistrations.filter(reg => {
    const event = mockEvents.find(e => e.id === reg.eventId);
    if (!event) return false;
    
    const matchesSearch = reg.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEvent = eventFilter === 'all' || reg.eventId === eventFilter;

    return matchesSearch && matchesEvent;
  });

  const handleExport = () => {
    toast.success('Attendee list exported to CSV');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Attendees</h1>
            <p className="text-muted-foreground mt-1">
              View all registrations for your events
            </p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-display font-bold">{attendees.length}</div>
              <p className="text-sm text-muted-foreground">Total Registrations</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-display font-bold">{myEvents.length}</div>
              <p className="text-sm text-muted-foreground">Your Events</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-display font-bold">
                {myEvents.reduce((acc, e) => acc + e.registeredCount, 0)}
              </div>
              <p className="text-sm text-muted-foreground">Total Attendees</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search attendees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          <Select value={eventFilter} onValueChange={setEventFilter}>
            <SelectTrigger className="w-full sm:w-64 h-12">
              <SelectValue placeholder="Filter by event" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              {mockEvents.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  {event.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Attendees list */}
        <Card>
          <CardContent className="p-0">
            {attendees.length > 0 ? (
              <div className="divide-y">
                {attendees.map((registration) => {
                  const event = mockEvents.find(e => e.id === registration.eventId);
                  
                  return (
                    <div key={registration.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {registration.userName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{registration.userName}</p>
                          <p className="text-sm text-muted-foreground">{registration.userEmail}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {event?.title}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              Registered {format(new Date(registration.registeredAt), 'MMM d, yyyy')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No attendees found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
