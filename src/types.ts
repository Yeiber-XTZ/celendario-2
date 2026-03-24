export interface Event {
  id: string;
  title: string;
  sport: string;
  day: number;
  time: string;
  location: string;
  isLive?: boolean;
  isUpcoming?: boolean;
  image?: string;
  status?: 'none' | 'closed' | 'event';
}

export interface Day {
  name: string;
  number: number;
  isToday?: boolean;
}

export interface Sport {
  id: string;
  name: string;
  icon: string;
}
