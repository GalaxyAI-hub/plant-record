// 类型定义文件

export interface Plant {
  id: string;
  name: string;
  type: PlantType;
  imageUrl: string;
  addedDate: string; // ISO日期字符串
  description?: string;
}

export interface WateringRecord {
  id: string;
  plantId: string;
  date: string; // ISO日期字符串
  time: string; // 时间字符串
  status?: PlantStatus;
  photoUrl?: string;
  notes?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  dateFormat: string;
  notifications: boolean;
}

export interface AppData {
  plants: Plant[];
  wateringRecords: WateringRecord[];
  settings: AppSettings;
}

export enum PlantType {
  GREEN_VINE = '绿萝',
  SUCCULENT = '多肉',
  CACTUS = '仙人掌',
  SPIDER_PLANT = '吊兰',
  MONEY_TREE = '发财树',
  CUSTOM = '自定义'
}

export enum PlantStatus {
  EXCELLENT = '生长良好',
  GOOD = '状态不错',
  NORMAL = '状态一般',
  NEED_ATTENTION = '需要关注'
}

export interface CalendarDay {
  date: Date;
  hasWatering: boolean;
  wateringRecords: WateringRecord[];
}

export interface StatsData {
  totalWaterings: number;
  recentWaterings: number; // 最近7天
  plantCount: number;
  mostWateredPlant?: Plant;
  wateringTrend: { date: string; count: number }[];
}