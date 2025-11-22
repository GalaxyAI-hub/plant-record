import { useState, useEffect, useRef } from 'react';
import { WateringRecord, PlantStatus } from '../types';
import { useStorage } from './useStorage';
import { useAppStore } from '../store/appStore';

// 浇水记录管理Hook
export const useWatering = () => {
  const { getAppData, saveAppData, initializeData } = useStorage();
  const [wateringRecords, setWateringRecords] = useState<WateringRecord[]>([]);
  const hasLoadedRecords = useRef(false);

  // 加载浇水记录
  useEffect(() => {
    if (!hasLoadedRecords.current) {
      const loadWateringRecords = () => {
        try {
          initializeData();
          const data = getAppData();
          const loadedRecords = data.wateringRecords || [];
          setWateringRecords(loadedRecords);
          // 同步到全局状态
          useAppStore.getState().setWateringRecords(loadedRecords);
        } catch (error) {
          console.error('加载浇水记录失败:', error);
          setWateringRecords([]);
        }
      };
      loadWateringRecords();
      hasLoadedRecords.current = true;
    }
  }, [getAppData, initializeData]);

  // 添加浇水记录
  const addWateringRecord = (plantId: string, status?: PlantStatus, photoUrl?: string, notes?: string) => {
    const now = new Date();
    const newRecord: WateringRecord = {
      id: generateId(),
      plantId,
      date: now.toISOString().split('T')[0],
      time: now.toTimeString().split(' ')[0].substring(0, 5), // HH:MM格式
      status,
      photoUrl,
      notes
    };

    const updatedRecords = [...wateringRecords, newRecord];
    setWateringRecords(updatedRecords);
    // 同步到全局状态
    useAppStore.getState().setWateringRecords(updatedRecords);
    
    const data = getAppData();
    saveAppData({
      ...data,
      wateringRecords: updatedRecords
    });

    return newRecord;
  };

  // 更新浇水记录
  const updateWateringRecord = (id: string, updates: Partial<WateringRecord>) => {
    const updatedRecords = wateringRecords.map(record => 
      record.id === id ? { ...record, ...updates } : record
    );
    setWateringRecords(updatedRecords);
    // 同步到全局状态
    useAppStore.getState().setWateringRecords(updatedRecords);
    
    const data = getAppData();
    saveAppData({
      ...data,
      wateringRecords: updatedRecords
    });
  };

  // 删除浇水记录
  const deleteWateringRecord = (id: string) => {
    const updatedRecords = wateringRecords.filter(record => record.id !== id);
    setWateringRecords(updatedRecords);
    // 同步到全局状态
    useAppStore.getState().setWateringRecords(updatedRecords);
    
    const data = getAppData();
    saveAppData({
      ...data,
      wateringRecords: updatedRecords
    });
  };

  // 获取植物的浇水记录
  const getPlantWateringRecords = (plantId: string): WateringRecord[] => {
    return wateringRecords.filter(record => record.plantId === plantId);
  };

  // 获取指定日期的浇水记录
  const getWateringRecordsByDate = (date: string): WateringRecord[] => {
    return wateringRecords.filter(record => record.date === date);
  };

  // 获取指定日期范围的浇水记录
  const getWateringRecordsByDateRange = (startDate: string, endDate: string): WateringRecord[] => {
    return wateringRecords.filter(record => {
      const recordDate = new Date(record.date);
      const start = new Date(startDate);
      const end = new Date(endDate);
      return recordDate >= start && recordDate <= end;
    });
  };

  // 获取最近的浇水记录
  const getRecentWateringRecords = (days: number = 7): WateringRecord[] => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return wateringRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= cutoffDate;
    });
  };

  // 生成唯一ID
  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // 获取浇水统计
  const getWateringStats = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const thisWeekStart = new Date(now.setDate(now.getDate() - now.getDay())).toISOString().split('T')[0];
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];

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
  };

  // 获取浇水趋势
  const getWateringTrend = (days: number = 30) => {
    const trend = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const count = wateringRecords.filter(record => record.date === dateStr).length;
      
      trend.push({
        date: dateStr,
        count,
        formattedDate: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
      });
    }
    
    return trend;
  };

  return {
    wateringRecords,
    addWateringRecord,
    updateWateringRecord,
    deleteWateringRecord,
    getPlantWateringRecords,
    getWateringRecordsByDate,
    getWateringRecordsByDateRange,
    getRecentWateringRecords,
    getWateringStats,
    getWateringTrend
  };
};