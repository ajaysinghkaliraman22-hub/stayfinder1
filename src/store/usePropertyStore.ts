import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Property {
  id: string;
  name: string;
  type: 'Flat' | 'PG';
  price: number;
  bhk: string; // '1BHK', '2BHK', '3BHK', 'N/A'
  location: string;
  amenities: string[]; // e.g., ['Wi-Fi', 'AC', 'Parking']
  virtualTourUrl?: string; // e.g., iframe link
  videoWalkthroughUrl?: string; // YouTube link
  imageUrl: string; // Cover image
}

interface PropertyState {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id'>) => void;
  deleteProperty: (id: string) => void;
}

const initialProperties: Property[] = [
  {
    id: '1',
    name: 'Luxury Skyline Apartment',
    type: 'Flat',
    price: 45000,
    bhk: '2BHK',
    location: 'Koramangala, Bangalore',
    amenities: ['Wi-Fi', 'AC', 'Parking', 'Gym'],
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
    virtualTourUrl: 'https://momento360.com/e/u/38c1a16629e4431e9c5ed96d3f3f01b3?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=75&size=medium',
  },
  {
    id: '2',
    name: 'Cozy Haven PG',
    type: 'PG',
    price: 12000,
    bhk: 'N/A',
    location: 'HSR Layout, Bangalore',
    amenities: ['Wi-Fi', 'Meals Included', 'Cleaning'],
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Serene Woods Flat',
    type: 'Flat',
    price: 60000,
    bhk: '3BHK',
    location: 'Indiranagar, Bangalore',
    amenities: ['Wi-Fi', 'AC', 'Parking', 'Swimming Pool'],
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1e5240980c?q=80&w=1980&auto=format&fit=crop',
    videoWalkthroughUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];

export const usePropertyStore = create<PropertyState>()(
  persist(
    (set) => ({
      properties: initialProperties,
      addProperty: (property) =>
        set((state) => ({
          properties: [
            ...state.properties,
            { ...property, id: Date.now().toString() },
          ],
        })),
      deleteProperty: (id) =>
        set((state) => ({
          properties: state.properties.filter((p) => p.id !== id),
        })),
    }),
    {
      name: 'property-storage',
    }
  )
);
