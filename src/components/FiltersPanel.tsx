import { SlidersHorizontal, DollarSign, MapPin, Building2 } from 'lucide-react';
import type { Filters } from '../types/hotel';

interface FiltersPanelProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function FiltersPanel({ filters, onFiltersChange }: FiltersPanelProps) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-5 h-5 text-blue-600" />
        <h2 className="font-semibold text-gray-900">Filters</h2>
      </div>
      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Price Range</label>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <input type="range" min="100" max="1200" step="25" value={filters.priceMin}
                onChange={(e) => onFiltersChange({ ...filters, priceMin: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              <div className="text-xs text-gray-500 mt-1">${filters.priceMin}</div>
            </div>
            <span className="text-gray-400">-</span>
            <div className="flex-1">
              <input type="range" min="100" max="1200" step="25" value={filters.priceMax}
                onChange={(e) => onFiltersChange({ ...filters, priceMax: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              <div className="text-xs text-gray-500 mt-1">${filters.priceMax}</div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Max Distance</label>
          </div>
          <input type="range" min="0.5" max="5" step="0.5" value={filters.distanceMax}
            onChange={(e) => onFiltersChange({ ...filters, distanceMax: parseFloat(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
          <div className="text-xs text-gray-500 mt-1">{filters.distanceMax} miles</div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Room Block</label>
          </div>
          <label className="flex items-center gap-2 mt-2 cursor-pointer">
            <input type="checkbox" checked={filters.weddingBlockOnly}
              onChange={(e) => onFiltersChange({ ...filters, weddingBlockOnly: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded border-gray-300" />
            <span className="text-sm text-gray-600">Wedding blocks only</span>
          </label>
        </div>
      </div>
    </div>
  );
}