// data/last-campaigns.ts
export interface Campaign {
  id: number;
  organizerName: string;
  participantName: string;
  date: string;
  time: string;
  status: 'active' | 'pending' | 'completed';
}

export const campaignsData: Campaign[] = [
  {
    id: 1,
    organizerName: 'کمپین بهاره',
    participantName: 'مریم احمدی',
    date: '۱۰/۱۰/۲۰۲۲',
    time: 'صبح ۹:۵۲',
    status: 'active',
  },
  {
    id: 2,
    organizerName: 'جشنواره تابستانی',
    participantName: 'رضا کریمی',
    date: '۱۰/۱۰/۲۰۲۲',
    time: 'صبح ۹:۵۲',
    status: 'pending',
  },
  {
    id: 3,
    organizerName: 'کمپین پاییز',
    participantName: 'سارا محمدی',
    date: '۱۰/۱۰/۲۰۲۲',
    time: 'صبح ۹:۵۲',
    status: 'completed',
  },
  {
    id: 4,
    organizerName: 'جشنواره زمستانی',
    participantName: 'علی رضایی',
    date: '۱۰/۱۰/۲۰۲۲',
    time: 'صبح ۹:۵۲',
    status: 'active',
  },
  {
    id: 5,
    organizerName: 'کمپین نوروزی',
    participantName: 'فاطمه حسینی',
    date: '۱۰/۱۰/۲۰۲۲',
    time: 'صبح ۹:۵۲',
    status: 'pending',
  },
];
