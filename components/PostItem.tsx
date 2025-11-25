import React from 'react';
import { Clock, BookOpen, Video, FileText, Files, FileQuestion, MessageCircle } from 'lucide-react';
import { ScheduleItem } from '../types';

interface PostItemProps {
  item: ScheduleItem;
}

const PostItem: React.FC<PostItemProps> = ({ item }) => {
  const isFrance = item.region === 'France';
  
  // Design Logic:
  // France: Blue theme
  // Germany: Red/Yellow theme (using Amber/Red mix for distinct look)
  
  const containerClasses = isFrance
    ? 'border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-white text-blue-900'
    : 'border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-white text-red-900';

  const iconColor = isFrance ? 'text-blue-500' : 'text-red-500';
  const timeBg = isFrance ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700';

  // Determine Label and Icon based on account
  let typeLabel = '';
  let TypeIcon = FileText;

  if (item.type === 'Video') {
    typeLabel = 'فيديو';
    TypeIcon = Video;
  } else if (item.account === 'Muslima Transformation' || item.account === 'Hafsa Bucher') {
    typeLabel = 'منشور من 3 صور';
    TypeIcon = Files;
  } else if (item.account === 'H. Abdulhakim' || item.account === 'Deen Zitate') {
    typeLabel = 'منشور مع محادثة';
    TypeIcon = MessageCircle;
  } else {
    typeLabel = 'منشور مع سؤال';
    TypeIcon = FileQuestion;
  }

  return (
    <div className={`relative p-5 rounded-r-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 mb-2 ${containerClasses}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Time and Type Badge */}
        <div className="flex items-center gap-4">
          <div className={`px-3 py-1.5 rounded-lg text-base font-black flex items-center gap-2 shadow-sm ${timeBg}`}>
            <Clock size={16} strokeWidth={3} />
            {item.time}
          </div>
          <div className="flex items-center gap-2 text-base font-bold opacity-80">
            <TypeIcon size={20} />
            <span>{typeLabel}</span>
          </div>
        </div>

        {/* Account Name */}
        <div className="flex-1 sm:text-center font-bold text-xl">
           {item.account}
           <span className="text-sm font-semibold block opacity-60 mt-1">
             حساب {item.region === 'France' ? 'فرنسا 🇫🇷' : 'ألمانيا 🇩🇪'}
           </span>
        </div>

        {/* Content Ref (Page Number) */}
        <div className="flex items-center gap-2 text-lg font-bold bg-white/70 px-4 py-1.5 rounded-full w-fit sm:w-auto shadow-sm border border-white/50">
          <BookOpen size={18} className={iconColor} strokeWidth={2.5} />
          <span>{item.contentRef}</span>
        </div>
      </div>
    </div>
  );
};

export default PostItem;