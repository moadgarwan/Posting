import React from 'react';
import { Calendar } from 'lucide-react';
import { DaySchedule, Region } from '../types';
import PostItem from './PostItem';

interface DayCardProps {
  day: DaySchedule;
  filterRegion: Region | 'All';
}

const DayCard: React.FC<DayCardProps> = ({ day, filterRegion }) => {
  if (day.isRestDay) {
    return (
      <div className="bg-amber-100 rounded-3xl shadow-md border-2 border-amber-200 p-12 flex flex-col items-center justify-center transform transition-transform hover:scale-[1.02]">
        <h3 className="text-3xl font-black text-amber-800 mb-6">{day.displayDate}</h3>
        <div className="bg-white/80 backdrop-blur-sm text-amber-700 px-12 py-5 rounded-full text-3xl font-bold shadow-sm border border-amber-200">
          يوم راحة 😴
        </div>
      </div>
    );
  }

  // Filter by region only.
  const filteredItems = day.items.filter(
    (item) => filterRegion === 'All' || item.region === filterRegion
  );

  if (filteredItems.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:border-slate-300 transition-colors duration-300">
      {/* Date Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-5 flex items-center justify-center gap-3">
        <Calendar className="text-slate-400" size={24} />
        <h3 className="text-xl font-black text-slate-700 text-center">
          {day.displayDate}
        </h3>
      </div>

      {/* Posts List */}
      <div className="p-5 bg-slate-50/50">
        <div className="flex flex-col gap-3">
          {filteredItems.map((item) => (
            <PostItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DayCard;