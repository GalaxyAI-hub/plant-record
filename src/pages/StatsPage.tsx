import React, { useState, useEffect } from 'react';
import { StatsCard, StatsChartCard, AchievementCard, StatsCardSkeleton } from '../components/StatsCard';
import { usePlants } from '../hooks/usePlants';
import { useWatering } from '../hooks/useWatering';
import { useAppStore } from '../store/appStore';
import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Leaf, Droplets, Award, Calendar, Star } from 'lucide-react';

export const StatsPage: React.FC = () => {
  const { plants } = usePlants();
  const { wateringRecords } = useWatering();
  const { setCurrentPage } = useAppStore();
  const plantStats = useMemo(() => {
    const typeCount: Record<string, number> = {};
    plants.forEach(plant => {
      typeCount[plant.type] = (typeCount[plant.type] || 0) + 1;
    });
    return {
      total: plants.length,
      byType: typeCount
    };
  }, [plants]);

  const wateringStats = useMemo(() => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    const thisWeekStart = weekStart.toISOString().split('T')[0];
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthStart = monthStart.toISOString().split('T')[0];

    const todayCount = wateringRecords.filter(record => record.date === today).length;
    const thisWeekCount = wateringRecords.filter(record => record.date >= thisWeekStart).length;
    const thisMonthCount = wateringRecords.filter(record => record.date >= thisMonthStart).length;

    const byPlant: Record<string, number> = {};
    const byStatus: Record<string, number> = {};
    wateringRecords.forEach(record => {
      byPlant[record.plantId] = (byPlant[record.plantId] || 0) + 1;
      if (record.status) {
        byStatus[record.status] = (byStatus[record.status] || 0) + 1;
      }
    });

    return {
      total: wateringRecords.length,
      today: todayCount,
      thisWeek: thisWeekCount,
      thisMonth: thisMonthCount,
      byPlant,
      byStatus
    };
  }, [wateringRecords]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [trendData, setTrendData] = useState<any[]>([]);

  // 设置当前页面
  useEffect(() => {
    setCurrentPage('stats');
  }, [setCurrentPage]);

  // 初始化加载数据
  useEffect(() => {
    // 确保数据加载完成后再显示内容
    if (plants.length > 0 || wateringRecords.length > 0) {
      setIsLoading(false);
    } else {
      // 如果都没有数据，也停止加载
      setTimeout(() => setIsLoading(false), 1000);
    }
    
    // 直接在组件中生成趋势数据
    const generateTrendData = (days: number = 30) => {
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
    
    const trend = generateTrendData(30);
    setTrendData(trend);
  }, [wateringRecords, plants]);

  // 计算趋势
  const getTrendInfo = () => {
    if (trendData.length < 2) return null;
    
    const recentWeek = trendData.slice(-7).reduce((sum, day) => sum + day.count, 0);
    const previousWeek = trendData.slice(-14, -7).reduce((sum, day) => sum + day.count, 0);
    
    if (previousWeek === 0) return null;
    
    const change = ((recentWeek - previousWeek) / previousWeek) * 100;
    
    return {
      value: Math.round(change),
      isPositive: change > 0
    };
  };

  // 计算连续浇水天数
  const getConsecutiveDays = () => {
    if (wateringRecords.length === 0) return 0;
    
    const uniqueDates = [...new Set(wateringRecords.map(record => record.date))].sort();
    let consecutiveDays = 0;
    let currentStreak = 0;
    let lastDate = null;
    
    for (const dateStr of uniqueDates) {
      const currentDate = new Date(dateStr);
      
      if (lastDate) {
        const diffTime = currentDate.getTime() - lastDate.getTime();
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        
        if (diffDays === 1) {
          currentStreak++;
        } else if (diffDays > 1) {
          consecutiveDays = Math.max(consecutiveDays, currentStreak);
          currentStreak = 1;
        }
      } else {
        currentStreak = 1;
      }
      
      lastDate = currentDate;
    }
    
    return Math.max(consecutiveDays, currentStreak);
  };

  // 成就数据
  const achievements = [
    {
      title: '养护新手',
      description: '完成第一次浇水记录',
      icon: React.createElement(Droplets, { className: "w-5 h-5" }),
      progress: Math.min(wateringRecords.length, 1),
      total: 1
    },
    {
      title: '植物收藏家',
      description: '添加5盆不同的植物',
      icon: React.createElement(Leaf, { className: "w-5 h-5" }),
      progress: Math.min(plants.length, 5),
      total: 5
    },
    {
      title: '勤劳园丁',
      description: '连续7天都有浇水记录',
      icon: React.createElement(Calendar, { className: "w-5 h-5" }),
      progress: Math.min(getConsecutiveDays(), 7),
      total: 7
    },
    {
      title: '养护专家',
      description: '累计浇水50次',
      icon: React.createElement(Award, { className: "w-5 h-5" }),
      progress: Math.min(wateringRecords.length, 50),
      total: 50
    }
  ];

  // 植物类型统计
  const plantTypeData = Object.entries(plantStats.byType).map(([type, count]) => ({
    label: type,
    value: count
  }));

  // 状态统计
  const statusData = Object.entries(wateringStats.byStatus).map(([status, count]) => ({
    label: status,
    value: count
  }));

  if (isLoading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* 标题骨架 */}
          <div className="text-center space-y-4">
            <div className="h-8 bg-morandi-light-gray rounded w-48 mx-auto animate-pulse" />
            <div className="h-4 bg-morandi-light-gray rounded w-64 mx-auto animate-pulse" />
          </div>
          
          {/* 统计卡片骨架 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <StatsCardSkeleton key={index} />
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
            {React.createElement(TrendingUp, { className: "w-8 h-8 text-morandi-green" })}
            <span>养护统计</span>
            {React.createElement(TrendingUp, { className: "w-8 h-8 text-morandi-green" })}
          </h1>
          <p className="text-morandi-gray text-lg">
            了解你的养护习惯和植物健康状况
          </p>
        </div>

        {/* 主要统计 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="总浇水次数"
            value={wateringStats.total}
            icon={<Droplets className="w-6 h-6" />}
            color="blue"
            trend={getTrendInfo()}
          />
          
          <StatsCard
            title="植物数量"
            value={plantStats.total}
            icon={<Leaf className="w-6 h-6" />}
            color="green"
          />
          
          <StatsCard
            title="今日浇水"
            value={wateringStats.today}
            icon={<Calendar className="w-6 h-6" />}
            color="pink"
          />
          
          <StatsCard
            title="本周浇水"
            value={wateringStats.thisWeek}
            icon={<TrendingUp className="w-6 h-6" />}
            color="beige"
          />
        </div>

        {/* 详细统计 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 植物类型分布 */}
          <StatsChartCard
            title="植物类型分布"
            data={plantTypeData}
            color="green"
          />
          
          {/* 植物状态统计 */}
          <StatsChartCard
            title="植物状态统计"
            data={statusData}
            color="blue"
          />
        </div>

        {/* 成就系统 */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center space-x-2">
              <Star className="w-6 h-6 text-morandi-pink" />
              <span>养护成就</span>
              <Star className="w-6 h-6 text-morandi-pink" />
            </h2>
            <p className="text-morandi-gray">
              完成目标，成为养护专家！
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={index}
                title={achievement.title}
                description={achievement.description}
                icon={achievement.icon}
                progress={achievement.progress}
                total={achievement.total}
              />
            ))}
          </div>
        </div>

        {/* 趋势图表 */}
        {trendData.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              最近30天浇水趋势
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-morandi-gray mb-4">
                <span>日期</span>
                <span>浇水次数</span>
              </div>
              
              {trendData.slice(-14).map((day, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-morandi-dark-gray">{day.formattedDate}</span>
                    <span className="font-medium text-gray-800">{day.count} 次</span>
                  </div>
                  
                  <div className="w-full bg-morandi-light-gray rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-morandi-blue transition-all duration-500"
                      style={{ 
                        width: `${Math.max(day.count * 20, day.count > 0 ? 4 : 0)}%` 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 空状态 */}
        {wateringRecords.length === 0 && plants.length === 0 && (
          <div className="card text-center py-12">
            <TrendingUp className="w-16 h-16 text-morandi-gray mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              还没有养护数据
            </h3>
            <p className="text-morandi-gray mb-6">
              开始记录你的植物养护，这里会显示详细的统计数据。
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="btn-primary flex items-center space-x-2 mx-auto"
            >
              <Leaf className="w-5 h-5" />
              <span>开始养护</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};