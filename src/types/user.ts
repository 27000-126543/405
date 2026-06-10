export interface User {
  id: string;
  nickname: string;
  avatar: string;
  level: number;
  levelName: string;
  experience: number;
  nextLevelExp: number;
  plantCount: number;
  postCount: number;
  city: string;
  isAdmin: boolean;
  memberSince: string;
}

export interface MemberBenefit {
  id: string;
  title: string;
  description: string;
  level: number;
  icon: string;
}

export interface MemberLevel {
  level: number;
  name: string;
  minExp: number;
  maxExp: number;
  benefits: string[];
  color: string;
}

export interface Notification {
  id: string;
  type: 'reminder' | 'community' | 'system' | 'expert';
  title: string;
  content: string;
  time: string;
  read: boolean;
}
