import React, { useState, useEffect } from 'react';
import { Plant, PlantStatus } from '../types';
import { PlantCard, PlantCardSkeleton } from '../components/PlantCard';
import { WaterButton } from '../components/WaterButton';
import { StatsCard, StatsCardSkeleton } from '../components/StatsCard';
import { AddPlantModal } from '../components/AddPlantModal';
import { usePlants } from '../hooks/usePlants';
import { useWatering } from '../hooks/useWatering';
import { useAppStore } from '../store/appStore';
import { formatDateChinese, getRelativeDate } from '../utils/dateUtils';
import { Plus, Search, Leaf, Calendar, TrendingUp, Droplets } from 'lucide-react';

export const Home: React.FC = () => {
  const { plants, addPlant, addDefaultPlants } = usePlants();
  const { addWateringRecord } = useWatering();
  const { setCurrentPage } = useAppStore();
  const { wateringRecords } = useAppStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddPlant, setShowAddPlant] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化默认植物
  useEffect(() => {
    if (plants.length === 0) {
      addDefaultPlants();
    }
    setIsLoading(false);
  }, []);

  // 设置当前页面
  useEffect(() => {
    setCurrentPage('home');
  }, [setCurrentPage]);

  // 处理浇水
  const handleWater = async (plantId: string, status?: PlantStatus, photoUrl?: string, notes?: string) => {
    addWateringRecord(plantId, status, photoUrl, notes);
  };

  // 处理查看植物
  const handleViewPlant = (plant: Plant) => {
    // 导航到植物历史页面
    setCurrentPage('plant-history');
    useAppStore.getState().setSelectedPlantId(plant.id);
  };

  // 过滤植物
  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plant.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 计算统计数据
  const today = new Date().toISOString().split('T')[0];
  const todayCount = wateringRecords.filter(record => record.date === today).length;
  
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const thisWeekStart = weekStart.toISOString().split('T')[0];
  const thisWeekCount = wateringRecords.filter(record => record.date >= thisWeekStart).length;

  // 获取植物的最后浇水时间
  const getLastWatered = (plantId: string) => {
    const records = wateringRecords
      .filter(record => record.plantId === plantId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return records.length > 0 ? records[0].date : undefined;
  };

  // 获取植物浇水次数
  const getWateringCount = (plantId: string) => {
    return wateringRecords
      .filter(record => record.plantId === plantId).length;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* 头部骨架 */}
          <div className="text-center space-y-4">
            <div className="h-8 bg-morandi-light-gray rounded w-64 mx-auto animate-pulse" />
            <div className="h-4 bg-morandi-light-gray rounded w-96 mx-auto animate-pulse" />
          </div>
          
          {/* 统计卡片骨架 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </div>
          
          {/* 植物卡片骨架 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <PlantCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* 页面标题 */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center justify-center space-x-3">
            <Leaf className="w-8 h-8 text-morandi-green" />
            <span>花草养护记录</span>
            <Leaf className="w-8 h-8 text-morandi-green" />
          </h1>
          <p className="text-morandi-gray text-lg">
            每天三步：选植物 → 点浇水 → 看记录，轻松养护你的绿色伙伴
          </p>
        </div>

        {/* 统计概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="我的植物"
            value={plants.length}
            icon={<Leaf className="w-6 h-6" />}
            color="green"
          />
          
          <StatsCard
            title="今日浇水"
            value={todayCount}
            icon={<Droplets className="w-6 h-6" />}
            color="blue"
          />
          
          <StatsCard
            title="本周浇水"
            value={thisWeekCount}
            icon={<Calendar className="w-6 h-6" />}
            color="pink"
          />
        </div>

        {/* 搜索和添加 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-morandi-gray" />
            <input
              type="text"
              placeholder="搜索植物名称或类型..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <button
            onClick={() => setShowAddPlant(true)}
            className="btn-accent flex items-center space-x-2 px-6 py-3"
          >
            <Plus className="w-5 h-5" />
            <span>添加植物</span>
          </button>
        </div>

        {/* 植物网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => (
            <div key={plant.id} className="relative">
              <PlantCard
                plant={plant}
                onWater={handleWater}
                onView={handleViewPlant}
                wateringCount={getWateringCount(plant.id)}
                lastWatered={getLastWatered(plant.id)}
              />
              
              {/* 快速浇水按钮 */}
              <div className="absolute top-4 right-4">
                <WaterButton
                  plantId={plant.id}
                  plantName={plant.name}
                  onWater={handleWater}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 空状态 */}
        {filteredPlants.length === 0 && (
          <div className="text-center py-12">
            <Leaf className="w-16 h-16 text-morandi-gray mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              {searchTerm ? '没有找到匹配的植物' : '还没有添加任何植物'}
            </h3>
            <p className="text-morandi-gray mb-6">
              {searchTerm 
                ? '试试其他关键词，或者添加新的植物' 
                : '点击上方按钮添加你的第一盆植物吧！'
              }
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddPlant(true)}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Plus className="w-5 h-5" />
                <span>添加植物</span>
              </button>
            )}
          </div>
        )}

        {/* 今日浇水建议 */}
        {todayCount === 0 && (
          <div className="card bg-morandi-light-beige/50 border-morandi-beige">
            <div className="flex items-center space-x-4">
              <TrendingUp className="w-8 h-8 text-morandi-beige" />
              <div>
                <h3 className="font-medium text-gray-800">今日养护提醒</h3>
                <p className="text-sm text-morandi-dark-gray">
                  今天还没有记录浇水，去看看哪些植物需要你的关爱吧！
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 添加植物模态框 */}
      <AddPlantModal
        isOpen={showAddPlant}
        onClose={() => setShowAddPlant(false)}
        onAddPlant={addPlant}
      />
    </div>
  );
};