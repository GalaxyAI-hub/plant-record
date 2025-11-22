import React from 'react';
import { Plant, PlantStatus } from '../types';
import { PLANT_STATUS_OPTIONS } from '../constants';
import { Droplets, Calendar, Info, ExternalLink } from 'lucide-react';
import { formatDateShort, getRelativeDate } from '../utils/dateUtils';

interface PlantCardProps {
  plant: Plant;
  onWater: (plantId: string) => void;
  onView: (plant: Plant) => void;
  wateringCount?: number;
  lastWatered?: string;
}

export const PlantCard: React.FC<PlantCardProps> = ({
  plant,
  onWater,
  onView,
  wateringCount = 0,
  lastWatered
}) => {
  const handleWaterClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWater(plant.id);
  };

  const handleCardClick = () => {
    onView(plant);
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onView(plant);
  };

  return (
    <div 
      className="card card-hover group cursor-pointer animate-fade-in"
      onClick={handleCardClick}
    >
      {/* 植物图片 */}
      <div className="relative overflow-hidden rounded-xl mb-4">
        <img
          src={plant.imageUrl}
          alt={plant.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* 查看详情按钮 */}
        <button
          onClick={handleImageClick}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
          title="查看历史记录"
        >
          <ExternalLink className="w-4 h-4 text-morandi-green" />
        </button>
        
        {/* 浇水按钮 */}
        <button
          onClick={handleWaterClick}
          className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-all duration-200 hover:scale-110 animate-bounce-soft"
        >
          <Droplets className="w-5 h-5 text-morandi-blue" />
        </button>
      </div>

      {/* 植物信息 */}
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-morandi-green transition-colors">
              {plant.name}
            </h3>
            <p className="text-sm text-morandi-gray mt-1">{plant.type}</p>
          </div>
          
          {/* 状态指示器 */}
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-morandi-green rounded-full animate-pulse" />
            <span className="text-xs text-morandi-gray">健康</span>
          </div>
        </div>

        {/* 描述 */}
        {plant.description && (
          <p className="text-sm text-morandi-dark-gray line-clamp-2">
            {plant.description}
          </p>
        )}

        {/* 养护信息 */}
        <div className="flex items-center justify-between pt-3 border-t border-morandi-light-gray/50">
          <div className="flex items-center space-x-4 text-sm text-morandi-gray">
            <div className="flex items-center space-x-1">
              <Droplets className="w-4 h-4" />
              <span>{wateringCount}次</span>
            </div>
            
            {lastWatered && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{getRelativeDate(lastWatered)}</span>
              </div>
            )}
          </div>
          
          <button className="text-morandi-blue hover:text-morandi-green transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// 植物卡片骨架屏
export const PlantCardSkeleton: React.FC = () => {
  return (
    <div className="card animate-pulse">
      <div className="w-full h-48 bg-morandi-light-gray rounded-xl mb-4" />
      
      <div className="space-y-3">
        <div className="h-6 bg-morandi-light-gray rounded w-3/4" />
        <div className="h-4 bg-morandi-light-gray rounded w-1/2" />
        <div className="h-4 bg-morandi-light-gray rounded w-full" />
        <div className="h-4 bg-morandi-light-gray rounded w-2/3" />
        
        <div className="flex items-center justify-between pt-3 border-t border-morandi-light-gray/50">
          <div className="flex space-x-4">
            <div className="h-4 bg-morandi-light-gray rounded w-16" />
            <div className="h-4 bg-morandi-light-gray rounded w-20" />
          </div>
          <div className="h-4 bg-morandi-light-gray rounded w-4" />
        </div>
      </div>
    </div>
  );
};