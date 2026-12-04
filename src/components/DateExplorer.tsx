import { useState, useMemo, useCallback } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWithinInterval, addMonths, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import type { Hotel, DateRange } from '../types/hotel';
import { getEstimatedPrice, getPriceLevel, getPriceLevelBgColor, getNightCount } from '../utils/pricing';

interface DateExplorerProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  selectedHotel?: Hotel;
  hotels: Hotel[];
}

export function DateExplorer({ dateRange, onDateRangeChange, selectedHotel, hotels }: DateExplorerProps) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(dateRange.checkIn));
  const [selectingStart, setSelectingStart] = useState(true);

  const days = useMemo(() => eachDayOfInterval({ start: startOfMonth(currentMonth), end: endOfMonth(currentMonth) }), [currentMonth]);
  const startOffset = useMemo(() => startOfMonth(currentMonth).getDay(), [currentMonth]);

  const getAveragePriceForDay = useCallback((date: Date): number => {
    if (selectedHotel) return getEstimatedPrice(selectedHotel, date);
    return Math.round(hotels.reduce((sum, h) => sum + getEstimatedPrice(h, date), 0) / hotels.length);
  }, [selectedHotel, hotels]);

  const handleDayClick = (date: Date) => {
    if (selectingStart) {
      onDateRangeChange({ checkIn: date, checkOut: addDays(date, 2) });
      setSelectingStart(false);
    } else {
      if (date > dateRange.checkIn) onDateRangeChange({ ...dateRange, checkOut: date });
      else onDateRangeChange({ checkIn: date, checkOut: addDays(date, 2) });
      setSelectingStart(true);
    }
  };

  const isInRange = (date: Date) => isWithinInterval(date, { start: dateRange.checkIn, end: dateRange.checkOut }) && !isSameDay(date, dateRange.checkIn) && !isSameDay(date, dateRange.checkOut);

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-gray-900">Date Explorer</h2>
        </div>
        <div className="text-sm text-gray-600">{getNightCount(dateRange)} nights</div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Check-in</label>
          <div className={`input cursor-pointer ${selectingStart ? 'ring-2 ring-blue-500' : ''}`} onClick={() => setSelectingStart(true)}>
            {format(dateRange.checkIn, 'EEE, MMM d, yyyy')}
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1">Check-out</label>
          <div className={`input cursor-pointer ${!selectingStart ? 'ring-2 ring-blue-500' : ''}`} onClick={() => setSelectingStart(false)}>
            {format(dateRange.checkOut, 'EEE, MMM d, yyyy')}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, -1))} className="p-1 hover:bg-gray-100 rounded-full">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h3 className="font-medium text-gray-900">{format(currentMonth, 'MMMM yyyy')}</h3>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1 hover:bg-gray-100 rounded-full">
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d} className="text-center text-xs font-medium text-gray-500 py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startOffset }).map((_, i) => <div key={`e-${i}`} className="aspect-square" />)}
        {days.map(day => {
          const price = getAveragePriceForDay(day);
          const level = getPriceLevel(price, selectedHotel || hotels[0]);
          const isStart = isSameDay(day, dateRange.checkIn);
          const isEnd = isSameDay(day, dateRange.checkOut);
          const inRange = isInRange(day);
          const isPast = day < new Date(new Date().setHours(0, 0, 0, 0));
          return (
            <button key={day.toISOString()} onClick={() => !isPast && handleDayClick(day)} disabled={isPast}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg text-xs transition-all ${isPast ? 'opacity-40 cursor-not-allowed' : 'hover:scale-105 cursor-pointer'} ${isStart || isEnd ? 'bg-blue-600 text-white' : ''} ${inRange ? 'bg-blue-100' : ''} ${!isStart && !isEnd && !inRange && !isPast ? 'hover:bg-gray-100' : ''}`}>
              <span className={`font-medium ${isStart || isEnd ? 'text-white' : 'text-gray-900'}`}>{format(day, 'd')}</span>
              {!isPast && !isStart && !isEnd && <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${getPriceLevelBgColor(level)}`} />}
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-green-500" /><span className="text-xs text-gray-600">Cheaper</span></div>
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-yellow-500" /><span className="text-xs text-gray-600">Average</span></div>
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500" /><span className="text-xs text-gray-600">Expensive</span></div>
      </div>
    </div>
  );
}