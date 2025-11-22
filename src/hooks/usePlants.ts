import { useState, useEffect, useRef } from 'react';
import { Plant } from '../types';
import { DEFAULT_PLANTS } from '../constants';
import { useStorage } from './useStorage';
import { useAppStore } from '../store/appStore';

// 植物数据管理Hook
export const usePlants = () => {
  const { getAppData, saveAppData, initializeData } = useStorage();
  const [plants, setPlants] = useState<Plant[]>([]);
  const hasLoadedPlants = useRef(false);

  // 加载植物数据
  useEffect(() => {
    if (!hasLoadedPlants.current) {
      const loadPlants = () => {
        try {
          initializeData();
          const data = getAppData();
          const loadedPlants = data.plants || [];
          setPlants(loadedPlants);
          // 同步到全局状态
          useAppStore.getState().setPlants(loadedPlants);
        } catch (error) {
          console.error('加载植物数据失败:', error);
          setPlants([]);
        }
      };
      loadPlants();
      hasLoadedPlants.current = true;
    }
  }, [getAppData, initializeData]);

  // 添加植物
  const addPlant = (plant: Omit<Plant, 'id' | 'addedDate'>) => {
    const newPlant: Plant = {
      ...plant,
      id: generateId(),
      addedDate: new Date().toISOString()
    };

    const updatedPlants = [...plants, newPlant];
    setPlants(updatedPlants);
    // 同步到全局状态
    useAppStore.getState().setPlants(updatedPlants);
    
    const data = getAppData();
    saveAppData({
      ...data,
      plants: updatedPlants
    });

    return newPlant;
  };

  // 更新植物
  const updatePlant = (id: string, updates: Partial<Plant>) => {
    const updatedPlants = plants.map(plant => 
      plant.id === id ? { ...plant, ...updates } : plant
    );
    setPlants(updatedPlants);
    // 同步到全局状态
    useAppStore.getState().setPlants(updatedPlants);
    
    const data = getAppData();
    saveAppData({
      ...data,
      plants: updatedPlants
    });
  };

  // 删除植物
  const deletePlant = (id: string) => {
    const updatedPlants = plants.filter(plant => plant.id !== id);
    setPlants(updatedPlants);
    // 同步到全局状态
    useAppStore.getState().setPlants(updatedPlants);
    
    const data = getAppData();
    saveAppData({
      ...data,
      plants: updatedPlants
    });
  };

  // 获取单个植物
  const getPlant = (id: string): Plant | undefined => {
    return plants.find(plant => plant.id === id);
  };

  // 添加默认植物（首次使用）
  const addDefaultPlants = () => {
    if (plants.length === 0) {
      const defaultPlants = DEFAULT_PLANTS.map(plant => ({
        ...plant,
        id: generateId()
      }));
      
      setPlants(defaultPlants);
      
      const data = getAppData();
      saveAppData({
        ...data,
        plants: defaultPlants
      });
    }
  };

  // 生成唯一ID
  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // 按类型筛选植物
  const getPlantsByType = (type: string): Plant[] => {
    return plants.filter(plant => plant.type === type);
  };

  // 搜索植物
  const searchPlants = (query: string): Plant[] => {
    if (!query.trim()) return plants;
    
    const lowerQuery = query.toLowerCase();
    return plants.filter(plant => 
      plant.name.toLowerCase().includes(lowerQuery) ||
      plant.description?.toLowerCase().includes(lowerQuery)
    );
  };

  // 获取植物统计
  const getPlantStats = () => {
    const typeCount: Record<string, number> = {};
    plants.forEach(plant => {
      typeCount[plant.type] = (typeCount[plant.type] || 0) + 1;
    });

    return {
      total: plants.length,
      byType: typeCount
    };
  };

  return {
    plants,
    addPlant,
    updatePlant,
    deletePlant,
    getPlant,
    addDefaultPlants,
    getPlantsByType,
    searchPlants,
    getPlantStats
  };
};