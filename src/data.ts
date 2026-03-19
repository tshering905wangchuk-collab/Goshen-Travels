export interface Package {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
  rating: number;
}

export const PACKAGES: Package[] = [
  {
    id: 'bhutan-cultural',
    title: 'Bhutan Cultural Odyssey',
    destination: 'Bhutan',
    duration: '5 Days, 4 Nights',
    price: 'From $899',
    description: 'Explore the mystical monasteries and vibrant culture of Thimphu and Paro.',
    image: 'https://picsum.photos/seed/bhutan1/800/600',
    featured: true,
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala Backwater Bliss',
    destination: 'India',
    duration: '6 Days, 5 Nights',
    price: 'From $450',
    description: 'Relax in houseboats and explore the lush greenery of God\'s Own Country.',
    image: 'https://picsum.photos/seed/kerala/800/600',
    featured: true,
  },
  {
    id: 'bhutan-honeymoon',
    title: 'Himalayan Honeymoon',
    destination: 'Bhutan',
    duration: '7 Days, 6 Nights',
    price: 'From $1,299',
    description: 'A romantic escape to the heart of the Himalayas with private tours and luxury stays.',
    image: 'https://picsum.photos/seed/honeymoon/800/600',
    featured: true,
  },
  {
    id: 'golden-triangle',
    title: 'Golden Triangle Tour',
    destination: 'India',
    duration: '6 Days, 5 Nights',
    price: 'From $399',
    description: 'Discover the rich history of Delhi, Agra (Taj Mahal), and Jaipur.',
    image: 'https://picsum.photos/seed/india-history/800/600',
  },
  {
    id: 'sikkim-darjeeling',
    title: 'Sikkim & Darjeeling Heights',
    destination: 'India',
    duration: '5 Days, 4 Nights',
    price: 'From $350',
    description: 'Breathtaking views of Kanchenjunga and world-famous tea gardens.',
    image: 'https://picsum.photos/seed/sikkim/800/600',
  },
  {
    id: 'bhutan-adventure',
    title: 'Bhutan Trekking Adventure',
    destination: 'Bhutan',
    duration: '10 Days, 9 Nights',
    price: 'From $1,800',
    description: 'Challenge yourself with the Jomolhari trek and witness untouched nature.',
    image: 'https://picsum.photos/seed/trekking/800/600',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    location: 'Australia',
    text: 'Goshen Travels made our Bhutan trip so easy. The personalized itinerary was perfect for our budget and we felt so well taken care of.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Amit Sharma',
    location: 'India',
    text: 'Best value for money! We booked the Kerala package and everything from transport to hotels was top-notch. Highly recommended.',
    rating: 5,
  },
  {
    id: '3',
    name: 'David & Emily',
    location: 'UK',
    text: 'Our honeymoon in Bhutan was a dream come true. Stress-free planning and amazing guides. Thank you Goshen!',
    rating: 5,
  },
  {
    id: '4',
    name: 'Chen Wei',
    location: 'Singapore',
    text: 'Fast responses and very helpful. They customized our India tour exactly how we wanted it. Very professional.',
    rating: 4,
  },
  {
    id: '5',
    name: 'Maria Garcia',
    location: 'USA',
    text: 'I was worried about traveling solo to Bhutan, but Goshen Travels made me feel safe and welcome. An unforgettable experience.',
    rating: 5,
  }
];
