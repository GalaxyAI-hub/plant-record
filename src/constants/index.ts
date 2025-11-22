// 常量定义文件

import { PlantType, PlantStatus } from '../types';

// 默认植物数据
export const DEFAULT_PLANTS = [
  {
    id: '1',
    name: '绿萝',
    type: PlantType.GREEN_VINE,
    imageUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=A%20beautiful%20green%20pothos%20plant%20with%20heart-shaped%20leaves%20in%20a%20white%20ceramic%20pot%2C%20soft%20natural%20lighting%2C%20morandi%20color%20palette%2C%20minimalist%20style&image_size=square',
    addedDate: new Date().toISOString(),
    description: '常见的室内绿植，叶片心形，容易养护'
  },
  {
    id: '2',
    name: '多肉植物',
    type: PlantType.SUCCULENT,
    imageUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=A%20cute%20succulent%20plant%20with%20thick%20fleshy%20leaves%20in%20a%20small%20ceramic%20pot%2C%20soft%20pastel%20colors%2C%20morandi%20style%2C%20minimalist%20composition&image_size=square',
    addedDate: new Date().toISOString(),
    description: '叶片肥厚，储水能力强，适合懒人养护'
  },
  {
    id: '3',
    name: '仙人掌',
    type: PlantType.CACTUS,
    imageUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=A%20small%20cactus%20plant%20with%20round%20green%20body%20and%20tiny%20spines%20in%20a%20terracotta%20pot%2C%20desert%20aesthetic%2C%20morandi%20earth%20tones%2C%20minimalist%20style&image_size=square',
    addedDate: new Date().toISOString(),
    description: '沙漠植物，耐旱性强，很少需要浇水'
  },
  {
    id: '4',
    name: '吊兰',
    type: PlantType.SPIDER_PLANT,
    imageUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=A%20spider%20plant%20with%20long%20arching%20green%20and%20white%20striped%20leaves%20in%20a%20hanging%20basket%2C%20soft%20natural%20light%2C%20morandi%20color%20scheme%2C%20fresh%20and%20clean%20aesthetic&image_size=square',
    addedDate: new Date().toISOString(),
    description: '叶片细长，有白色条纹，适合悬挂养护'
  },
  {
    id: '5',
    name: '发财树',
    type: PlantType.MONEY_TREE,
    imageUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=A%20money%20tree%20plant%20with%20braided%20trunk%20and%20shiny%20green%20leaves%20in%20a%20decorative%20pot%2C%20symbol%20of%20prosperity%2C%20morandi%20green%20tones%2C%20elegant%20minimalist%20style&image_size=square',
    addedDate: new Date().toISOString(),
    description: '树干编织，寓意吉祥，是很好的室内观赏植物'
  }
];

// 植物状态选项
export const PLANT_STATUS_OPTIONS = [
  { value: 'EXCELLENT', label: '生长良好', color: 'text-green-600' },
  { value: 'GOOD', label: '状态不错', color: 'text-blue-600' },
  { value: 'NORMAL', label: '状态一般', color: 'text-yellow-600' },
  { value: 'NEED_ATTENTION', label: '需要关注', color: 'text-orange-600' }
];

// 本地存储键名
export const STORAGE_KEYS = {
  PLANTS: 'plant_care_plants',
  WATERING_RECORDS: 'plant_care_watering_records',
  SETTINGS: 'plant_care_settings'
};

// 默认应用设置
export const DEFAULT_SETTINGS = {
  theme: 'light' as const,
  dateFormat: 'YYYY-MM-DD',
  notifications: true
};

// 莫兰迪色系定义
export const MORANDI_COLORS = {
  green: '#a8b5a0',
  blue: '#9db4c4',
  pink: '#d4a5a5',
  beige: '#d4c5a9',
  gray: '#b8b5b0',
  lightGreen: '#c8d2c2',
  lightBlue: '#b8c9d4',
  lightPink: '#e8c5c5',
  lightBeige: '#e8d9c5',
  white: '#fafafa',
  lightGray: '#f5f5f5',
  darkGray: '#666666'
};

// 动画配置
export const ANIMATION_CONFIG = {
  button: {
    whileTap: { scale: 0.95 },
    transition: { duration: 0.1 }
  },
  card: {
    hover: { 
      y: -2, 
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)' 
    },
    transition: { duration: 0.2 }
  }
};

// 预生成数据（用于演示）
export const PRESET_DATA = {
  plants: DEFAULT_PLANTS.slice(0, 2),
  wateringRecords: [
    {
      id: 'preset-1',
      plantId: '1',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: '09:30',
      status: PlantStatus.EXCELLENT,
      notes: '今天绿萝状态很好，叶片翠绿'
    },
    {
      id: 'preset-2',
      plantId: '2',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: '18:15',
      status: PlantStatus.GOOD,
      notes: '多肉植物浇水，注意控制水量'
    }
  ]
};