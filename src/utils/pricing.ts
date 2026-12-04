import type { Hotel, PriceLevel, DateRange } from '../types/hotel';
import { isWeekend, getMonth, format, eachDayOfInterval, differenceInDays } from 'date-fns';

const HOLIDAYS = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01', '2027-02-14', '2027-05-31', '2027-07-04'];
const PEAK_MONTHS = [5, 6, 9, 10];
const OFF_PEAK_MONTHS = [1, 2, 3, 11, 12];

export function isHoliday(date: Date): boolean {
  return HOLIDAYS.includes(format(date, 'yyyy-MM-dd'));
}

export function getPriceMultiplier(date: Date, priceVariation: Hotel['priceVariation']): number {
  if (isHoliday(date)) return priceVariation.holiday;
  if (isWeekend(date)) return priceVariation.weekend;
  const month = getMonth(date) + 1;
  if (PEAK_MONTHS.includes(month)) return priceVariation.peak;
  if (OFF_PEAK_MONTHS.includes(month)) return priceVariation.offPeak;
  return 1;
}

export function getEstimatedPrice(hotel: Hotel, date: Date, useBlockRate = false): number {
  const baseRange = useBlockRate && hotel.weddingBlockRateRange ? hotel.weddingBlockRateRange : hotel.publicRateRange;
  const basePrice = (baseRange.min + baseRange.max) / 2;
  return Math.round(basePrice * getPriceMultiplier(date, hotel.priceVariation));
}

export function getAveragePrice(hotel: Hotel, dateRange: DateRange, useBlockRate = false): number {
  const days = eachDayOfInterval({ start: dateRange.checkIn, end: dateRange.checkOut });
  if (days.length <= 1) return getEstimatedPrice(hotel, dateRange.checkIn, useBlockRate);
  const nightsOnly = days.slice(0, -1);
  const total = nightsOnly.reduce((sum, day) => sum + getEstimatedPrice(hotel, day, useBlockRate), 0);
  return Math.round(total / nightsOnly.length);
}

export function getTotalPrice(hotel: Hotel, dateRange: DateRange, useBlockRate = false): number {
  const days = eachDayOfInterval({ start: dateRange.checkIn, end: dateRange.checkOut });
  if (days.length <= 1) return getEstimatedPrice(hotel, dateRange.checkIn, useBlockRate);
  const nightsOnly = days.slice(0, -1);
  return nightsOnly.reduce((sum, day) => sum + getEstimatedPrice(hotel, day, useBlockRate), 0);
}

export function getNightCount(dateRange: DateRange): number {
  return Math.max(1, differenceInDays(dateRange.checkOut, dateRange.checkIn));
}

export function getPriceLevel(price: number, hotel: Hotel): PriceLevel {
  const minPrice = hotel.publicRateRange.min * hotel.priceVariation.offPeak;
  const maxPrice = hotel.publicRateRange.max * hotel.priceVariation.holiday;
  const range = maxPrice - minPrice;
  if (price <= minPrice + range * 0.33) return 'low';
  if (price >= minPrice + range * 0.66) return 'high';
  return 'medium';
}

export function getPriceLevelBgColor(level: PriceLevel): string {
  return level === 'low' ? 'bg-green-500' : level === 'medium' ? 'bg-yellow-500' : 'bg-red-500';
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
}