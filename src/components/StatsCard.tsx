import React from 'react';
import { StatsData } from '../types';
import { TrendingUp, TrendingDown, Droplets, Calendar, Award } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'green' | 'blue' | 'pink' | 'beige';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  trend,
  color = 'green'
}) => {
  const colorClasses = {
    green: 'bg-morandi-green text-white',
    blue: 'bg-morandi-blue text-white',
    pink: 'bg-morandi-pink text-white',
    beige: 'bg-morandi-beige text-morandi-dark-gray'
  };

  const lightColorClasses = {
    green: 'bg-morandi-light-green text-morandi-green',
    blue: 'bg-morandi-light-blue text-morandi-blue',
    pink: 'bg-morandi-light-pink text-morandi-pink',
    beige: 'bg-morandi-light-beige text-morandi-dark-gray'
  };

  return (
    <div className="card card-hover">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm text-morandi-gray font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          
          {trend && (
            <div className={`flex items-center space-x-1 text-xs ${
              trend.isPositive ? 'text-green-600' : 'text-red-500'
            }`}>
              {trend.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-xl ${lightColorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

// 统计卡片骨架屏
export const StatsCardSkeleton: React.FC = () => {
  return (
    <div className="card animate-pulse">
      <div className="flex items-center justify-between">
        <div className="space-y-3">
          <div className="h-4 bg-morandi-light-gray rounded w-20" />
          <div className="h-8 bg-morandi-light-gray rounded w-16" />
          <div className="h-3 bg-morandi-light-gray rounded w-12" />
        </div>
        <div className="w-12 h-12 bg-morandi-light-gray rounded-xl" />
      </div>
    </div>
  );
};

// 统计图表卡片
interface StatsChartCardProps {
  title: string;
  data: { label: string; value: number }[];
  color?: 'green' | 'blue' | 'pink';
}

export const StatsChartCard: React.FC<StatsChartCardProps> = ({
  title,
  data,
  color = 'green'
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  const colorClasses = {
    green: 'bg-morandi-green',
    blue: 'bg-morandi-blue',
    pink: 'bg-morandi-pink'
  };

  return (
    <div className="card">
      <h4 className="text-lg font-semibold text-gray-800 mb-4">{title}</h4>
      
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-morandi-gray">{item.label}</span>
              <span className="font-medium text-gray-800">{item.value}</span>
            </div>
            
            <div className="w-full bg-morandi-light-gray rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${colorClasses[color]}`}
                style={{ width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 成就卡片
interface AchievementCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  total: number;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  title,
  description,
  icon,
  progress,
  total
}) => {
  const percentage = (progress / total) * 100;
  const isCompleted = progress >= total;

  return (
    <div className={`card card-hover ${isCompleted ? 'ring-2 ring-morandi-green' : ''}`}>
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-xl ${
          isCompleted 
            ? 'bg-morandi-green text-white' 
            : 'bg-morandi-light-gray text-morandi-gray'
        }`}>
          {icon}
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-800">{title}</h4>
            {isCompleted && (
              <Award className="w-5 h-5 text-morandi-green" />
            )}
          </div>
          
          <p className="text-sm text-morandi-dark-gray">{description}</p>
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-morandi-gray">
              <span>进度</span>
              <span>{progress}/{total}</span>
            </div>
            
            <div className="w-full bg-morandi-light-gray rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  isCompleted ? 'bg-morandi-green' : 'bg-morandi-blue'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};