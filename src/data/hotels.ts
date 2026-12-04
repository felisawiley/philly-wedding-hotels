import type { Hotel } from '../types/hotel';

export const hotels: Hotel[] = [
  {
    id: 'marriott-downtown', name: 'Philadelphia Marriott Downtown', brand: 'Marriott',
    address: '1201 Market St, Philadelphia, PA 19107', lat: 39.9527, lng: -75.1601, distanceFromCenter: 0.3,
    photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'],
    publicRateRange: { min: 229, max: 459 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 189, max: 379, minRooms: 10 },
    amenities: ['Spa', 'Fitness Center', 'Restaurant', 'Pool'], roomCount: 1408, rating: 4.3,
    contactPhone: '(215) 625-2900', contactEmail: 'weddings@philadelphiamarriott.com',
    weddingCoordinator: 'Sarah Mitchell',
    description: 'The largest hotel in Pennsylvania, perfect for large wedding parties.',
    priceVariation: { weekend: 1.3, holiday: 1.5, peak: 1.4, offPeak: 0.85 }
  },
  {
    id: 'kimpton-monaco', name: 'Kimpton Hotel Monaco Philadelphia', brand: 'Kimpton',
    address: '433 Chestnut St, Philadelphia, PA 19106', lat: 39.9492, lng: -75.1486, distanceFromCenter: 1.0,
    photos: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80'],
    publicRateRange: { min: 269, max: 499 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 219, max: 429, minRooms: 8 },
    amenities: ['Pet Friendly', 'Wine Hour', 'Fitness Center', 'Historic Building'], roomCount: 268, rating: 4.6,
    contactPhone: '(215) 925-2111', contactEmail: 'events.monaco.philadelphia@kimpton.com',
    weddingCoordinator: 'Jennifer Adams',
    description: 'Boutique hotel in historic Old City with exceptional service.',
    priceVariation: { weekend: 1.25, holiday: 1.45, peak: 1.35, offPeak: 0.9 }
  },
  {
    id: 'ritz-carlton', name: 'The Ritz-Carlton, Philadelphia', brand: 'Ritz-Carlton',
    address: '10 Avenue of the Arts, Philadelphia, PA 19102', lat: 39.9512, lng: -75.1636, distanceFromCenter: 0.1,
    photos: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80'],
    publicRateRange: { min: 399, max: 799 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 329, max: 649, minRooms: 15 },
    amenities: ['Luxury Spa', 'Fine Dining', 'Fitness Center', 'Club Level'], roomCount: 299, rating: 4.7,
    contactPhone: '(215) 523-8000', contactEmail: 'rc.phlrz.leads@ritzcarlton.com',
    weddingCoordinator: 'Elizabeth Warren',
    description: 'Premier luxury hotel with stunning rotunda ceremony venue.',
    priceVariation: { weekend: 1.35, holiday: 1.55, peak: 1.45, offPeak: 0.85 }
  },
  {
    id: 'four-seasons', name: 'Four Seasons Hotel Philadelphia', brand: 'Four Seasons',
    address: '1 N 19th St, Philadelphia, PA 19103', lat: 39.9544, lng: -75.1721, distanceFromCenter: 0.5,
    photos: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'],
    publicRateRange: { min: 495, max: 1095 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 395, max: 895, minRooms: 20 },
    amenities: ['Rooftop Pool', 'Luxury Spa', 'Jean-Georges Restaurant', 'Sky-High Views'], roomCount: 219, rating: 4.8,
    contactPhone: '(215) 419-5000', contactEmail: 'weddings.philadelphia@fourseasons.com',
    weddingCoordinator: 'Victoria Sterling',
    description: 'Newest luxury hotel at top of Comcast Technology Center with unparalleled views.',
    priceVariation: { weekend: 1.4, holiday: 1.6, peak: 1.5, offPeak: 0.8 }
  },
  {
    id: 'westin-philadelphia', name: 'The Westin Philadelphia', brand: 'Westin',
    address: '99 S 17th St, Philadelphia, PA 19103', lat: 39.9513, lng: -75.1686, distanceFromCenter: 0.2,
    photos: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'],
    publicRateRange: { min: 219, max: 429 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 179, max: 359, minRooms: 10 },
    amenities: ['Heavenly Bed', 'Fitness Center', 'Restaurant', 'Near Rittenhouse'], roomCount: 294, rating: 4.4,
    contactPhone: '(215) 563-1600', contactEmail: 'events@westinphiladelphia.com',
    weddingCoordinator: 'Amanda Rodriguez',
    description: 'Steps from Rittenhouse Square with modern amenities.',
    priceVariation: { weekend: 1.22, holiday: 1.42, peak: 1.32, offPeak: 0.92 }
  },
  {
    id: 'loews-philadelphia', name: 'Loews Philadelphia Hotel', brand: 'Loews',
    address: '1200 Market St, Philadelphia, PA 19107', lat: 39.9524, lng: -75.1607, distanceFromCenter: 0.3,
    photos: ['https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80'],
    publicRateRange: { min: 249, max: 479 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 199, max: 399, minRooms: 10 },
    amenities: ['Spa', 'Fitness Center', 'Restaurant', 'Art Deco Architecture'], roomCount: 581, rating: 4.5,
    contactPhone: '(215) 627-1200', contactEmail: 'weddings@loewshotels.com',
    weddingCoordinator: 'Michael Chen',
    description: 'Iconic Art Deco landmark with stunning city views.',
    priceVariation: { weekend: 1.28, holiday: 1.48, peak: 1.38, offPeak: 0.88 }
  },
  {
    id: 'aloft-downtown', name: 'Aloft Philadelphia Downtown', brand: 'Marriott',
    address: '101 N Broad St, Philadelphia, PA 19107', lat: 39.9538, lng: -75.1627, distanceFromCenter: 0.3,
    photos: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80'],
    publicRateRange: { min: 149, max: 289 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 129, max: 249, minRooms: 8 },
    amenities: ['Modern Design', 'WXYZ Bar', 'Fitness Center', 'Pet Friendly'], roomCount: 177, rating: 4.2,
    contactPhone: '(215) 607-2020', contactEmail: 'events@aloftphiladelphiadowntown.com',
    description: 'Hip, modern hotel with great value for younger wedding parties.',
    priceVariation: { weekend: 1.18, holiday: 1.35, peak: 1.25, offPeak: 0.95 }
  },
  {
    id: 'sofitel-philadelphia', name: 'Sofitel Philadelphia', brand: 'Sofitel',
    address: '120 S 17th St, Philadelphia, PA 19103', lat: 39.9499, lng: -75.1680, distanceFromCenter: 0.3,
    photos: ['https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80'],
    publicRateRange: { min: 279, max: 519 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 229, max: 439, minRooms: 10 },
    amenities: ['French Cuisine', 'Fitness Center', 'Liberte Lounge', 'Rittenhouse Views'], roomCount: 306, rating: 4.5,
    contactPhone: '(215) 569-8300', contactEmail: 'events@sofitel-philadelphia.com',
    weddingCoordinator: 'Marie Dubois',
    description: 'French elegance meets Philadelphia charm at Rittenhouse Square.',
    priceVariation: { weekend: 1.26, holiday: 1.46, peak: 1.36, offPeak: 0.88 }
  }
];

export const DEFAULT_CENTER = { lat: 39.9526, lng: -75.1652 };

export function getHotelsInRadius(centerLat: number, centerLng: number, radiusMiles: number): Hotel[] {
  const R = 3959;
  return hotels.map(hotel => {
    const dLat = (hotel.lat - centerLat) * Math.PI / 180;
    const dLon = (hotel.lng - centerLng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(centerLat * Math.PI / 180) * Math.cos(hotel.lat * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const dist = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)) * 10) / 10;
    return { ...hotel, distanceFromCenter: dist };
  }).filter(h => h.distanceFromCenter <= radiusMiles);
}