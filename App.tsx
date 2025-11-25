import React, { useState, useMemo } from 'react';
import { SCHEDULE_DATA } from './constants';
import { Region } from './types';
import DayCard from './components/DayCard';
import Filters, { DurationOption } from './components/Filters';
import { CalendarDays } from 'lucide-react';

const App: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<Region | 'All'>('All');
  const [durationFilter, setDurationFilter] = useState<DurationOption>('3days');

  const filteredData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let cutoffDate: Date | null = null;
    if (durationFilter === '3days') {
       cutoffDate = new Date(today);
       cutoffDate.setDate(today.getDate() + 3);
    } else if (durationFilter === '7days') {
       cutoffDate = new Date(today);
       cutoffDate.setDate(today.getDate() + 7);
    }
    // if 'all', cutoffDate remains null

    return SCHEDULE_DATA.filter(day => {
        const dayDate = new Date(day.date);
        
        // Ensure we only show future/current content relative to user open time
        if (dayDate < today) return false;

        // Apply duration filter
        if (cutoffDate && dayDate >= cutoffDate) return false;

        // Apply region filter
        if (day.isRestDay) return true; // Always show rest days
        if (regionFilter === 'All') return true;
        return day.items.some(item => item.region === regionFilter);
    });
  }, [regionFilter, durationFilter]);

  const startDateStr = SCHEDULE_DATA[0]?.displayDate || '';

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      
      {/* Header Section with Gradient */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white py-16 px-4 mb-8 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="relative container mx-auto text-center z-10">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight drop-shadow-lg">
            جدول نشر <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">TikTok</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            <span className="text-sm opacity-70 mt-2 block">
                يبدأ الجدول من {startDateStr}
            </span>
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl">
        
        {/* Filters */}
        <Filters 
          currentRegion={regionFilter} 
          setRegion={setRegionFilter}
          currentDuration={durationFilter}
          setDuration={setDurationFilter}
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
            {filteredData.length > 0 ? (
                filteredData.map((day) => (
                    <DayCard 
                        key={day.date} 
                        day={day} 
                        filterRegion={regionFilter} 
                    />
                ))
            ) : (
                <div className="text-center py-20 col-span-full">
                    <CalendarDays size={48} className="mx-auto text-slate-300 mb-4" />
                    <p className="text-slate-500 text-lg">لا توجد منشورات لهذا الفلتر</p>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default App;