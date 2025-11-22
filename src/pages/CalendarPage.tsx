import React, { useState, useEffect } from 'react';
import { Calendar, CalendarSkeleton } from '../components/Calendar';
import { WateringRecord } from '../types';
import { useWatering } from '../hooks/useWatering';
import { usePlants } from '../hooks/usePlants';
import { useAppStore } from '../store/appStore';
import { formatDateChinese, getRelativeDate, formatTime12Hour } from '../utils/dateUtils';
import { Droplets, Calendar as CalendarIcon, Camera, Info } from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { wateringRecords, getWateringRecordsByDate } = useWatering();
  const { plants, getPlant } = usePlants();
  const { setCurrentPage, setSelectedDate } = useAppStore();
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateRecords, setSelectedDateRecords] = useState<WateringRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 设置当前页面
  useEffect(() => {
    setCurrentPage('calendar');
  }, [setCurrentPage]);

  // 初始化加载数据
  useEffect(() => {
    setIsLoading(false);
  }, []);

  // 处理日期点击
  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    const records = getWateringRecordsByDate(date);
    setSelectedDateRecords(records);
  };

  // 处理月份切换
  const handleMonthChange = (date: Date) => {
    setCurrentDate(date);
  };

  // 获取浇水记录用于日历显示
  const getCalendarWateringRecords = () => {
    return wateringRecords.map(record => ({
      date: record.date
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* 标题骨架 */}
          <div className="text-center space-y-4">
            <div className="h-8 bg-morandi-light-gray rounded w-48 mx-auto animate-pulse" />
            <div className="h-4 bg-morandi-light-gray rounded w-64 mx-auto animate-pulse" />
          </div>
          
          {/* 日历骨架 */}
          <CalendarSkeleton />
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
            <CalendarIcon className="w-8 h-8 text-morandi-blue" />
            <span>浇水日历</span>
            <CalendarIcon className="w-8 h-8 text-morandi-blue" />
          </h1>
          <p className="text-morandi-gray text-lg">
            查看你的浇水记录，点击日期了解详情
          </p>
        </div>

        {/* 日历 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 日历主体 */}
          <div className="lg:col-span-2">
            <Calendar
              currentDate={currentDate}
              wateringRecords={getCalendarWateringRecords()}
              onDateClick={handleDateClick}
              onMonthChange={handleMonthChange}
            />
          </div>

          {/* 侧边栏 - 选中日期详情 */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <Info className="w-5 h-5 text-morandi-blue" />
                <span>日期详情</span>
              </h3>
              
              {selectedDateRecords.length > 0 ? (
                <div className="space-y-4">
                  <div className="text-center py-4">
                    <p className="text-2xl font-bold text-morandi-blue">
                      {formatDateChinese(selectedDateRecords[0]?.date || new Date())}
                    </p>
                    <p className="text-sm text-morandi-gray mt-1">
                      {getRelativeDate(selectedDateRecords[0]?.date || new Date())}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    {selectedDateRecords.map((record) => (
                      <div key={record.id} className="p-3 bg-morandi-light-green/20 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Droplets className="w-4 h-4 text-morandi-blue" />
                            <span className="font-medium text-gray-800">
                              {getPlant(record.plantId)?.name || `植物 #${record.plantId.slice(-4)}`}
                            </span>
                          </div>
                          <span className="text-sm text-morandi-gray">
                            {formatTime12Hour(record.time)}
                          </span>
                        </div>
                        
                        {record.status && (
                          <div className="text-sm text-morandi-dark-gray mb-1">
                            状态：{record.status}
                          </div>
                        )}
                        
                        {record.notes && (
                          <div className="text-sm text-morandi-dark-gray">
                            备注：{record.notes}
                          </div>
                        )}
                        
                        {record.photoUrl && (
                          <div className="mt-2">
                            <img
                              src={record.photoUrl}
                              alt="植物照片"
                              className="w-full h-20 object-cover rounded-lg"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <CalendarIcon className="w-12 h-12 text-morandi-gray mx-auto mb-3" />
                  <p className="text-morandi-gray mb-2">选择一个日期</p>
                  <p className="text-sm text-morandi-dark-gray">
                    点击日历上的日期查看当天的浇水记录
                  </p>
                </div>
              )}
            </div>

            {/* 本月统计 */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                本月统计
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-morandi-gray">本月浇水</span>
                  <span className="font-semibold text-gray-800">
                    {wateringRecords.filter(record => {
                      const recordDate = new Date(record.date);
                      return recordDate.getMonth() === currentDate.getMonth() && 
                             recordDate.getFullYear() === currentDate.getFullYear();
                    }).length} 次
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-morandi-gray">活跃天数</span>
                  <span className="font-semibold text-gray-800">
                    {new Set(wateringRecords.map(record => record.date)).size} 天
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-morandi-gray">平均频率</span>
                  <span className="font-semibold text-gray-800">
                    {wateringRecords.length > 0 
                      ? `${Math.round(wateringRecords.length / 30 * 10) / 10} 次/天`
                      : '0 次/天'
                    }
                  </span>
                </div>
              </div>
            </div>

            {/* 最近浇水 */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                最近浇水
              </h3>
              
              {wateringRecords.length > 0 ? (
                <div className="space-y-3">
                  {wateringRecords
                    .slice(-5)
                    .reverse()
                    .map((record) => (
                      <div key={record.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <Droplets className="w-3 h-3 text-morandi-blue" />
                          <span className="text-morandi-dark-gray">
                            {getPlant(record.plantId)?.name || `植物 #${record.plantId.slice(-4)}`}
                          </span>
                        </div>
                        <span className="text-morandi-gray">
                          {getRelativeDate(record.date)}
                        </span>
                      </div>
                    ))
                  }
                </div>
              ) : (
                <div className="text-center py-4">
                  <Droplets className="w-8 h-8 text-morandi-gray mx-auto mb-2" />
                  <p className="text-sm text-morandi-gray">还没有浇水记录</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};