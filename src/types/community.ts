export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: 'achievement' | 'seed_exchange' | 'group_buy';
  title: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  replies: Comment[];
}

export interface GroupBuy {
  id: string;
  title: string;
  image: string;
  description: string;
  originalPrice: number;
  groupPrice: number;
  minCount: number;
  currentCount: number;
  endTime: string;
  status: 'ongoing' | 'success' | 'failed';
  sponsor: string;
  items: GroupBuyItem[];
}

export interface GroupBuyItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  groupBuyId: string;
  itemName: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'paid' | 'shipping' | 'delivered' | 'completed';
  trackingNumber?: string;
  trackingCompany?: string;
  createdAt: string;
  address: string;
}

export interface SeedExchange {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  seedName: string;
  seedImage: string;
  description: string;
  wantInExchange: string;
  location: string;
  status: 'available' | 'exchanged';
  createdAt: string;
}
