const callerNames = [
  'John Smith', 'Sarah Johnson', 'Mike Davis', 'Emily Brown', 'David Wilson',
  'Jessica Miller', 'Ryan Garcia', 'Ashley Martinez', 'Kevin Lee', 'Amanda Taylor',
  'Chris Anderson', 'Lauren Thomas', 'Brandon White', 'Nicole Clark', 'Tyler Rodriguez',
  'Stephanie Lewis', 'Justin Hall', 'Megan Walker', 'Aaron Young', 'Kayla Allen'
];

const businessScenarios = [
  {
    intent: 'General Inquiry',
    summaries: [
      'Customer asked about business hours and services',
      'Caller inquired about location and parking availability',
      'General questions about company background and history',
      'Asked for contact information for specific departments',
      'Inquired about accessibility options and accommodations'
    ],
    sentiment: ['positive', 'neutral']
  },
  {
    intent: 'Appointment Booking',
    summaries: [
      'Scheduled consultation for next Tuesday at 2 PM',
      'Booked follow-up appointment for Thursday morning',
      'Requested emergency appointment - scheduled for today',
      'Rescheduled existing appointment to next week',
      'Canceled appointment and rebooked for different date'
    ],
    sentiment: ['positive']
  },
  {
    intent: 'Product Inquiry',
    summaries: [
      'Asked about product features and specifications',
      'Inquired about pricing and available packages',
      'Wanted to compare different service options',
      'Asked about warranty and support policies',
      'Requested product demonstration or trial'
    ],
    sentiment: ['positive', 'neutral']
  },
  {
    intent: 'Sales Lead',
    summaries: [
      'Interested in bulk purchase - requested quote',
      'Potential corporate client seeking partnership',
      'Referral from existing customer - very interested',
      'Asked about enterprise pricing and contracts',
      'Wants to schedule sales presentation next week'
    ],
    sentiment: ['positive']
  },
  {
    intent: 'Support Request',
    summaries: [
      'Technical issue - transferred to support team',
      'Billing question - provided account information',
      'Requested password reset and account recovery',
      'Reported service outage - escalated to engineering',
      'Asked for help with product setup and configuration'
    ],
    sentiment: ['neutral', 'negative']
  },
  {
    intent: 'Complaint',
    summaries: [
      'Unsatisfied with service - escalated to manager',
      'Delivery was late - provided tracking information',
      'Product quality issue - processing return/refund',
      'Poor customer service experience - filed complaint',
      'Billing error - investigating and will follow up'
    ],
    sentiment: ['negative']
  },
  {
    intent: 'Follow-up',
    summaries: [
      'Following up on previous inquiry - provided update',
      'Checking status of submitted request',
      'Wanted confirmation of appointment details',
      'Asked about progress on ongoing project',
      'Confirming receipt of important documents'
    ],
    sentiment: ['neutral', 'positive']
  },
  {
    intent: 'Partnership',
    summaries: [
      'Business development opportunity discussed',
      'Vendor inquiry - requested partnership information',
      'Collaboration proposal - scheduled follow-up meeting',
      'Joint venture discussion - very promising',
      'Supplier inquiry - forwarded to procurement team'
    ],
    sentiment: ['positive']
  }
];

const phoneAreaCodes = ['555', '420', '312', '415', '202', '213', '718', '305', '404', '503'];

export const generateRandomCall = () => {
  const scenario = businessScenarios[Math.floor(Math.random() * businessScenarios.length)];
  const sentiment = scenario.sentiment[Math.floor(Math.random() * scenario.sentiment.length)];
  const summary = scenario.summaries[Math.floor(Math.random() * scenario.summaries.length)];
  const caller = callerNames[Math.floor(Math.random() * callerNames.length)];
  const areaCode = phoneAreaCodes[Math.floor(Math.random() * phoneAreaCodes.length)];
  const exchange = Math.floor(Math.random() * 800) + 200;
  const number = Math.floor(Math.random() * 9000) + 1000;
  
  // Generate realistic call duration (30 seconds to 8 minutes)
  const totalSeconds = Math.floor(Math.random() * 450) + 30;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const duration = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  
  return {
    id: Date.now() + Math.random(),
    time: 'Just now',
    phoneNumber: `+1 (${areaCode}) ${exchange}-${number}`,
    duration,
    status: 'handled',
    summary,
    sentiment,
    caller,
    intent: scenario.intent
  };
};

export const generateCallHistory = (count = 10) => {
  const calls = [];
  const timeLabels = [
    '2 minutes ago', '8 minutes ago', '15 minutes ago', '23 minutes ago', 
    '31 minutes ago', '45 minutes ago', '1 hour ago', '1.5 hours ago', 
    '2 hours ago', '2.5 hours ago'
  ];
  
  for (let i = 0; i < count; i++) {
    const call = generateRandomCall();
    call.time = timeLabels[i] || `${Math.floor(Math.random() * 5) + 3} hours ago`;
    calls.push(call);
  }
  
  return calls;
};

// Generate realistic statistics based on current calls
export const generateStatsFromCalls = (calls) => {
  const totalCalls = calls.length;
  const handledCalls = calls.filter(call => call.status === 'handled').length;
  const positiveCount = calls.filter(call => call.sentiment === 'positive').length;
  
  // Calculate average duration
  const totalDurationSeconds = calls.reduce((total, call) => {
    const [minutes, seconds] = call.duration.split(':').map(Number);
    return total + (minutes * 60) + seconds;
  }, 0);
  
  const avgSeconds = Math.floor(totalDurationSeconds / totalCalls);
  const avgMinutes = Math.floor(avgSeconds / 60);
  const avgRemainingSeconds = avgSeconds % 60;
  
  return {
    totalCallsToday: totalCalls + Math.floor(Math.random() * 20) + 25,
    missedCalls: Math.floor(Math.random() * 3),
    avgDuration: `${avgMinutes}:${avgRemainingSeconds.toString().padStart(2, '0')}`,
    satisfactionRate: Math.floor((positiveCount / totalCalls) * 100),
    callsThisWeek: totalCalls + Math.floor(Math.random() * 200) + 200,
    callsThisMonth: totalCalls + Math.floor(Math.random() * 800) + 800,
    peakHour: ['9-10 AM', '11 AM-12 PM', '2-3 PM', '3-4 PM'][Math.floor(Math.random() * 4)],
    responseRate: handledCalls === totalCalls ? 100 : Math.floor((handledCalls / totalCalls) * 100)
  };
};