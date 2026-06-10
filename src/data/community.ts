import { Post, GroupBuy, Order, SeedExchange } from '@/types/community';

export const mockPosts: Post[] = [
  {
    id: 'post1',
    userId: 'user1',
    userName: '阳光园艺家',
    userAvatar: 'https://picsum.photos/id/64/200/200',
    type: 'achievement',
    title: '收获第一颗草莓！',
    content: '终于等到了！我的草莓宝宝结果了，虽然只有一颗，但真的超甜！分享给大家看看～',
    images: ['https://picsum.photos/id/312/750/500', 'https://picsum.photos/id/431/750/500'],
    likes: 23,
    comments: 8,
    createdAt: '2024-06-08 18:30',
    isLiked: false
  },
  {
    id: 'post2',
    userId: 'user2',
    userName: '花仙子',
    userAvatar: 'https://picsum.photos/id/91/200/200',
    type: 'achievement',
    title: '我的小番茄大丰收',
    content: '阳台种的小番茄红了一串串，今年的收成特别好！秘诀就是多晒太阳勤施肥～',
    images: ['https://picsum.photos/id/292/750/500', 'https://picsum.photos/id/326/750/500', 'https://picsum.photos/id/401/750/500'],
    likes: 56,
    comments: 15,
    createdAt: '2024-06-07 16:00',
    isLiked: true
  },
  {
    id: 'post3',
    userId: 'user3',
    userName: '种子交换达人',
    userAvatar: 'https://picsum.photos/id/177/200/200',
    type: 'seed_exchange',
    title: '交换：樱桃番茄种子换罗勒种子',
    content: '去年收获的樱桃番茄种子，发芽率很高。想换一些罗勒或者薄荷的种子，北京地区可自提。',
    images: ['https://picsum.photos/id/292/750/500'],
    likes: 12,
    comments: 6,
    createdAt: '2024-06-06 14:20',
    isLiked: false
  },
  {
    id: 'post4',
    userId: 'user4',
    userName: '团购团长',
    userAvatar: 'https://picsum.photos/id/338/200/200',
    type: 'group_buy',
    title: '团购：进口营养土，满20人成团',
    content: '荷兰进口营养土，5L装，原价35元/袋，团购价28元/袋。已经有12人报名了，还差8人成团！',
    images: ['https://picsum.photos/id/582/750/500'],
    likes: 34,
    comments: 22,
    createdAt: '2024-06-05 10:00',
    isLiked: false
  },
  {
    id: 'post5',
    userId: 'user5',
    userName: '多肉控',
    userAvatar: 'https://picsum.photos/id/1027/200/200',
    type: 'achievement',
    title: '多肉开花了！',
    content: '养了两年的玉露终于开花了，小小的花剑真可爱！分享给大家～',
    images: ['https://picsum.photos/id/598/750/500'],
    likes: 78,
    comments: 25,
    createdAt: '2024-06-04 20:15',
    isLiked: true
  },
  {
    id: 'post6',
    userId: 'user6',
    userName: '阳台新人',
    userAvatar: 'https://picsum.photos/id/1000/200/200',
    type: 'seed_exchange',
    title: '求交换：求分享薄荷枝条',
    content: '新手报到，想种点薄荷，听说可以插枝繁殖，有没有好心的花友可以分享一些枝条？坐标上海。',
    images: [],
    likes: 8,
    comments: 10,
    createdAt: '2024-06-03 09:30',
    isLiked: false
  }
];

export const mockGroupBuys: GroupBuy[] = [
  {
    id: 'gb1',
    title: '进口营养土团购',
    image: 'https://picsum.photos/id/582/750/400',
    description: '荷兰进口优质营养土，适合阳台盆栽蔬菜、花卉。有机质含量高，保水保肥性好。',
    originalPrice: 35,
    groupPrice: 28,
    minCount: 20,
    currentCount: 16,
    endTime: '2024-06-15 23:59',
    status: 'ongoing',
    sponsor: '团购团长',
    items: [
      {
        id: 'item1',
        name: '进口营养土 5L',
        price: 28,
        image: 'https://picsum.photos/id/582/200/200'
      }
    ]
  },
  {
    id: 'gb2',
    title: '阳台花盆套装',
    image: 'https://picsum.photos/id/598/750/400',
    description: '北欧简约风格树脂花盆，透气性好，底部带托盘。3个尺寸套装，满足不同植物需求。',
    originalPrice: 68,
    groupPrice: 49,
    minCount: 15,
    currentCount: 22,
    endTime: '2024-06-12 23:59',
    status: 'success',
    sponsor: '家居生活馆',
    items: [
      {
        id: 'item2',
        name: '大号花盆 25cm',
        price: 20,
        image: 'https://picsum.photos/id/598/200/200'
      },
      {
        id: 'item3',
        name: '中号花盆 20cm',
        price: 15,
        image: 'https://picsum.photos/id/598/200/200'
      },
      {
        id: 'item4',
        name: '小号花盆 15cm',
        price: 14,
        image: 'https://picsum.photos/id/598/200/200'
      }
    ]
  },
  {
    id: 'gb3',
    title: '有机肥料组合',
    image: 'https://picsum.photos/id/570/750/400',
    description: '包含羊粪肥、骨粉、饼肥各1kg，纯有机肥，适合蔬菜种植，安全环保。',
    originalPrice: 58,
    groupPrice: 45,
    minCount: 25,
    currentCount: 18,
    endTime: '2024-06-18 23:59',
    status: 'ongoing',
    sponsor: '有机农场',
    items: [
      {
        id: 'item5',
        name: '发酵羊粪 1kg',
        price: 18,
        image: 'https://picsum.photos/id/570/200/200'
      },
      {
        id: 'item6',
        name: '脱脂骨粉 1kg',
        price: 15,
        image: 'https://picsum.photos/id/570/200/200'
      },
      {
        id: 'item7',
        name: '发酵饼肥 1kg',
        price: 12,
        image: 'https://picsum.photos/id/570/200/200'
      }
    ]
  },
  {
    id: 'gb4',
    title: '园艺工具套装',
    image: 'https://picsum.photos/id/312/750/400',
    description: '专业园艺工具8件套，包含铲子、耙子、修枝剪、喷壶等，不锈钢材质，经久耐用。',
    originalPrice: 128,
    groupPrice: 88,
    minCount: 10,
    currentCount: 8,
    endTime: '2024-06-20 23:59',
    status: 'ongoing',
    sponsor: '园艺工具店',
    items: [
      {
        id: 'item8',
        name: '园艺工具8件套',
        price: 88,
        image: 'https://picsum.photos/id/312/200/200'
      }
    ]
  }
];

export const mockOrders: Order[] = [
  {
    id: 'order1',
    groupBuyId: 'gb2',
    itemName: '阳台花盆套装',
    quantity: 1,
    totalPrice: 49,
    status: 'shipping',
    trackingNumber: 'SF1234567890',
    trackingCompany: '顺丰速运',
    createdAt: '2024-06-10 10:30',
    address: '北京市朝阳区xxx小区xxx号楼xxx室'
  },
  {
    id: 'order2',
    groupBuyId: 'gb1',
    itemName: '进口营养土 5L',
    quantity: 3,
    totalPrice: 84,
    status: 'paid',
    createdAt: '2024-06-09 15:20',
    address: '北京市朝阳区xxx小区xxx号楼xxx室'
  }
];

export const mockSeedExchanges: SeedExchange[] = [
  {
    id: 'se1',
    userId: 'user3',
    userName: '种子交换达人',
    userAvatar: 'https://picsum.photos/id/177/200/200',
    seedName: '樱桃番茄种子',
    seedImage: 'https://picsum.photos/id/292/300/300',
    description: '去年自家种植收获的樱桃番茄种子，红果，甜度高，发芽率好。已晒干保存，每份约20粒。',
    wantInExchange: '罗勒种子、薄荷枝条',
    location: '北京市朝阳区',
    status: 'available',
    createdAt: '2024-06-06 14:20'
  },
  {
    id: 'se2',
    userId: 'user7',
    userName: '花友小明',
    userAvatar: 'https://picsum.photos/id/1001/200/200',
    seedName: '向日葵种子',
    seedImage: 'https://picsum.photos/id/1080/300/300',
    description: '食用向日葵种子，颗粒饱满，植株高约1.5米，花盘大。',
    wantInExchange: '黄瓜种子、茄子种子',
    location: '上海市浦东新区',
    status: 'available',
    createdAt: '2024-06-05 11:00'
  },
  {
    id: 'se3',
    userId: 'user8',
    userName: '多肉爱好者',
    userAvatar: 'https://picsum.photos/id/1002/200/200',
    seedName: '多肉叶片',
    seedImage: 'https://picsum.photos/id/598/300/300',
    description: '10片健康的多肉叶片，品种有桃蛋、姬胧月、黄丽等，适合叶插繁殖。',
    wantInExchange: '其他多肉品种叶片',
    location: '广州市天河区',
    status: 'exchanged',
    createdAt: '2024-06-01 16:45'
  }
];
