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
import { format } from 'date-fns';
import { Calendar, MapPin, Users, ArrowRight, Star, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Event, getRemainingSeats, isEventFull, calculateEventStatus } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface EventCardProps {
  event: Event;
  showActions?: boolean;
}

export function EventCard({ event, showActions = true }: EventCardProps) {
  const remainingSeats = getRemainingSeats(event);
  const isFull = isEventFull(event);
  const fillPercentage = Math.min((event.registeredCount / event.capacity) * 100, 100);
  
  // Calculate dynamic status based on date
  const dynamicStatus = calculateEventStatus(event.eventDate, event.status);

  const statusColors: Record<string, string> = {
    upcoming: 'bg-accent text-accent-foreground',
    ongoing: 'bg-primary text-primary-foreground animate-pulse',
    completed: 'bg-muted text-muted-foreground',
    cancelled: 'bg-destructive text-destructive-foreground',
  };

  const categoryColors: Record<string, string> = {
    Technology: 'bg-primary/10 text-primary',
    Design: 'bg-secondary/10 text-secondary',
    Business: 'bg-warning/10 text-warning',
    Entertainment: 'bg-accent/10 text-accent',
    Arts: 'bg-primary/10 text-primary',
    Sports: 'bg-accent/10 text-accent',
    Education: 'bg-secondary/10 text-secondary',
    Health: 'bg-accent/10 text-accent',
  };

  return (
    <Card className={cn(
      "group card-hover overflow-hidden relative",
      event.isFeatured && "ring-2 ring-warning shadow-glow"
    )}>
      {/* Featured badge */}
      {event.isFeatured && (
        <div className="absolute top-0 right-0 z-10">
          <div className="bg-warning text-warning-foreground px-3 py-1 text-xs font-bold flex items-center gap-1 rounded-bl-lg">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        </div>
      )}

      {/* Event image placeholder */}
      <div className={cn(
        "h-40 relative overflow-hidden",
        event.isFeatured ? "bg-gradient-to-br from-warning via-primary to-secondary" : "gradient-primary"
      )}>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge className={cn('text-xs', statusColors[dynamicStatus])}>
            {dynamicStatus}
          </Badge>
          <Badge className={cn('text-xs', categoryColors[event.category] || 'bg-muted text-muted-foreground')}>
            {event.category}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-display font-bold text-primary-foreground line-clamp-2">
            {event.title}
          </h3>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 text-primary" />
          <span>{format(new Date(event.eventDate), 'MMM d, yyyy • h:mm a')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 text-secondary" />
          <span className="truncate">{event.location}</span>
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4 text-accent" />
              <span>{event.registeredCount} / {event.capacity}</span>
            </div>
            {isFull ? (
              <Badge variant="outline" className="text-destructive border-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Full
              </Badge>
            ) : remainingSeats <= 10 ? (
              <Badge variant="outline" className="text-warning border-warning">
                {remainingSeats} seats left
              </Badge>
            ) : null}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-500",
                fillPercentage >= 90 ? "bg-destructive" : fillPercentage >= 70 ? "bg-warning" : "bg-accent"
              )}
              style={{ width: `${fillPercentage}%` }}
            />
          </div>
          {/* Remaining seats text */}
          <p className="text-xs text-muted-foreground">
            {isFull ? (
              <span className="text-destructive font-medium">Registration closed - Event is full</span>
            ) : (
              <span>{remainingSeats} seats remaining</span>
            )}
          </p>
        </div>
      </CardContent>

      {showActions && (
        <CardFooter className="p-4 pt-0">
          <Link to={`/events/${event.id}`} className="w-full">
            <Button 
              variant="outline" 
              className={cn(
                "w-full transition-colors",
                event.isFeatured 
                  ? "group-hover:bg-warning group-hover:text-warning-foreground" 
                  : "group-hover:bg-primary group-hover:text-primary-foreground"
              )}
            >
              View Details
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
