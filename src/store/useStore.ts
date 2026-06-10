import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BalconyInfo, UserPlant, Reminder, Diary, Plant, PestDiagnosis, Expert } from '@/types/plant';
import { User, Notification, MemberLevel } from '@/types/user';
import { Post, GroupBuy, Order, SeedExchange } from '@/types/community';
import {
  mockPlants, mockUserPlants, mockReminders, mockBalconyInfo,
  mockExperts, mockPestDiagnosis
} from '@/data/plants';
import { mockUser, mockMemberLevels, mockNotifications } from '@/data/user';
import { mockPosts, mockGroupBuys, mockOrders, mockSeedExchanges } from '@/data/community';
import dayjs from 'dayjs';

interface AppState {
  // 基础数据
  balconyInfo: BalconyInfo;
  user: User;
  memberLevels: MemberLevel[];
  notifications: Notification[];
  plants: Plant[];
  userPlants: UserPlant[];
  reminders: Reminder[];
  experts: Expert[];
  posts: Post[];
  groupBuys: GroupBuy[];
  orders: Order[];
  seedExchanges: SeedExchange[];

  // UI 状态
  selectedPlant: Plant | null;
  pestDiagnosisResult: PestDiagnosis | null;

  // Actions - 阳台信息
  updateBalconyInfo: (info: Partial<BalconyInfo>) => void;

  // Actions - 用户植物
  addUserPlant: (plantId: string, nickname: string, location: string) => void;
  addDiary: (userPlantId: string, diary: Omit<Diary, 'id'>) => void;
  completeReminder: (reminderId: string) => void;

  // Actions - 病虫害
  setPestDiagnosis: (result: PestDiagnosis | null) => void;
  bookExpert: (expertId: string, plantId: string, description: string) => { bookingId: string; success: boolean };

  // Actions - 社区
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments' | 'isLiked' | 'userId' | 'userName' | 'userAvatar'>) => void;
  joinGroupBuy: (groupId: string, quantity: number, address: string) => { orderId: string; success: boolean };
  likePost: (postId: string) => void;

  // Actions - 数据获取
  getRecommendedPlants: () => Plant[];
  getCurrentSeason: () => string;
  getAdminStats: (city?: string) => AdminStats;
  getMonthlyReport: (month: string, city?: string) => MonthlyReport;
}

export interface AdminStats {
  activeUsers: number;
  pestHotspots: { city: string; count: number }[];
  communityInteractions: number;
  groupBuySuccessRate: number;
  topPlants: { name: string; count: number }[];
}

export interface MonthlyReport {
  month: string;
  plantCounts: { name: string; count: number }[];
  pestRate: number;
  communityParticipation: number;
  userSatisfaction: number;
  revenue: number;
  predictedHotPlants: string[];
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 初始状态
      balconyInfo: mockBalconyInfo,
      user: mockUser,
      memberLevels: mockMemberLevels,
      notifications: mockNotifications,
      plants: mockPlants,
      userPlants: mockUserPlants,
      reminders: mockReminders,
      experts: mockExperts,
      posts: mockPosts,
      groupBuys: mockGroupBuys,
      orders: mockOrders,
      seedExchanges: mockSeedExchanges,
      selectedPlant: null,
      pestDiagnosisResult: null,

      // 更新阳台信息
      updateBalconyInfo: (info) => {
        console.log('[Store] 更新阳台信息:', info);
        set((state) => ({
          balconyInfo: { ...state.balconyInfo, ...info }
        }));
      },

      // 添加用户植物
      addUserPlant: (plantId, nickname, location) => {
        console.log('[Store] 添加用户植物:', plantId, nickname);
        const plant = get().plants.find(p => p.id === plantId);
        if (!plant) return;

        const newUserPlant: UserPlant = {
          id: generateId(),
          plantId,
          plant,
          nickname,
          plantedDate: dayjs().format('YYYY-MM-DD'),
          status: 'growing',
          location,
          diaries: [{
            id: generateId(),
            date: dayjs().format('YYYY-MM-DD'),
            content: `种下了${plant.name}，期待它茁壮成长！`,
            images: [plant.image],
            type: 'note'
          }],
          reminders: []
        };

        const newReminders: Reminder[] = [
          {
            id: generateId(),
            type: 'water',
            date: dayjs().add(plant.waterInterval, 'day').format('YYYY-MM-DD'),
            time: '08:00',
            done: false,
            plantId: newUserPlant.id,
            plantName: nickname
          },
          {
            id: generateId(),
            type: 'fertilizer',
            date: dayjs().add(plant.fertilizerInterval, 'day').format('YYYY-MM-DD'),
            time: '09:00',
            done: false,
            plantId: newUserPlant.id,
            plantName: nickname
          }
        ];

        set((state) => ({
          userPlants: [newUserPlant, ...state.userPlants],
          reminders: [...newReminders, ...state.reminders]
        }));
      },

      // 添加日记
      addDiary: (userPlantId, diary) => {
        console.log('[Store] 添加日记:', userPlantId);
        const newDiary: Diary = {
          ...diary,
          id: generateId()
        };

        set((state) => ({
          userPlants: state.userPlants.map(up =>
            up.id === userPlantId
              ? { ...up, diaries: [newDiary, ...up.diaries] }
              : up
          )
        }));
      },

      // 完成提醒
      completeReminder: (reminderId) => {
        console.log('[Store] 完成提醒:', reminderId);
        set((state) => ({
          reminders: state.reminders.map(r =>
            r.id === reminderId ? { ...r, done: true } : r
          )
        }));
      },

      // 设置病虫害诊断结果
      setPestDiagnosis: (result) => {
        console.log('[Store] 设置病虫害诊断结果');
        set({ pestDiagnosisResult: result });
      },

      // 预约专家
      bookExpert: (expertId, plantId, description) => {
        console.log('[Store] 预约专家:', expertId);
        const expert = get().experts.find(e => e.id === expertId);
        if (!expert || !expert.available) {
          return { bookingId: '', success: false };
        }

        const bookingId = generateId();
        const newNotification: Notification = {
          id: generateId(),
          type: 'expert',
          title: '专家预约成功',
          content: `您已成功预约${expert.name}，专家将在24小时内联系您`,
          time: dayjs().format('YYYY-MM-DD HH:mm'),
          read: false
        };

        set((state) => ({
          notifications: [newNotification, ...state.notifications]
        }));

        return { bookingId, success: true };
      },

      // 添加帖子
      addPost: (post) => {
        console.log('[Store] 添加帖子:', post.title);
        const user = get().user;
        const newPost: Post = {
          ...post,
          id: generateId(),
          userId: user.id,
          userName: user.nickname,
          userAvatar: user.avatar,
          likes: 0,
          comments: 0,
          isLiked: false,
          createdAt: dayjs().format('YYYY-MM-DD HH:mm')
        };

        set((state) => ({
          posts: [newPost, ...state.posts]
        }));
      },

      // 参加团购
      joinGroupBuy: (groupId, quantity, address) => {
        console.log('[Store] 参加团购:', groupId, quantity);
        const groupBuy = get().groupBuys.find(g => g.id === groupId);
        if (!groupBuy) return { orderId: '', success: false };

        const newCount = groupBuy.currentCount + quantity;
        const newStatus = newCount >= groupBuy.minCount ? 'success' as const : groupBuy.status;

        const newOrder: Order = {
          id: generateId(),
          groupBuyId: groupId,
          itemName: groupBuy.title,
          quantity,
          totalPrice: groupBuy.groupPrice * quantity,
          status: newCount >= groupBuy.minCount ? 'paid' as const : 'pending' as const,
          trackingNumber: newCount >= groupBuy.minCount ? 'SF' + Math.random().toString().slice(2, 14) : undefined,
          trackingCompany: newCount >= groupBuy.minCount ? '顺丰速运' : undefined,
          createdAt: dayjs().format('YYYY-MM-DD HH:mm'),
          address
        };

        set((state) => ({
          groupBuys: state.groupBuys.map(g =>
            g.id === groupId
              ? { ...g, currentCount: newCount, status: newStatus }
              : g
          ),
          orders: [newOrder, ...state.orders]
        }));

        return { orderId: newOrder.id, success: true };
      },

      // 点赞帖子
      likePost: (postId) => {
        console.log('[Store] 点赞帖子:', postId);
        set((state) => ({
          posts: state.posts.map(p =>
            p.id === postId
              ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
              : p
          )
        }));
      },

      // 获取当前季节
      getCurrentSeason: () => {
        const month = dayjs().month();
        if (month >= 2 && month <= 4) return '春';
        if (month >= 5 && month <= 7) return '夏';
        if (month >= 8 && month <= 10) return '秋';
        return '冬';
      },

      // 获取推荐植物
      getRecommendedPlants: () => {
        const { balconyInfo, plants, getCurrentSeason } = get();
        const season = getCurrentSeason();

        return plants.filter(plant => {
          const seasonMatch = plant.season.includes(season);
          let sunlightMatch = true;

          if (plant.sunlight === 'full') {
            sunlightMatch = balconyInfo.sunlightHours >= 4;
          } else if (plant.sunlight === 'partial') {
            sunlightMatch = balconyInfo.sunlightHours >= 2 && balconyInfo.sunlightHours < 4;
          } else {
            sunlightMatch = balconyInfo.sunlightHours < 2;
          }

          const directionMatch = plant.sunlight === 'shade' || balconyInfo.direction !== 'north';

          return seasonMatch && sunlightMatch && directionMatch;
        });
      },

      // 获取管理员统计数据
      getAdminStats: (city) => {
        const { posts, groupBuys, userPlants } = get();

        const filteredPosts = city
          ? posts.filter(p => p.userName.includes(city))
          : posts;

        const filteredGroupBuys = city
          ? groupBuys.filter(g => g.sponsor.includes(city))
          : groupBuys;

        const successGroupBuys = filteredGroupBuys.filter(g => g.status === 'success');

        const plantCounts = userPlants.reduce((acc, up) => {
          const name = up.plant.name;
          acc[name] = (acc[name] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const topPlants = Object.entries(plantCounts)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        return {
          activeUsers: Math.floor(100 + Math.random() * 200),
          pestHotspots: [
            { city: '北京市', count: 45 },
            { city: '上海市', count: 38 },
            { city: '广州市', count: 32 },
            { city: '深圳市', count: 28 },
            { city: '杭州市', count: 22 }
          ].filter(h => !city || h.city.includes(city)),
          communityInteractions: filteredPosts.length * 3 + Math.floor(Math.random() * 500),
          groupBuySuccessRate: filteredGroupBuys.length > 0
            ? Math.round((successGroupBuys.length / filteredGroupBuys.length) * 100)
            : 0,
          topPlants
        };
      },

      // 获取月度报表
      getMonthlyReport: (month, city) => {
        const { getAdminStats } = get();
        const stats = getAdminStats(city);

        const plantCounts = stats.topPlants;
        const pestRate = Math.floor(15 + Math.random() * 10);
        const communityParticipation = Math.floor(60 + Math.random() * 30);
        const userSatisfaction = Math.floor(85 + Math.random() * 12);
        const revenue = Math.floor(5000 + Math.random() * 15000);

        const allPlants = ['小番茄', '草莓', '辣椒', '黄瓜', '薄荷', '罗勒', '多肉植物', '绿萝', '柠檬树', '茉莉花'];
        const predictedHotPlants = allPlants
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);

        return {
          month,
          plantCounts,
          pestRate,
          communityParticipation,
          userSatisfaction,
          revenue,
          predictedHotPlants
        };
      }
    }),
    {
      name: 'balcony-garden-storage',
      partialize: (state) => ({
        balconyInfo: state.balconyInfo,
        userPlants: state.userPlants,
        reminders: state.reminders,
        posts: state.posts,
        groupBuys: state.groupBuys,
        orders: state.orders,
        notifications: state.notifications,
        user: state.user
      })
    }
  )
);
