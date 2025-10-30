export const APP_NAME = 'ALX Listing App';
export const PLACEHOLDER_IMAGE = '/assets/placeholder.jpg';

export type Listing = {
  id: string;
  title: string;
  location: string;
  imageSrc: string;
  pricePerNight: number;
  rating: number;
};

export const SAMPLE_LISTINGS: Listing[] = [
  {
    id: 'l1',
    title: 'Cozy Loft with City View',
    location: 'Casablanca, Morocco',
    imageSrc: '/assets/sample-1.jpg',
    pricePerNight: 78,
    rating: 4.7,
  },
  {
    id: 'l2',
    title: 'Beachfront Studio',
    location: 'Agadir, Morocco',
    imageSrc: '/assets/sample-2.jpg',
    pricePerNight: 92,
    rating: 4.8,
  },
  {
    id: 'l3',
    title: 'Modern Apartment Downtown',
    location: 'Marrakesh, Morocco',
    imageSrc: '/assets/sample-3.jpg',
    pricePerNight: 110,
    rating: 4.6,
  },
];
