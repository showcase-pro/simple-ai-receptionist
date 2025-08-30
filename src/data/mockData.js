export const mockCalls = [
  {
    id: 1,
    time: '2 minutes ago',
    phoneNumber: '+1 (555) 123-4567',
    duration: '2:34',
    status: 'handled',
    summary: 'Customer inquired about business hours and pricing',
    sentiment: 'positive',
    caller: 'John Smith',
    intent: 'General Inquiry'
  },
  {
    id: 2,
    time: '15 minutes ago',
    phoneNumber: '+1 (555) 234-5678',
    duration: '4:12',
    status: 'handled',
    summary: 'Scheduled appointment for next Tuesday at 2 PM',
    sentiment: 'positive',
    caller: 'Sarah Johnson',
    intent: 'Appointment Booking'
  },
  {
    id: 3,
    time: '45 minutes ago',
    phoneNumber: '+1 (555) 345-6789',
    duration: '1:45',
    status: 'handled',
    summary: 'Asked about product availability and delivery options',
    sentiment: 'neutral',
    caller: 'Mike Davis',
    intent: 'Product Inquiry'
  },
  {
    id: 4,
    time: '1 hour ago',
    phoneNumber: '+1 (555) 456-7890',
    duration: '3:21',
    status: 'handled',
    summary: 'Requested callback from sales team regarding bulk order',
    sentiment: 'positive',
    caller: 'Emily Brown',
    intent: 'Sales Lead'
  },
  {
    id: 5,
    time: '2 hours ago',
    phoneNumber: '+1 (555) 567-8901',
    duration: '0:45',
    status: 'handled',
    summary: 'Wrong number - politely redirected',
    sentiment: 'neutral',
    caller: 'Unknown',
    intent: 'Wrong Number'
  }
];

export const mockStats = {
  totalCallsToday: 47,
  missedCalls: 0,
  avgDuration: '2:18',
  satisfactionRate: 96,
  callsThisWeek: 312,
  callsThisMonth: 1284,
  peakHour: '2-3 PM',
  responseRate: 100
};

export const mockSettings = {
  businessName: 'Acme Corporation',
  greeting: 'Thank you for calling Acme Corporation. How may I assist you today?',
  businessHours: {
    monday: { open: '9:00 AM', close: '5:00 PM' },
    tuesday: { open: '9:00 AM', close: '5:00 PM' },
    wednesday: { open: '9:00 AM', close: '5:00 PM' },
    thursday: { open: '9:00 AM', close: '5:00 PM' },
    friday: { open: '9:00 AM', close: '5:00 PM' },
    saturday: { open: '10:00 AM', close: '2:00 PM' },
    sunday: { open: 'Closed', close: 'Closed' }
  },
  voiceStyle: 'Professional',
  language: 'English',
  phoneNumber: '+1 (555) 000-1234',
  afterHoursMessage: 'Thank you for calling. Our office is currently closed. Please call back during business hours or leave a message.',
  integrations: {
    calendar: true,
    crm: false,
    email: true
  }
};

export const chartData = [
  { time: '8 AM', calls: 4 },
  { time: '9 AM', calls: 8 },
  { time: '10 AM', calls: 12 },
  { time: '11 AM', calls: 15 },
  { time: '12 PM', calls: 10 },
  { time: '1 PM', calls: 14 },
  { time: '2 PM', calls: 18 },
  { time: '3 PM', calls: 16 },
  { time: '4 PM', calls: 11 },
  { time: '5 PM', calls: 7 },
  { time: '6 PM', calls: 3 }
];

export const weeklyData = [
  { day: 'Mon', calls: 45 },
  { day: 'Tue', calls: 52 },
  { day: 'Wed', calls: 48 },
  { day: 'Thu', calls: 61 },
  { day: 'Fri', calls: 58 },
  { day: 'Sat', calls: 32 },
  { day: 'Sun', calls: 16 }
];