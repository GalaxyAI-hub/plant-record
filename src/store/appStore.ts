import { create } from 'zustand';
import { AppSettings, Plant, WateringRecord } from '../types';
import { DEFAULT_SETTINGS } from '../constants';

// 应用状态管理
interface AppState {
  // 数据状态
  plants: Plant[];
  wateringRecords: WateringRecord[];
  settings: AppSettings;
  
  // UI状态
  currentPage: 'home' | 'calendar' | 'stats' | 'plant-history';
  selectedDate: string;
  selectedPlantId: string | null;
  isLoading: boolean;
  
  // 操作方法
  setPlants: (plants: Plant[]) => void;
  setWateringRecords: (records: WateringRecord[]) => void;
  setSettings: (settings: AppSettings) => void;
  setCurrentPage: (currentPage: 'home' | 'calendar' | 'stats' | 'plant-history') => void;
  setSelectedDate: (date: string) => void;
  setSelectedPlantId: (id: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  
  // 便捷方法
  addPlant: (plant: Plant) => void;
  removePlant: (plantId: string) => void;
  addWateringRecord: (record: WateringRecord) => void;
  removeWateringRecord: (recordId: string) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // 初始状态
  plants: [],
  wateringRecords: [],
  settings: DEFAULT_SETTINGS,
  currentPage: 'home',
  selectedDate: new Date().toISOString().split('T')[0],
  selectedPlantId: null,
  isLoading: false,

  // 基本设置方法
  setPlants: (plants) => set({ plants }),
  setWateringRecords: (wateringRecords) => set({ wateringRecords }),
  setSettings: (settings) => set({ settings }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  setSelectedPlantId: (selectedPlantId) => set({ selectedPlantId }),
  setIsLoading: (isLoading) => set({ isLoading }),

  // 添加植物
  addPlant: (plant) => {
    const { plants } = get();
    set({ plants: [...plants, plant] });
  },

  // 移除植物
  removePlant: (plantId) => {
    const { plants, wateringRecords } = get();
    set({ 
      plants: plants.filter(p => p.id !== plantId),
      wateringRecords: wateringRecords.filter(r => r.plantId !== plantId)
    });
  },

  // 添加浇水记录
  addWateringRecord: (record) => {
    const { wateringRecords } = get();
    set({ wateringRecords: [...wateringRecords, record] });
  },

  // 移除浇水记录
  removeWateringRecord: (recordId) => {
    const { wateringRecords } = get();
    set({ wateringRecords: wateringRecords.filter(r => r.id !== recordId) });
  },

  // 更新设置
  updateSettings: (updates) => {
    const { settings } = get();
    set({ settings: { ...settings, ...updates } });
  },
}));

// 选择器
export const usePlants = () => useAppStore(state => state.plants);
export const useWateringRecords = () => useAppStore(state => state.wateringRecords);
export const useSettings = () => useAppStore(state => state.settings);
export const useCurrentPage = () => useAppStore(state => state.currentPage);
export const useSelectedDate = () => useAppStore(state => state.selectedDate);
export const useSelectedPlantId = () => useAppStore(state => state.selectedPlantId);
export const useIsLoading = () => useAppStore(state => state.isLoading);

// 计算选择器
export const usePlantById = (plantId: string) => {
  return useAppStore(state => state.plants.find(p => p.id === plantId));
};

export const useWateringRecordsByDate = (date: string) => {
  return useAppStore(state => state.wateringRecords.filter(r => r.date === date));
};

export const useWateringRecordsByPlant = (plantId: string) => {
  return useAppStore(state => state.wateringRecords.filter(r => r.plantId === plantId));
};

export const useRecentWateringRecords = (days: number = 7) => {
  return useAppStore(state => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return state.wateringRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= cutoffDate;
    });
  });
};

export const usePlantStats = () => {
  return useAppStore(state => {
    const { plants } = state;
    const typeCount: Record<string, number> = {};
    plants.forEach(plant => {
      typeCount[plant.type] = (typeCount[plant.type] || 0) + 1;
    });

    return {
      total: plants.length,
      byType: typeCount
    };
  });
};

export const useWateringStats = () => {
  return useAppStore(state => {
    const { wateringRecords } = state;
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    // 计算本周开始日期
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    const thisWeekStart = weekStart.toISOString().split('T')[0];
    
    // 计算本月开始日期
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthStart = monthStart.toISOString().split('T')[0];

    const todayCount = wateringRecords.filter(record => record.date === today).length;
    const thisWeekCount = wateringRecords.filter(record => record.date >= thisWeekStart).length;
    const thisMonthCount = wateringRecords.filter(record => record.date >= thisMonthStart).length;

    // 按植物统计
    const plantStats: Record<string, number> = {};
    wateringRecords.forEach(record => {
      plantStats[record.plantId] = (plantStats[record.plantId] || 0) + 1;
    });

    // 按状态统计
    const statusStats: Record<string, number> = {};
    wateringRecords.forEach(record => {
      if (record.status) {
        statusStats[record.status] = (statusStats[record.status] || 0) + 1;
      }
    });

    return {
      total: wateringRecords.length,
      today: todayCount,
      thisWeek: thisWeekCount,
      thisMonth: thisMonthCount,
      byPlant: plantStats,
      byStatus: statusStats
    };
  });
};