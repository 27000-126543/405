export interface Plant {
  id: string;
  name: string;
  category: 'vegetable' | 'fruit' | 'flower' | 'herb';
  image: string;
  description: string;
  season: string[];
  growthCycle: number;
  waterInterval: number;
  fertilizerInterval: number;
  pruneInterval: number;
  sunlight: 'full' | 'partial' | 'shade';
  difficulty: 'easy' | 'medium' | 'hard';
  tips: string[];
}

export interface UserPlant {
  id: string;
  plantId: string;
  plant: Plant;
  nickname: string;
  plantedDate: string;
  status: 'growing' | 'harvested' | 'died';
  location: string;
  diaries: Diary[];
  reminders: Reminder[];
}

export interface Diary {
  id: string;
  date: string;
  content: string;
  images: string[];
  type: 'water' | 'fertilizer' | 'prune' | 'photo' | 'note';
}

export interface Reminder {
  id: string;
  type: 'water' | 'fertilizer' | 'prune' | 'harvest';
  date: string;
  time: string;
  done: boolean;
  plantId: string;
  plantName: string;
}

export interface BalconyInfo {
  area: number;
  direction: 'south' | 'east' | 'west' | 'north';
  sunlightHours: number;
  hasRailing: boolean;
}

export interface PestDiagnosis {
  id: string;
  image: string;
  diseaseName: string;
  confidence: number;
  description: string;
  symptoms: string[];
  solutions: string[];
  severity: 'mild' | 'moderate' | 'severe';
}

export interface Expert {
  id: string;
  name: string;
  avatar: string;
  title: string;
  specialty: string[];
  rating: number;
  price: number;
  available: boolean;
}
