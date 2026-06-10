import { Plant, UserPlant, Reminder, BalconyInfo, Expert, PestDiagnosis } from '@/types/plant';

export const mockPlants: Plant[] = [
  {
    id: '1',
    name: '小番茄',
    category: 'vegetable',
    image: 'https://picsum.photos/id/292/300/300',
    description: '阳台种植首选，果实饱满，口感酸甜，富含维生素C。',
    season: ['春', '夏', '秋'],
    growthCycle: 90,
    waterInterval: 2,
    fertilizerInterval: 14,
    pruneInterval: 7,
    sunlight: 'full',
    difficulty: 'easy',
    tips: ['需要充足阳光', '及时打顶促进分枝', '支架防止倒伏']
  },
  {
    id: '2',
    name: '薄荷',
    category: 'herb',
    image: 'https://picsum.photos/id/582/300/300',
    description: '易生长的香草植物，清凉解暑，可泡茶、烹饪。',
    season: ['春', '夏', '秋', '冬'],
    growthCycle: 30,
    waterInterval: 3,
    fertilizerInterval: 21,
    pruneInterval: 14,
    sunlight: 'partial',
    difficulty: 'easy',
    tips: ['喜湿润环境', '定期修剪促进生长', '可水培']
  },
  {
    id: '3',
    name: '草莓',
    category: 'fruit',
    image: 'https://picsum.photos/id/312/300/300',
    description: '鲜美可口的浆果，适合盆栽，观赏食用两相宜。',
    season: ['春', '秋'],
    growthCycle: 120,
    waterInterval: 2,
    fertilizerInterval: 10,
    pruneInterval: 21,
    sunlight: 'full',
    difficulty: 'medium',
    tips: ['需要充足光照', '果实成熟时避免沾水', '可使用高架盆']
  },
  {
    id: '4',
    name: '多肉植物',
    category: 'flower',
    image: 'https://picsum.photos/id/598/300/300',
    description: '形态可爱，耐旱易养，适合新手。',
    season: ['春', '夏', '秋', '冬'],
    growthCycle: 365,
    waterInterval: 14,
    fertilizerInterval: 30,
    pruneInterval: 60,
    sunlight: 'full',
    difficulty: 'easy',
    tips: ['宁干勿湿', '需要良好通风', '夏季注意遮阴']
  },
  {
    id: '5',
    name: '辣椒',
    category: 'vegetable',
    image: 'https://picsum.photos/id/326/300/300',
    description: '品种多样，从微辣到超辣，阳台种植产量高。',
    season: ['春', '夏'],
    growthCycle: 80,
    waterInterval: 3,
    fertilizerInterval: 14,
    pruneInterval: 30,
    sunlight: 'full',
    difficulty: 'easy',
    tips: ['喜热怕冷', '开花期控制浇水', '结果后增加施肥']
  },
  {
    id: '6',
    name: '绿萝',
    category: 'flower',
    image: 'https://picsum.photos/id/401/300/300',
    description: '室内净化空气能手，耐阴好养，可垂吊种植。',
    season: ['春', '夏', '秋', '冬'],
    growthCycle: 365,
    waterInterval: 7,
    fertilizerInterval: 30,
    pruneInterval: 60,
    sunlight: 'shade',
    difficulty: 'easy',
    tips: ['喜散射光', '叶面喷水保持湿度', '定期修剪黄叶']
  },
  {
    id: '7',
    name: '柠檬树',
    category: 'fruit',
    image: 'https://picsum.photos/id/431/300/300',
    description: '芳香宜人，四季结果，适合阳台盆栽。',
    season: ['春', '夏', '秋', '冬'],
    growthCycle: 365,
    waterInterval: 5,
    fertilizerInterval: 14,
    pruneInterval: 30,
    sunlight: 'full',
    difficulty: 'medium',
    tips: ['需要充足阳光', '冬季注意保暖', '酸性土壤更佳']
  },
  {
    id: '8',
    name: '罗勒',
    category: 'herb',
    image: 'https://picsum.photos/id/570/300/300',
    description: '意大利菜必备香草，香气浓郁，易种植。',
    season: ['春', '夏', '秋'],
    growthCycle: 45,
    waterInterval: 2,
    fertilizerInterval: 21,
    pruneInterval: 14,
    sunlight: 'full',
    difficulty: 'easy',
    tips: ['喜温暖湿润', '经常掐顶促进分枝', '现蕾及时摘除']
  },
  {
    id: '9',
    name: '黄瓜',
    category: 'vegetable',
    image: 'https://picsum.photos/id/580/300/300',
    description: '生长迅速，产量高，清脆可口，适合搭架种植。',
    season: ['春', '夏'],
    growthCycle: 60,
    waterInterval: 1,
    fertilizerInterval: 10,
    pruneInterval: 7,
    sunlight: 'full',
    difficulty: 'medium',
    tips: ['需要充足水分', '搭架或吊蔓', '及时采收嫩瓜']
  },
  {
    id: '10',
    name: '薰衣草',
    category: 'flower',
    image: 'https://picsum.photos/id/625/300/300',
    description: '紫色花海，芳香舒缓，可做干花和香包。',
    season: ['春', '夏'],
    growthCycle: 180,
    waterInterval: 7,
    fertilizerInterval: 30,
    pruneInterval: 60,
    sunlight: 'full',
    difficulty: 'medium',
    tips: ['喜干燥通风', '土壤排水良好', '花后及时修剪']
  },
  {
    id: '11',
    name: '茄子',
    category: 'vegetable',
    image: 'https://picsum.photos/id/835/300/300',
    description: '紫色健康蔬菜，营养丰富，适合阳台大盆栽种。',
    season: ['春', '夏'],
    growthCycle: 100,
    waterInterval: 3,
    fertilizerInterval: 14,
    pruneInterval: 21,
    sunlight: 'full',
    difficulty: 'medium',
    tips: ['需要大花盆', '搭支架防倒伏', '及时摘除侧芽']
  },
  {
    id: '12',
    name: '茉莉花',
    category: 'flower',
    image: 'https://picsum.photos/id/1080/300/300',
    description: '洁白芳香，花期长，可泡茶饮。',
    season: ['春', '夏', '秋'],
    growthCycle: 365,
    waterInterval: 3,
    fertilizerInterval: 14,
    pruneInterval: 30,
    sunlight: 'full',
    difficulty: 'easy',
    tips: ['喜充足阳光', '花后重剪促开花', '冬季减少浇水']
  }
];

export const mockUserPlants: UserPlant[] = [
  {
    id: 'u1',
    plantId: '1',
    plant: mockPlants[0],
    nickname: '我的小番茄',
    plantedDate: '2024-04-15',
    status: 'growing',
    location: '南向阳台',
    diaries: [
      {
        id: 'd1',
        date: '2024-04-15',
        content: '今天种下了小番茄种子，期待发芽！',
        images: ['https://picsum.photos/id/292/400/400'],
        type: 'note'
      },
      {
        id: 'd2',
        date: '2024-04-22',
        content: '发芽啦！长出了两片嫩绿色的子叶',
        images: ['https://picsum.photos/id/312/400/400'],
        type: 'photo'
      },
      {
        id: 'd3',
        date: '2024-05-01',
        content: '长出了真叶，今天浇了透水',
        images: ['https://picsum.photos/id/326/400/400'],
        type: 'water'
      },
      {
        id: 'd4',
        date: '2024-05-15',
        content: '长到30cm高了，打顶促进侧枝生长',
        images: ['https://picsum.photos/id/401/400/400'],
        type: 'prune'
      }
    ],
    reminders: []
  },
  {
    id: 'u2',
    plantId: '2',
    plant: mockPlants[1],
    nickname: '薄荷君',
    plantedDate: '2024-03-10',
    status: 'growing',
    location: '东向窗台',
    diaries: [
      {
        id: 'd5',
        date: '2024-03-10',
        content: '网购的薄荷苗，种下后浇透水',
        images: ['https://picsum.photos/id/582/400/400'],
        type: 'note'
      },
      {
        id: 'd6',
        date: '2024-04-01',
        content: '已经可以采摘了，今天泡了薄荷茶',
        images: ['https://picsum.photos/id/570/400/400'],
        type: 'photo'
      }
    ],
    reminders: []
  },
  {
    id: 'u3',
    plantId: '3',
    plant: mockPlants[2],
    nickname: '草莓宝宝',
    plantedDate: '2024-02-20',
    status: 'growing',
    location: '南向阳台',
    diaries: [
      {
        id: 'd7',
        date: '2024-02-20',
        content: '裸根草莓苗入盆，用的是营养土',
        images: ['https://picsum.photos/id/312/400/400'],
        type: 'note'
      },
      {
        id: 'd8',
        date: '2024-04-10',
        content: '开花啦！白色的小花真可爱',
        images: ['https://picsum.photos/id/431/400/400'],
        type: 'photo'
      },
      {
        id: 'd9',
        date: '2024-05-05',
        content: '结了小草莓，开始变红了！',
        images: ['https://picsum.photos/id/312/400/400'],
        type: 'photo'
      }
    ],
    reminders: []
  }
];

export const mockReminders: Reminder[] = [
  {
    id: 'r1',
    type: 'water',
    date: '2024-06-10',
    time: '08:00',
    done: false,
    plantId: 'u1',
    plantName: '我的小番茄'
  },
  {
    id: 'r2',
    type: 'fertilizer',
    date: '2024-06-11',
    time: '09:00',
    done: false,
    plantId: 'u3',
    plantName: '草莓宝宝'
  },
  {
    id: 'r3',
    type: 'prune',
    date: '2024-06-12',
    time: '10:00',
    done: false,
    plantId: 'u1',
    plantName: '我的小番茄'
  },
  {
    id: 'r4',
    type: 'water',
    date: '2024-06-10',
    time: '18:00',
    done: true,
    plantId: 'u2',
    plantName: '薄荷君'
  }
];

export const mockBalconyInfo: BalconyInfo = {
  area: 8,
  direction: 'south',
  sunlightHours: 6,
  hasRailing: true
};

export const mockExperts: Expert[] = [
  {
    id: 'e1',
    name: '张农艺师',
    avatar: 'https://picsum.photos/id/64/200/200',
    title: '高级农艺师',
    specialty: ['蔬菜种植', '病虫害防治', '土壤改良'],
    rating: 4.9,
    price: 50,
    available: true
  },
  {
    id: 'e2',
    name: '李园艺师',
    avatar: 'https://picsum.photos/id/91/200/200',
    title: '资深园艺师',
    specialty: ['花卉养护', '盆景造型', '多肉植物'],
    rating: 4.8,
    price: 45,
    available: true
  },
  {
    id: 'e3',
    name: '王教授',
    avatar: 'https://picsum.photos/id/177/200/200',
    title: '植物病理学教授',
    specialty: ['植物病害', '生物防治', '有机种植'],
    rating: 5.0,
    price: 80,
    available: false
  },
  {
    id: 'e4',
    name: '陈技师',
    avatar: 'https://picsum.photos/id/338/200/200',
    title: '果树栽培技师',
    specialty: ['阳台果树', '草莓种植', '肥水管理'],
    rating: 4.7,
    price: 40,
    available: true
  }
];

export const mockPestDiagnosis: PestDiagnosis = {
  id: 'p1',
  image: 'https://picsum.photos/id/1025/400/400',
  diseaseName: '番茄早疫病',
  confidence: 92,
  description: '由茄链格孢菌引起的真菌病害，主要危害叶片，也可危害茎和果实。',
  symptoms: [
    '叶片出现圆形或近圆形褐色病斑',
    '病斑有同心轮纹',
    '湿度大时病斑上有黑色霉层',
    '严重时叶片枯黄脱落'
  ],
  solutions: [
    '及时摘除病叶，带出阳台销毁',
    '加强通风，降低湿度',
    '喷施代森锰锌或百菌清，7-10天一次',
    '增施磷钾肥，提高植株抗病性'
  ],
  severity: 'moderate'
};
