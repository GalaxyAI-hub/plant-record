import { format, parseISO, isValid } from 'date-fns';

// 日期格式化工具函数

/**
 * 格式化日期为ISO字符串（YYYY-MM-DD）
 */
export const formatDateISO = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-MM-dd');
};

/**
 * 格式化日期为中文显示格式
 */
export const formatDateChinese = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy年MM月dd日');
};

/**
 * 格式化日期时间为中文显示格式（包含时间）
 */
export const formatDateTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy年MM月dd日 HH:mm');
};

/**
 * 格式化日期为简短格式（MM月DD日）
 */
export const formatDateShort = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MM月dd日');
};

/**
 * 格式化时间为12小时制
 */
export const formatTime12Hour = (time: string): string => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const period = hour >= 12 ? '下午' : '上午';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${period}${displayHour}:${minutes}`;
};

/**
 * 获取今天是周几（中文）
 */
export const getWeekdayChinese = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return weekdays[dateObj.getDay()];
};

/**
 * 获取相对时间描述（今天、昨天、明天等）
 */
export const getRelativeDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const today = new Date();
  const targetDate = new Date(dateObj);
  
  // 重置时间部分，只比较日期
  today.setHours(0, 0, 0, 0);
  targetDate.setHours(0, 0, 0, 0);
  
  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return '今天';
  if (diffDays === -1) return '昨天';
  if (diffDays === 1) return '明天';
  if (diffDays > 0) return `${diffDays}天后`;
  return `${Math.abs(diffDays)}天前`;
};

/**
 * 获取本月第一天
 */
export const getFirstDayOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

/**
 * 获取本月最后一天
 */
export const getLastDayOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

/**
 * 获取指定月份的所有日期
 */
export const getDaysInMonth = (date: Date): Date[] => {
  const firstDay = getFirstDayOfMonth(date);
  const lastDay = getLastDayOfMonth(date);
  const days: Date[] = [];
  
  for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
    days.push(new Date(d));
  }
  
  return days;
};

/**
 * 获取日历网格（包含前后月份的日期）
 */
export const getCalendarGrid = (date: Date): Date[] => {
  const firstDay = getFirstDayOfMonth(date);
  const lastDay = getLastDayOfMonth(date);
  
  // 获取第一天是周几（0=周日）
  const firstDayOfWeek = firstDay.getDay();
  
  // 获取最后一天是周几
  const lastDayOfWeek = lastDay.getDay();
  
  const grid: Date[] = [];
  
  // 添加上个月的日期
  const prevMonth = new Date(date.getFullYear(), date.getMonth() - 1, 1);
  const prevMonthLastDay = getLastDayOfMonth(prevMonth);
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = new Date(prevMonthLastDay);
    day.setDate(prevMonthLastDay.getDate() - i);
    grid.push(day);
  }
  
  // 添加本月日期
  for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
    grid.push(new Date(d));
  }
  
  // 添加下个月的日期
  const remainingDays = 42 - grid.length; // 6周 × 7天
  const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
  for (let i = 0; i < remainingDays; i++) {
    const day = new Date(nextMonth);
    day.setDate(nextMonth.getDate() + i);
    grid.push(day);
  }
  
  return grid;
};

/**
 * 检查日期是否为今天
 */
export const isToday = (date: Date | string): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const today = new Date();
  return formatDateISO(dateObj) === formatDateISO(today);
};

/**
 * 检查日期是否有效
 */
export const isValidDate = (date: Date | string): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isValid(dateObj);
};

/**
 * 获取两个日期之间的所有日期
 */
export const getDatesBetween = (startDate: string, endDate: string): string[] => {
  const dates: string[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    dates.push(formatDateISO(d));
  }
  
  return dates;
};