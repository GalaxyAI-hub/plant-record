import React, { useState } from 'react';
import { CalendarDay } from '../types';
import { formatDateISO, formatDateShort, getWeekdayChinese, isToday, getCalendarGrid } from '../utils/dateUtils';
import { Droplets, ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  currentDate: Date;
  wateringRecords: { date: string }[];
  onDateClick: (date: string) => void;
  onMonthChange: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  currentDate,
  wateringRecords,
  onDateClick,
  onMonthChange
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(formatDateISO(new Date()));

  // 获取有浇水记录的日期集合
  const wateringDates = new Set(wateringRecords.map(record => record.date));

  // 切换到上个月
  const goToPreviousMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  // 切换到下个月
  const goToNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  // 处理日期点击
  const handleDateClick = (date: Date) => {
    const dateStr = formatDateISO(date);
    setSelectedDate(dateStr);
    onDateClick(dateStr);
  };

  // 获取日历网格
  const calendarGrid = getCalendarGrid(currentDate);

  // 星期标题
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="card">
      {/* 日历头部 */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          className="p-2 rounded-lg hover:bg-morandi-light-gray transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-morandi-gray" />
        </button>
        
        <h3 className="text-lg font-semibold text-gray-800">
          {currentDate.getFullYear()}年{currentDate.getMonth() + 1}月
        </h3>
        
        <button
          onClick={goToNextMonth}
          className="p-2 rounded-lg hover:bg-morandi-light-gray transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-morandi-gray" />
        </button>
      </div>

      {/* 星期标题 */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center py-2 text-sm font-medium text-morandi-gray">
            {day}
          </div>
        ))}
      </div>

      {/* 日历网格 */}
      <div className="grid grid-cols-7 gap-1">
        {calendarGrid.map((date, index) => {
          const dateStr = formatDateISO(date);
          const hasWatering = wateringDates.has(dateStr);
          const isSelected = dateStr === selectedDate;
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const isTodayDate = isToday(date);

          return (
            <button
              key={index}
              onClick={() => handleDateClick(date)}
              className={`
                relative p-2 text-sm rounded-lg transition-all duration-200
                ${
                  isCurrentMonth
                    ? 'text-gray-800 hover:bg-morandi-light-gray'
                    : 'text-morandi-gray hover:bg-morandi-light-gray/50'
                }
                ${
                  isTodayDate
                    ? 'bg-morandi-green/20 text-morandi-green font-semibold'
                    : ''
                }
                ${
                  isSelected
                    ? 'bg-morandi-blue/20 text-morandi-blue ring-2 ring-morandi-blue/50'
                    : ''
                }
                ${
                  hasWatering && !isSelected
                    ? 'bg-morandi-light-green/30'
                    : ''
                }
              `}
            >
              <div className="flex flex-col items-center space-y-1">
                <span>{date.getDate()}</span>
                
                {/* 浇水标记 */}
                {hasWatering && (
                  <div className="flex items-center justify-center">
                    <Droplets className="w-3 h-3 text-morandi-blue animate-bounce-soft" />
                  </div>
                )}
                
                {/* 今天标记 */}
                {isTodayDate && (
                  <div className="w-1 h-1 bg-morandi-green rounded-full animate-pulse" />
                )}
              </div>
              
              {/* 悬停提示 */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {formatDateShort(date)} {getWeekdayChinese(date)}
                {hasWatering && ' 💧 已浇水'}
              </div>
            </button>
          );
        })}
      </div>

      {/* 图例 */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-morandi-light-gray/50">
        <div className="flex items-center space-x-2 text-xs text-morandi-gray">
          <div className="w-3 h-3 bg-morandi-green/20 rounded" />
          <span>今天</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-morandi-gray">
          <div className="w-3 h-3 bg-morandi-light-green/30 rounded" />
          <span>已浇水</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-morandi-gray">
          <div className="w-3 h-3 bg-morandi-blue/20 rounded ring-1 ring-morandi-blue/50" />
          <span>选中</span>
        </div>
      </div>
    </div>
  );
};

// 日历骨架屏
export const CalendarSkeleton: React.FC = () => {
  return (
    <div className="card animate-pulse">
      {/* 头部骨架 */}
      <div className="flex items-center justify-between mb-6">
        <div className="w-8 h-8 bg-morandi-light-gray rounded" />
        <div className="w-32 h-6 bg-morandi-light-gray rounded" />
        <div className="w-8 h-8 bg-morandi-light-gray rounded" />
      </div>

      {/* 星期标题骨架 */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="h-6 bg-morandi-light-gray rounded" />
        ))}
      </div>

      {/* 日期网格骨架 */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 42 }).map((_, index) => (
          <div key={index} className="h-10 bg-morandi-light-gray rounded" />
        ))}
      </div>

      {/* 图例骨架 */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-morandi-light-gray/50">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-morandi-light-gray rounded" />
            <div className="w-12 h-3 bg-morandi-light-gray rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};