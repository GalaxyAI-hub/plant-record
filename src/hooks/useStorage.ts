import { useState, useEffect } from 'react';
import { AppData, AppSettings, PlantStatus } from '../types';
import { STORAGE_KEYS, DEFAULT_SETTINGS, PRESET_DATA } from '../constants';

// 本地存储管理Hook
export const useStorage = () => {
  const [isInitialized, setIsInitialized] = useState(false);

  // 检查localStorage是否可用
  const isStorageAvailable = (): boolean => {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  };

  // 获取数据
  const getItem = <T>(key: string, defaultValue: T): T => {
    if (!isStorageAvailable()) {
      console.warn('localStorage is not available');
      return defaultValue;
    }

    try {
      const item = localStorage.getItem(key);
      if (item) {
        return JSON.parse(item);
      }
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
    }
    return defaultValue;
  };

  // 设置数据
  const setItem = <T>(key: string, value: T): void => {
    if (!isStorageAvailable()) {
      console.warn('localStorage is not available');
      return;
    }

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
      
      // 处理存储空间不足的情况
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded');
        // 可以尝试清理旧数据或通知用户
      }
    }
  };

  // 删除数据
  const removeItem = (key: string): void => {
    if (!isStorageAvailable()) {
      console.warn('localStorage is not available');
      return;
    }

    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  };

  // 获取所有应用数据
  const getAppData = (): AppData => {
    const plants = getItem(STORAGE_KEYS.PLANTS, []);
    const wateringRecords = getItem(STORAGE_KEYS.WATERING_RECORDS, []);
    const settings = getItem(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

    return {
      plants,
      wateringRecords,
      settings
    };
  };

  // 保存所有应用数据
  const saveAppData = (data: AppData): void => {
    setItem(STORAGE_KEYS.PLANTS, data.plants);
    setItem(STORAGE_KEYS.WATERING_RECORDS, data.wateringRecords);
    setItem(STORAGE_KEYS.SETTINGS, data.settings);
  };

  // 初始化数据（首次使用或数据为空时）
  const initializeData = (): void => {
    const currentData = getAppData();
    
    // 如果没有任何数据，使用预生成数据
    if (currentData.plants.length === 0 && currentData.wateringRecords.length === 0) {
      const initialData: AppData = {
        plants: PRESET_DATA.plants,
        wateringRecords: PRESET_DATA.wateringRecords,
        settings: DEFAULT_SETTINGS
      };
      saveAppData(initialData);
      console.log('Initialized app with preset data');
    }
  };

  // 备份数据
  const backupData = (): string => {
    const data = getAppData();
    return JSON.stringify(data, null, 2);
  };

  // 恢复数据
  const restoreData = (backupString: string): boolean => {
    try {
      const data = JSON.parse(backupString) as AppData;
      
      // 验证数据结构
      if (!data.plants || !data.wateringRecords || !data.settings) {
        throw new Error('Invalid backup data structure');
      }

      saveAppData(data);
      return true;
    } catch (error) {
      console.error('Error restoring data:', error);
      return false;
    }
  };

  // 清除所有数据
  const clearAllData = (): void => {
    removeItem(STORAGE_KEYS.PLANTS);
    removeItem(STORAGE_KEYS.WATERING_RECORDS);
    removeItem(STORAGE_KEYS.SETTINGS);
  };

  // 导出数据（用于下载）
  const exportData = (): void => {
    const data = backupData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `plant-care-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  };

  // 初始化检查
  useEffect(() => {
    if (!isInitialized) {
      initializeData();
      setIsInitialized(true);
    }
  }, [isInitialized]);

  return {
    isStorageAvailable: isStorageAvailable(),
    isInitialized,
    getItem,
    setItem,
    removeItem,
    getAppData,
    saveAppData,
    initializeData,
    backupData,
    restoreData,
    clearAllData,
    exportData
  };
};