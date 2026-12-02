export const initialUser = {
  name: 'Jordan Taylor',
  email: 'jordan.taylor@example.com',
  phone: '(415) 555-0198',
  location: 'San Francisco, CA',
  bio: 'Searching for a sunlit 3+ bedroom home with outdoor space near parks and transit.',
  avatar:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
};

export const initialTours = [
  {
    id: 'tour-1',
    propertyId: 'prop-101',
    date: '2026-12-06',
    time: '10:30 AM',
    type: 'In-Person',
    status: 'Upcoming',
    notes: 'Interested in the garden layout and garage EV setup.',
  },
  {
    id: 'tour-2',
    propertyId: 'prop-103',
    date: '2026-12-09',
    time: '2:00 PM',
    type: 'Virtual',
    status: 'Pending',
    notes: 'Video walkthrough with guest casita inspection.',
  },
  {
    id: 'tour-3',
    propertyId: 'prop-104',
    date: '2026-11-22',
    time: '11:00 AM',
    type: 'In-Person',
    status: 'Completed',
    notes: 'Great natural light on the top floor.',
  },
];

export const initialConversations = [
  {
    id: 'conv-1',
    propertyId: 'prop-101',
    agentName: 'Elena Vance',
    agentAvatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    lastUpdated: '10:15 AM',
    unread: true,
    messages: [
      {
        id: 'm-1',
        sender: 'agent',
        text: 'Hi Jordan! Thanks for reaching out about 2418 Vallejo St. Would you like to see the floor plan before Saturday’s tour?',
        time: '10:12 AM',
      },
      {
        id: 'm-2',
        sender: 'user',
        text: 'Yes, please! Also curious if the EV charger is 240V.',
        time: '10:14 AM',
      },
      {
        id: 'm-3',
        sender: 'agent',
        text: 'It is! A dedicated 240V NEMA 14-50 outlet is already installed in the 2-car garage.',
        time: '10:15 AM',
      },
    ],
  },
  {
    id: 'conv-2',
    propertyId: 'prop-102',
    agentName: 'Marcus Chen',
    agentAvatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    lastUpdated: 'Yesterday',
    unread: false,
    messages: [
      {
        id: 'm-4',
        sender: 'agent',
        text: 'Hello Jordan, HOA dues for Unit 14B include water, gas, concierge, and rooftop pool access.',
        time: 'Yesterday',
      },
    ],
  },
];

export const initialNotifications = [
  {
    id: 'notif-1',
    category: 'New Listing',
    title: 'New Match in Austin, TX',
    body: 'Warm Modern Villa with Courtyard Pool just listed at $1,620,000.',
    time: '18m ago',
    read: false,
    route: '/property/prop-103',
  },
  {
    id: 'notif-2',
    category: 'Price Drop',
    title: 'Price Reduced by $35,000',
    body: 'Craftsman Bungalow with Sunroom in Denver is now $749,000.',
    time: '2h ago',
    read: false,
    route: '/property/prop-106',
  },
  {
    id: 'notif-3',
    category: 'Tour Reminder',
    title: 'Upcoming Tour Confirmed',
    body: 'Your in-person tour at 2418 Vallejo St is set for Dec 6 at 10:30 AM.',
    time: 'Yesterday',
    read: true,
    route: '/tours',
  },
  {
    id: 'notif-4',
    category: 'Message',
    title: 'New message from Elena Vance',
    body: 'It is! A dedicated 240V NEMA 14-50 outlet is already installed...',
    time: 'Yesterday',
    read: true,
    route: '/messages',
  },
];

export const savedSearches = [
  { id: 'ss-1', label: 'San Francisco • 3+ Beds • House', count: 14 },
  { id: 'ss-2', label: 'Seattle • Waterfront Condos', count: 8 },
  { id: 'ss-3', label: 'For Rent • Pet Friendly • $3K–$4.5K', count: 19 },
];

export const helpFaqs = [
  {
    q: 'How do I schedule an in-person or virtual tour?',
    a: 'Open any property listing and tap "Schedule a Tour" in the bottom action bar. Choose your preferred date, time slot, and tour format to confirm locally.',
  },
  {
    q: 'Are my saved properties stored?',
    a: 'Yes. Favorited properties and custom collections are persisted in your browser’s localStorage so they remain available across page refreshes.',
  },
  {
    q: 'How many homes can I compare side by side?',
    a: 'You can select up to 3 saved properties from the Saved screen and view them side by side on the Compare screen, including highlighted differences.',
  },
  {
    q: 'Can I switch between Buy and Rent listings?',
    a: 'Yes! Use the Buy / Rent segmented control on the Home or Explore screens to filter listings by sale or rental availability.',
  },
  {
    q: 'Does this demo connect to a live MLS or server?',
    a: 'This is a strictly frontend UI application powered by local mock data and React state. No real messages, bookings, or payments are transmitted.',
  },
];
