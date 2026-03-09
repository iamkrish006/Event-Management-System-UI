/**
 * ============================================
 * Project: Event Management System
 * Developed By: Krish Kumawat
 * Year: 2026
 * Project Type: Academic Mini Project
 * ============================================
 */

export interface Event {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  location: string;
  capacity: number;
  registeredCount: number;
  organizerId: string;
  organizerName: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  image?: string;
  category: string;
  isFeatured: boolean;
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  registeredAt: string;
}

export interface UserStats {
  totalEvents: number;
  totalRegistrations: number;
  upcomingEvents: number;
  completedEvents: number;
}

// Project Settings - Simulating database table project_settings
export interface ProjectSetting {
  id: number;
  setting_key: string;
  setting_value: string;
}

export const projectSettings: ProjectSetting[] = [
  { id: 1, setting_key: 'project_name', setting_value: 'Event Management System' },
  { id: 2, setting_key: 'developer_name', setting_value: 'Krish Kumawat' },
  { id: 3, setting_key: 'developed_year', setting_value: '2026' },
  { id: 4, setting_key: 'project_type', setting_value: 'Academic Mini Project' },
  { id: 5, setting_key: 'technologies', setting_value: 'PHP, MySQL, HTML, CSS, JavaScript, Bootstrap' },
];

export const getProjectSetting = (key: string): string => {
  const setting = projectSettings.find(s => s.setting_key === key);
  return setting?.setting_value || '';
};

// Helper function to calculate event status based on date
export const calculateEventStatus = (eventDate: string, originalStatus: string): 'upcoming' | 'ongoing' | 'completed' | 'cancelled' => {
  if (originalStatus === 'cancelled') return 'cancelled';
  
  const now = new Date();
  const eventStart = new Date(eventDate);
  const eventEnd = new Date(eventStart.getTime() + 3 * 60 * 60 * 1000); // Assume 3 hour duration
  
  if (now < eventStart) return 'upcoming';
  if (now >= eventStart && now <= eventEnd) return 'ongoing';
  return 'completed';
};

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Summit 2026',
    description: 'Join us for the biggest tech conference of the year featuring keynotes from industry leaders, hands-on workshops, and networking opportunities.',
    eventDate: '2026-02-15T09:00:00',
    location: 'Convention Center, San Francisco',
    capacity: 500,
    registeredCount: 342,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'upcoming',
    category: 'Technology',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Design Workshop: UI/UX Fundamentals',
    description: 'A hands-on workshop covering the essential principles of user interface and user experience design.',
    eventDate: '2026-02-20T14:00:00',
    location: 'Creative Hub, New York',
    capacity: 50,
    registeredCount: 48,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'upcoming',
    category: 'Design',
    isFeatured: false,
  },
  {
    id: '3',
    title: 'Startup Pitch Night',
    description: 'Watch innovative startups pitch their ideas to a panel of investors and industry experts.',
    eventDate: '2026-02-25T18:00:00',
    location: 'Innovation Lab, Austin',
    capacity: 200,
    registeredCount: 156,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'upcoming',
    category: 'Business',
    isFeatured: true,
  },
  {
    id: '4',
    title: 'Annual Music Festival',
    description: 'Three days of live music featuring top artists from around the world.',
    eventDate: '2026-03-10T12:00:00',
    location: 'City Park, Los Angeles',
    capacity: 5000,
    registeredCount: 3200,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'upcoming',
    category: 'Entertainment',
    isFeatured: true,
  },
  {
    id: '5',
    title: 'AI & Machine Learning Conference',
    description: 'Explore the latest advancements in artificial intelligence and machine learning.',
    eventDate: '2026-01-10T09:00:00',
    location: 'Tech Campus, Seattle',
    capacity: 300,
    registeredCount: 300,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'completed',
    category: 'Technology',
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Photography Masterclass',
    description: 'Learn advanced photography techniques from award-winning photographers.',
    eventDate: '2026-03-05T10:00:00',
    location: 'Art Gallery, Chicago',
    capacity: 30,
    registeredCount: 28,
    organizerId: '2',
    organizerName: 'Event Organizer',
    status: 'upcoming',
    category: 'Arts',
    isFeatured: false,
  },
];

export const mockRegistrations: Registration[] = [
  {
    id: '1',
    eventId: '1',
    userId: '3',
    userName: 'John Attendee',
    userEmail: 'attendee@example.com',
    registeredAt: '2026-01-15T10:30:00',
  },
  {
    id: '2',
    eventId: '2',
    userId: '3',
    userName: 'John Attendee',
    userEmail: 'attendee@example.com',
    registeredAt: '2026-01-16T14:20:00',
  },
  {
    id: '3',
    eventId: '3',
    userId: '3',
    userName: 'John Attendee',
    userEmail: 'attendee@example.com',
    registeredAt: '2026-01-17T09:15:00',
  },
];

export const categories = [
  'Technology',
  'Design',
  'Business',
  'Entertainment',
  'Arts',
  'Sports',
  'Education',
  'Health',
];

export const getEventById = (id: string): Event | undefined => {
  return mockEvents.find(event => event.id === id);
};

export const getEventsByOrganizer = (organizerId: string): Event[] => {
  return mockEvents.filter(event => event.organizerId === organizerId);
};

export const getFeaturedEvents = (): Event[] => {
  return mockEvents.filter(event => event.isFeatured && event.status === 'upcoming');
};

export const getRegistrationsByUser = (userId: string): Registration[] => {
  return mockRegistrations.filter(reg => reg.userId === userId);
};

export const getRegistrationsByEvent = (eventId: string): Registration[] => {
  return mockRegistrations.filter(reg => reg.eventId === eventId);
};

export const isUserRegistered = (userId: string, eventId: string): boolean => {
  return mockRegistrations.some(reg => reg.userId === userId && reg.eventId === eventId);
};

export const getRemainingSeats = (event: Event): number => {
  return Math.max(0, event.capacity - event.registeredCount);
};

export const isEventFull = (event: Event): boolean => {
  return event.registeredCount >= event.capacity;
};
