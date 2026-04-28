export type FeatureItem = {
  title: string;
  description: string;
  icon: string;
};

export type HowItStep = {
  step: string;
  title: string;
  description: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
};

export type AppStoreBadge = {
  name: string;
  label: string;
  href: string;
};

export type TrustMetric = {
  value: string;
  label: string;
};

export const features: FeatureItem[] = [
  {
    title: 'Real-time road alerts',
    description: 'Get notified about potholes, closures, accidents, and high-risk stretches as soon as reports come in.',
    icon: 'AlertTriangle',
  },
  {
    title: 'Community-powered reporting',
    description: 'Drivers, commuters, and city teams can submit updates that help everyone make safer route decisions.',
    icon: 'Users',
  },
  {
    title: 'Smart route insights',
    description: 'Compare travel conditions, incident density, and confidence scores before you start your trip.',
    icon: 'Route',
  },
  {
    title: 'Verified information',
    description: 'We prioritize confirmed updates so you can trust the signal over the noise during peak traffic hours.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Mobile-first access',
    description: 'Quick reporting, search, and alerts are always within reach whether you are in the car or planning ahead.',
    icon: 'Smartphone',
  },
  {
    title: 'Easy city monitoring',
    description: 'Track hotspots, recurring issues, and service response trends across neighborhoods and major corridors.',
    icon: 'MapPinned',
  },
];

export const howItWorks: HowItStep[] = [
  {
    step: '01',
    title: 'Search a road or corridor',
    description: 'Look up streets, highways, or neighborhoods to see the latest public safety and condition updates.',
  },
  {
    step: '02',
    title: 'Review live conditions',
    description: 'Scan incident reports, hazard tags, and route summaries to understand what is happening now.',
  },
  {
    step: '03',
    title: 'Act with confidence',
    description: 'Choose the best route, save the area, or submit a new report to improve the map for everyone.',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: 'Amina Patel',
    role: 'Daily commuter',
    location: 'Austin, TX',
    quote: 'Road Watch saves me at least ten minutes every morning by helping me avoid closures and heavy incident zones.',
    rating: 5,
  },
  {
    name: 'Marcus Lee',
    role: 'Fleet coordinator',
    location: 'Atlanta, GA',
    quote: 'The reports are easy to scan, and the route intelligence makes dispatching drivers much more predictable.',
    rating: 5,
  },
  {
    name: 'Sofia Ramirez',
    role: 'Weekend traveler',
    location: 'San Diego, CA',
    quote: 'I love being able to search a street and instantly see what other drivers are saying before I head out.',
    rating: 4,
  },
];

export const appBadges: AppStoreBadge[] = [
  { name: 'App Store', label: 'Download on the App Store', href: '#' },
  { name: 'Google Play', label: 'Get it on Google Play', href: '#' },
];

export const trustMetrics: TrustMetric[] = [
  { value: '24/7', label: 'live monitoring' },
  { value: '12k+', label: 'verified reports' },
  { value: '98%', label: 'route confidence' },
];