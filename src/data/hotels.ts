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
  },
  {
    id: 'sheraton-university', name: 'Sheraton Philadelphia University City', brand: 'Sheraton',
    address: '3549 Chestnut St, Philadelphia, PA 19104', lat: 39.9548, lng: -75.1912, distanceFromCenter: 1.8,
    photos: ['https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80'],
    publicRateRange: { min: 169, max: 329 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 139, max: 279, minRooms: 10 },
    amenities: ['Pool', 'Fitness Center', 'Restaurant', 'Near Penn Campus'], roomCount: 332, rating: 4.1,
    contactPhone: '(215) 387-8000', contactEmail: 'events@sheratonuniversitycity.com',
    weddingCoordinator: 'David Park',
    description: 'Convenient University City location near Penn and Drexel.',
    priceVariation: { weekend: 1.15, holiday: 1.35, peak: 1.25, offPeak: 0.9 }
  },
  {
    id: 'hilton-penn', name: 'Hilton Inn at Penn', brand: 'Hilton',
    address: '3600 Sansom St, Philadelphia, PA 19104', lat: 39.9530, lng: -75.1958, distanceFromCenter: 2.1,
    photos: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'],
    publicRateRange: { min: 199, max: 389 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 169, max: 329, minRooms: 8 },
    amenities: ['On-Campus', 'Restaurant', 'Fitness Center', 'Business Center'], roomCount: 238, rating: 4.4,
    contactPhone: '(215) 222-0200', contactEmail: 'weddings@theinnatpenn.com',
    weddingCoordinator: 'Rachel Green',
    description: 'On UPenn campus, perfect for weddings with university connections.',
    priceVariation: { weekend: 1.2, holiday: 1.4, peak: 1.3, offPeak: 0.88 }
  },
  {
    id: 'courtyard-bensalem', name: 'Courtyard Philadelphia Bensalem', brand: 'Marriott',
    address: '3280 Tillman Dr, Bensalem, PA 19020', lat: 40.1012, lng: -74.9478, distanceFromCenter: 0.4,
    photos: ['https://images.unsplash.com/photo-1587213811864-46e59f6873b1?w=800&q=80'],
    publicRateRange: { min: 129, max: 229 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 109, max: 189, minRooms: 8 },
    amenities: ['Pool', 'Fitness Center', 'Bistro', 'Free Parking'], roomCount: 149, rating: 4.2,
    contactPhone: '(215) 633-1234', contactEmail: 'events@courtyard-bensalem.com',
    description: 'Affordable option with easy access to I-95 and Parx Casino.',
    priceVariation: { weekend: 1.15, holiday: 1.3, peak: 1.2, offPeak: 0.95 }
  },
  {
    id: 'hampton-bensalem', name: 'Hampton Inn Philadelphia/Bensalem', brand: 'Hilton',
    address: '3660 Street Rd, Bensalem, PA 19020', lat: 40.1078, lng: -74.9532, distanceFromCenter: 0.6,
    photos: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80'],
    publicRateRange: { min: 119, max: 199 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 99, max: 169, minRooms: 6 },
    amenities: ['Free Breakfast', 'Pool', 'Fitness Center', 'Free Parking'], roomCount: 108, rating: 4.3,
    contactPhone: '(215) 639-4600', contactEmail: 'groups@hamptonbensalem.com',
    description: 'Great value with complimentary hot breakfast for wedding guests.',
    priceVariation: { weekend: 1.12, holiday: 1.28, peak: 1.18, offPeak: 0.95 }
  },
  {
    id: 'doubletree-bensalem', name: 'DoubleTree by Hilton Philadelphia-Bensalem', brand: 'Hilton',
    address: '3400 Street Rd, Bensalem, PA 19020', lat: 40.1055, lng: -74.9489, distanceFromCenter: 0.5,
    photos: ['https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80'],
    publicRateRange: { min: 139, max: 259 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 119, max: 219, minRooms: 10 },
    amenities: ['Pool', 'Restaurant', 'Fitness Center', 'Event Space'], roomCount: 206, rating: 4.1,
    contactPhone: '(215) 638-1500', contactEmail: 'events@doubletreebensalem.com',
    weddingCoordinator: 'Linda Martinez',
    description: 'Full-service hotel with on-site wedding venues and catering.',
    priceVariation: { weekend: 1.18, holiday: 1.35, peak: 1.25, offPeak: 0.9 }
  },
  {
    id: 'sheraton-kop', name: 'Sheraton Valley Forge', brand: 'Sheraton',
    address: '480 N Gulph Rd, King of Prussia, PA 19406', lat: 40.0912, lng: -75.3765, distanceFromCenter: 0.8,
    photos: ['https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80'],
    publicRateRange: { min: 159, max: 299 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 129, max: 249, minRooms: 15 },
    amenities: ['Pool', 'Fitness Center', 'Restaurant', 'Near KoP Mall'], roomCount: 489, rating: 4.0,
    contactPhone: '(610) 337-2000', contactEmail: 'weddings@sheratonvalleyforge.com',
    weddingCoordinator: 'Thomas Wilson',
    description: 'Large suburban hotel ideal for guests who want to shop at KoP Mall.',
    priceVariation: { weekend: 1.15, holiday: 1.32, peak: 1.22, offPeak: 0.92 }
  },
  {
    id: 'crowne-plaza-kop', name: 'Crowne Plaza Philadelphia - King of Prussia', brand: 'IHG',
    address: '260 Mall Blvd, King of Prussia, PA 19406', lat: 40.0855, lng: -75.3912, distanceFromCenter: 0.5,
    photos: ['https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=800&q=80'],
    publicRateRange: { min: 149, max: 279 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 129, max: 239, minRooms: 10 },
    amenities: ['Pool', 'Fitness Center', 'Restaurant', 'Mall Access'], roomCount: 227, rating: 4.1,
    contactPhone: '(610) 265-7500', contactEmail: 'events@cpkingofprussia.com',
    description: 'Connected to King of Prussia Mall with convenient shuttle service.',
    priceVariation: { weekend: 1.18, holiday: 1.35, peak: 1.25, offPeak: 0.9 }
  },
  {
    id: 'hyatt-kop', name: 'Hyatt House Philadelphia/King of Prussia', brand: 'Hyatt',
    address: '440 American Ave, King of Prussia, PA 19406', lat: 40.0878, lng: -75.3845, distanceFromCenter: 0.6,
    photos: ['https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80'],
    publicRateRange: { min: 169, max: 309 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 139, max: 259, minRooms: 8 },
    amenities: ['Suites', 'Kitchen', 'Pool', 'Free Breakfast'], roomCount: 150, rating: 4.4,
    contactPhone: '(610) 992-1234', contactEmail: 'groups@hyatthousekop.com',
    description: 'Extended-stay suites perfect for families traveling to weddings.',
    priceVariation: { weekend: 1.12, holiday: 1.3, peak: 1.2, offPeak: 0.92 }
  },
  {
    id: 'crowne-plaza-cherryhill', name: 'Crowne Plaza Philadelphia - Cherry Hill', brand: 'IHG',
    address: '2349 W Marlton Pike, Cherry Hill, NJ 08002', lat: 39.9312, lng: -75.0298, distanceFromCenter: 0.4,
    photos: ['https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&q=80'],
    publicRateRange: { min: 139, max: 269 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 119, max: 229, minRooms: 10 },
    amenities: ['Pool', 'Fitness Center', 'Restaurant', 'Free Parking'], roomCount: 203, rating: 4.0,
    contactPhone: '(856) 665-6666', contactEmail: 'events@cpcherryhill.com',
    weddingCoordinator: 'Nancy Johnson',
    description: 'New Jersey option with easy access to Philadelphia via Ben Franklin Bridge.',
    priceVariation: { weekend: 1.15, holiday: 1.32, peak: 1.22, offPeak: 0.9 }
  },
  {
    id: 'hilton-cherryhill', name: 'Hilton Garden Inn Cherry Hill', brand: 'Hilton',
    address: '121 Springdale Rd, Cherry Hill, NJ 08003', lat: 39.9378, lng: -75.0245, distanceFromCenter: 0.6,
    photos: ['https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=800&q=80'],
    publicRateRange: { min: 129, max: 229 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 109, max: 189, minRooms: 8 },
    amenities: ['Pool', 'Restaurant', 'Fitness Center', 'Business Center'], roomCount: 142, rating: 4.3,
    contactPhone: '(856) 317-1900', contactEmail: 'groups@hgicherryhill.com',
    description: 'Modern Hilton property with competitive rates across the river.',
    priceVariation: { weekend: 1.12, holiday: 1.28, peak: 1.18, offPeak: 0.95 }
  },
  {
    id: 'marriott-airport', name: 'Philadelphia Airport Marriott', brand: 'Marriott',
    address: '1 Arrivals Rd, Philadelphia, PA 19153', lat: 39.8752, lng: -75.2412, distanceFromCenter: 0.2,
    photos: ['https://images.unsplash.com/photo-1529290130-4ca3753253ae?w=800&q=80'],
    publicRateRange: { min: 169, max: 329 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 139, max: 279, minRooms: 15 },
    amenities: ['Airport Connected', 'Fitness Center', 'Restaurant', 'Shuttle'], roomCount: 419, rating: 4.2,
    contactPhone: '(215) 492-9000', contactEmail: 'events@philadelphiaairportmarriott.com',
    weddingCoordinator: 'James Brown',
    description: 'Directly connected to PHL airport terminal - perfect for out-of-town guests.',
    priceVariation: { weekend: 1.1, holiday: 1.25, peak: 1.15, offPeak: 0.95 }
  },
  {
    id: 'embassy-airport', name: 'Embassy Suites Philadelphia Airport', brand: 'Hilton',
    address: '9000 Bartram Ave, Philadelphia, PA 19153', lat: 39.8698, lng: -75.2458, distanceFromCenter: 0.5,
    photos: ['https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80'],
    publicRateRange: { min: 179, max: 349 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 149, max: 289, minRooms: 10 },
    amenities: ['All Suites', 'Free Breakfast', 'Evening Reception', 'Pool'], roomCount: 263, rating: 4.3,
    contactPhone: '(215) 365-4500', contactEmail: 'groups@embassyairportphl.com',
    description: 'All-suite hotel with complimentary breakfast and evening reception.',
    priceVariation: { weekend: 1.12, holiday: 1.3, peak: 1.2, offPeak: 0.92 }
  },
  {
    id: 'renaissance-airport', name: 'Renaissance Philadelphia Airport Hotel', brand: 'Marriott',
    address: '500 Stevens Dr, Philadelphia, PA 19113', lat: 39.8712, lng: -75.2385, distanceFromCenter: 0.4,
    photos: ['https://images.unsplash.com/photo-1535827841776-24afc1e255ac?w=800&q=80'],
    publicRateRange: { min: 159, max: 299 }, weddingBlockAvailable: true,
    weddingBlockRateRange: { min: 129, max: 249, minRooms: 10 },
    amenities: ['Fitness Center', 'Restaurant', 'Business Center', 'Free Shuttle'], roomCount: 350, rating: 4.1,
    contactPhone: '(610) 521-5900', contactEmail: 'events@renaissanceairportphl.com',
    description: 'Upscale airport hotel with great value for destination wedding guests.',
    priceVariation: { weekend: 1.1, holiday: 1.28, peak: 1.18, offPeak: 0.95 }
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