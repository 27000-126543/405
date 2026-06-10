import { User, MemberBenefit, MemberLevel, Notification } from '@/types/user';

export const mockUser: User = {
  id: 'user1',
  nickname: '阳光园艺家',
  avatar: 'https://picsum.photos/id/64/200/200',
  level: 3,
  levelName: '种植达人',
  experience: 1250,
  nextLevelExp: 2000,
  plantCount: 5,
  postCount: 12,
  city: '北京市',
  isAdmin: true,
  memberSince: '2023-06-01'
};

export const mockMemberLevels: MemberLevel[] = [
  {
    level: 1,
    name: '新手园丁',
    minExp: 0,
    maxExp: 200,
    benefits: ['每日签到得积分', '查看基础种植攻略'],
    color: '#9E9E9E'
  },
  {
    level: 2,
    name: '园艺爱好者',
    minExp: 200,
    maxExp: 500,
    benefits: ['免费种子包(季度)', '专家问答优先响应', '团购9.5折'],
    color: '#81C784'
  },
  {
    level: 3,
    name: '种植达人',
    minExp: 500,
    maxExp: 2000,
    benefits: ['免费种子包(月度)', '专家问答优先响应', '团购9折', '专属客服'],
    color: '#4CAF50'
  },
  {
    level: 4,
    name: '阳台农场主',
    minExp: 2000,
    maxExp: 5000,
    benefits: ['免费种子包(月度)+精品肥', '专家1对1指导(每月1次)', '团购8.5折', '专属会员活动'],
    color: '#388E3C'
  },
  {
    level: 5,
    name: '绿手指大师',
    minExp: 5000,
    maxExp: 99999,
    benefits: ['全年免费种子包', '专家1对1指导(无限次)', '团购8折', '年度园艺大会邀请', '专属定制服务'],
    color: '#1B5E20'
  }
];

export const mockMemberBenefits: MemberBenefit[] = [
  {
    id: 'b1',
    title: '免费种子包',
    description: '每月可领取精选种子包，包含3-5种当季热门品种',
    level: 2,
    icon: '🌱'
  },
  {
    id: 'b2',
    title: '专家优先响应',
    description: '专家问答享受优先处理，回复时间缩短50%',
    level: 2,
    icon: '👨‍🌾'
  },
  {
    id: 'b3',
    title: '团购折扣',
    description: '参与社区团购享受专属折扣，最高8折优惠',
    level: 2,
    icon: '💰'
  },
  {
    id: 'b4',
    title: '专属客服',
    description: 'VIP专属客服通道，问题快速解决',
    level: 3,
    icon: '🎧'
  },
  {
    id: 'b5',
    title: '1对1专家指导',
    description: '每月可预约农艺专家进行1对1远程指导',
    level: 4,
    icon: '📚'
  },
  {
    id: 'b6',
    title: '年度大会邀请',
    description: '受邀参加年度园艺爱好者交流大会',
    level: 5,
    icon: '🏆'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'reminder',
    title: '浇水提醒',
    content: '您的「我的小番茄」需要浇水了',
    time: '2024-06-10 08:00',
    read: false
  },
  {
    id: 'n2',
    type: 'community',
    title: '点赞通知',
    content: '您发布的「收获第一颗草莓」获得了23个赞',
    time: '2024-06-09 20:30',
    read: false
  },
  {
    id: 'n3',
    type: 'system',
    title: '会员礼遇',
    content: '您已升级为「种植达人」，获得专属权益礼包',
    time: '2024-06-08 10:00',
    read: true
  },
  {
    id: 'n4',
    type: 'expert',
    title: '专家回复',
    content: '张农艺师回复了您关于番茄黄叶的问题',
    time: '2024-06-07 15:20',
    read: true
  }
];
