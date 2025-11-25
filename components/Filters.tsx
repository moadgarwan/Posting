import React from 'react';
import { Region } from '../types';
import { Filter, MapPin, Calendar, CalendarDays, Infinity as InfinityIcon } from 'lucide-react';

export type DurationOption = '3days' | '7days' | 'all';

interface FiltersProps {
  currentRegion: Region | 'All';
  setRegion: (r: Region | 'All') => void;
  currentDuration: DurationOption;
  setDuration: (d: DurationOption) => void;
}

const Filters: React.FC<FiltersProps> = ({ 
  currentRegion, 
  setRegion,
  currentDuration,
  setDuration
}) => {
  const btnBase = "flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 shadow-sm text-base sm:text-lg";
  const activeBase = "ring-2 ring-offset-2 ring-offset-slate-50 transform scale-105 shadow-md";
  const inactiveBase = "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200";

  return (
    <div className="flex flex-col items-center gap-6 mb-10">
      
      {/* Region Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setRegion('All')}
          className={`${btnBase} ${
            currentRegion === 'All'
              ? `${activeBase} bg-slate-800 text-white ring-slate-800`
              : inactiveBase
          }`}
        >
          <Filter size={20} />
          الكل
        </button>

        <button
          onClick={() => setRegion('France')}
          className={`${btnBase} ${
            currentRegion === 'France'
              ? `${activeBase} bg-blue-500 text-white ring-blue-500`
              : inactiveBase
          }`}
        >
          <MapPin size={20} />
          فرنسا
        </button>

        <button
          onClick={() => setRegion('Germany')}
          className={`${btnBase} ${
            currentRegion === 'Germany'
              ? `${activeBase} bg-red-500 text-white ring-red-500`
              : inactiveBase
          }`}
        >
          <MapPin size={20} />
          ألمانيا
        </button>
      </div>

      {/* Visual Divider */}
      <div className="w-16 h-1 bg-slate-200 rounded-full opacity-50"></div>

      {/* Duration Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => setDuration('3days')}
          className={`${btnBase} ${
            currentDuration === '3days'
              ? `${activeBase} bg-emerald-500 text-white ring-emerald-500`
              : inactiveBase
          }`}
        >
          <Calendar size={20} />
          3 أيام
        </button>

        <button
          onClick={() => setDuration('7days')}
          className={`${btnBase} ${
            currentDuration === '7days'
              ? `${activeBase} bg-emerald-600 text-white ring-emerald-600`
              : inactiveBase
          }`}
        >
          <CalendarDays size={20} />
          أسبوع
        </button>

        <button
          onClick={() => setDuration('all')}
          className={`${btnBase} ${
            currentDuration === 'all'
              ? `${activeBase} bg-indigo-600 text-white ring-indigo-600`
              : inactiveBase
          }`}
        >
          <InfinityIcon size={20} />
          لنهاية العام
        </button>
      </div>

    </div>
  );
};

export default Filters;