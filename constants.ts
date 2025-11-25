import { DaySchedule } from './types';

// Helper to create items quickly
const createItem = (
  id: string,
  time: string,
  type: 'Post' | 'Video',
  region: 'France' | 'Germany',
  account: string,
  page: string
) => ({
  id,
  time,
  type,
  region,
  account,
  contentRef: `صفحة ${page}`,
});

// Data extracted from previous file for Muslima Transformation (France) & Hafsa Bucher (Germany)
// We preserve the 30-day pattern found in the original code to ensure continuity.
const MUSLIMA_PAGES = [
    { p1: '68', p2: '202' }, { p1: '44', p2: '39' }, { p1: '14', p2: '62' }, { p1: '141', p2: '139' },
    { p1: '70', p2: '82' }, { p1: '73', p2: '69' }, { p1: '145', p2: '38' }, { p1: '135', p2: '156' },
    { p1: '122', p2: '113' }, { p1: '125', p2: '42' }, { p1: '138', p2: '33' }, { p1: '13', p2: '77' },
    { p1: '103', p2: '119' }, { p1: '109', p2: '167' }, { p1: '68', p2: '202' }, { p1: '44', p2: '39' },
    { p1: '14', p2: '62' }, { p1: '141', p2: '139' }, { p1: '70', p2: '82' }, { p1: '73', p2: '69' },
    { p1: '145', p2: '38' }, { p1: '135', p2: '156' }, { p1: '122', p2: '113' }, { p1: '125', p2: '42' },
    { p1: '138', p2: '33' }, { p1: '13', p2: '77' }, { p1: '103', p2: '119' }, { p1: '109', p2: '167' },
    { p1: '68', p2: '202' }, { p1: '44', p2: '39' }
];

const HAFSA_PAGES = [
    { p1: '75', p2: '71' }, { p1: '150', p2: '39' }, { p1: '140', p2: '163' }, { p1: '127', p2: '118' },
    { p1: '130', p2: '43' }, { p1: '143', p2: '33' }, { p1: '13', p2: '79' }, { p1: '107', p2: '124' },
    { p1: '114', p2: '175' }, { p1: '45', p2: '40' }, { p1: '14', p2: '63' }, { p1: '147', p2: '144' },
    { p1: '72', p2: '84' }, { p1: '75', p2: '71' }, { p1: '150', p2: '39' }, { p1: '140', p2: '163' },
    { p1: '127', p2: '118' }, { p1: '130', p2: '43' }, { p1: '143', p2: '33' }, { p1: '13', p2: '79' },
    { p1: '107', p2: '124' }, { p1: '114', p2: '175' }, { p1: '45', p2: '40' }, { p1: '14', p2: '63' },
    { p1: '147', p2: '144' }, { p1: '72', p2: '84' }, { p1: '150', p2: '39' }, { p1: '140', p2: '163' },
    { p1: '127', p2: '118' }, { p1: '130', p2: '43' }
];

// Sœurs en Foi (France)
const SOEURS_PAGES = [
    '13', '14', '33', '44', '69', '70', '73', '82', '103', 
    '109', '119', '122', '125', '135', '138', '141', '145', '156'
];

// Bessere Muslima (Germany)
const BESSERE_PAGES = [
    '114', '124', '127', '130', '140', '143', '147', '150', '163', 
    '13', '14', '33', '45', '71', '72', '75', '84', '107'
];

// H. Abdulhakim (France) - Conversation Posts
const H_ABDULHAKIM_PAGES = [
    '109', '119', '122', '125', '135', '138', '141', '145', 
    '156', '13', '14', '33', '44', '69', '70'
];

// Deen Zitate (Germany) - Conversation Posts
const DEEN_ZITATE_PAGES = [
    '13', '14', '33', '45', '71', '72', '114', '124', 
    '127', '130', '140', '143', '147', '150', '163'
];


const getStartDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1); // Start from Tomorrow
  d.setHours(0,0,0,0);
  return d;
}

const generateSchedule = (): DaySchedule[] => {
    const schedule: DaySchedule[] = [];
    const startDate = getStartDate();
    // Loop until the end of 2025
    const endDate = new Date('2025-12-31');
    endDate.setHours(0,0,0,0);

    let currentDate = new Date(startDate);

    // Indices for cycling content
    let muslimaIdx = 0;
    let hafsaIdx = 0;
    let soeursIdx = 0; // We consume 2 items per day
    let bessereIdx = 0; // We consume 2 items per day
    let hAbdulIdx = 0; // 1 item per day
    let deenIdx = 0; // 1 item per day

    while (currentDate <= endDate) {
        const isoDate = currentDate.toISOString().split('T')[0];
        const displayDate = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(currentDate);

        // Check for Saturday (Day 6) - Mark as Rest Day
        if (currentDate.getDay() === 6) {
            schedule.push({
                date: isoDate,
                displayDate,
                items: [],
                isRestDay: true
            });
            currentDate.setDate(currentDate.getDate() + 1);
            continue;
        }

        // Get content for this day
        const mContent = MUSLIMA_PAGES[muslimaIdx];
        const hContent = HAFSA_PAGES[hafsaIdx];
        
        // Get 2 items for Soeurs (Sequence looping)
        const sContent1 = SOEURS_PAGES[soeursIdx];
        const sContent2 = SOEURS_PAGES[(soeursIdx + 1) % SOEURS_PAGES.length];
        
        // Get 2 items for Bessere (Sequence looping)
        const bContent1 = BESSERE_PAGES[bessereIdx];
        const bContent2 = BESSERE_PAGES[(bessereIdx + 1) % BESSERE_PAGES.length];
        
        // Get 1 item for Conversation posts
        const haContent = H_ABDULHAKIM_PAGES[hAbdulIdx];
        const dzContent = DEEN_ZITATE_PAGES[deenIdx];

        const items = [
            // 15:xx
            createItem(`${isoDate}-1`, '15:00', 'Post', 'France', 'Muslima Transformation', mContent.p1),
            createItem(`${isoDate}-2`, '15:15', 'Post', 'Germany', 'Hafsa Bucher', hContent.p1),
            
            // 16:xx
            createItem(`${isoDate}-3`, '16:00', 'Post', 'France', 'Soeurs en Foi', sContent1),
            createItem(`${isoDate}-4`, '16:15', 'Post', 'Germany', 'Bessere Muslima', bContent1),
            
            // 17:xx - New Conversation Posts
            createItem(`${isoDate}-9`, '17:00', 'Post', 'France', 'H. Abdulhakim', haContent),
            createItem(`${isoDate}-10`, '17:15', 'Post', 'Germany', 'Deen Zitate', dzContent),

            // 19:xx
            createItem(`${isoDate}-5`, '19:00', 'Post', 'France', 'Muslima Transformation', mContent.p2),
            createItem(`${isoDate}-6`, '19:15', 'Post', 'Germany', 'Hafsa Bucher', hContent.p2),
            
            // 20:xx
            createItem(`${isoDate}-7`, '20:00', 'Post', 'France', 'Soeurs en Foi', sContent2),
            createItem(`${isoDate}-8`, '20:15', 'Post', 'Germany', 'Bessere Muslima', bContent2),
        ];

        schedule.push({
            date: isoDate,
            displayDate,
            items
        });

        // Increment Date
        currentDate.setDate(currentDate.getDate() + 1);

        // Increment Content Indices (Looping)
        muslimaIdx = (muslimaIdx + 1) % MUSLIMA_PAGES.length;
        hafsaIdx = (hafsaIdx + 1) % HAFSA_PAGES.length;
        
        // Consumed 2 items for these accounts
        soeursIdx = (soeursIdx + 2) % SOEURS_PAGES.length;
        bessereIdx = (bessereIdx + 2) % BESSERE_PAGES.length;
        
        // Consumed 1 item for these accounts
        hAbdulIdx = (hAbdulIdx + 1) % H_ABDULHAKIM_PAGES.length;
        deenIdx = (deenIdx + 1) % DEEN_ZITATE_PAGES.length;
    }

    return schedule;
};

export const SCHEDULE_DATA: DaySchedule[] = generateSchedule();