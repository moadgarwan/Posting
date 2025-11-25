export type Region = 'France' | 'Germany';
export type PostType = 'Post' | 'Video';

export interface ScheduleItem {
  id: string;
  time: string;
  type: PostType;
  region: Region;
  account: string;
  contentRef: string; // e.g., "صفحة 68"
}

export interface DaySchedule {
  date: string; // ISO format YYYY-MM-DD used for logic
  displayDate: string; // Arabic display string
  items: ScheduleItem[];
  isRestDay?: boolean;
}