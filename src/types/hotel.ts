export interface Hotel {
  id: string;
  name: string;
  brand: string;
  address: string;
  lat: number;
  lng: number;
  distanceFromCenter: number;
  photos: string[];
  publicRateRange: { min: number; max: number; };
  weddingBlockAvailable: boolean;
  weddingBlockRateRange?: { min: number; max: number; minRooms: number; };
  amenities: string[];
  roomCount: number;
  rating: number;
  contactPhone: string;
  contactEmail: string;
  weddingCoordinator?: string;
  description: string;
  priceVariation: PriceVariation;
}

export interface PriceVariation {
  weekend: number;
  holiday: number;
  peak: number;
  offPeak: number;
}

export interface DateRange {
  checkIn: Date;
  checkOut: Date;
}

export interface Filters {
  priceMin: number;
  priceMax: number;
  distanceMax: number;
  weddingBlockOnly: boolean;
}

export type PriceLevel = 'low' | 'medium' | 'high';