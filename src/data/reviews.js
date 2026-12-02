export const reviewsSummary = {
  overallRating: 4.8,
  totalReviews: 64,
  subRatings: [
    { label: 'Local Knowledge', score: 4.9 },
    { label: 'Process Expertise', score: 4.9 },
    { label: 'Responsiveness', score: 4.8 },
    { label: 'Negotiation Skills', score: 4.8 },
  ],
};

export const initialReviews = [
  {
    id: 'rev-1',
    author: 'Sarah & David M.',
    date: '2026-10-22',
    rating: 5,
    type: 'Seller',
    location: 'Chevy Chase, MD',
    summary: 'Sold 6% above asking in 7 days',
    comment:
      'Kathleen made selling our family home feel effortless. Her staging recommendations, pricing strategy, and calm handling of multiple offers resulted in a closing well above asking price.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Jonathan R.',
    date: '2026-09-30',
    rating: 5,
    type: 'Buyer',
    location: 'Olney, MD',
    summary: 'Incredible local knowledge & negotiation',
    comment:
      'Relocating from out of state was stressful until we started working with Kathleen. She knew every neighborhood nuance in Montgomery County and negotiated $22K in closing credits.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Elena K.',
    date: '2026-09-15',
    rating: 5,
    type: 'Seller',
    location: 'Frederick, MD',
    summary: 'Responsive, thorough, and proactive',
    comment:
      'Every question was answered within minutes. Kathleen coordinated contractors, photography, and inspections seamlessly while keeping us informed at every step.',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Marcus & Priya T.',
    date: '2026-08-28',
    rating: 5,
    type: 'Buyer',
    location: 'Bethesda, MD',
    summary: 'Found an off-market home in our top school zone',
    comment:
      'Her network within the Speicher Group and Real Broker gave us early access to a home before it ever hit the open market. We could not be happier.',
    verified: true,
  },
  {
    id: 'rev-5',
    author: 'Claire W.',
    date: '2026-07-24',
    rating: 4,
    type: 'Buyer',
    location: 'McLean, VA',
    summary: 'Steady guidance in a fast market',
    comment:
      'Northern Virginia bidding wars can be overwhelming, but Kathleen kept us grounded and helped us craft a winning offer without overextending.',
    verified: true,
  },
  {
    id: 'rev-6',
    author: 'Robert H.',
    date: '2026-06-18',
    rating: 5,
    type: 'Seller',
    location: 'Silver Spring, MD',
    summary: '20+ years of experience truly shows',
    comment:
      'From property management advice to final settlement, Kathleen anticipated every detail. Five offers over our first weekend and a stress-free closing.',
    verified: true,
  },
];
