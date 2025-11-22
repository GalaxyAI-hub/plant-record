import React from 'react';
import { Home, Calendar, BarChart3, Leaf } from 'lucide-react';
import { useAppStore, useCurrentPage } from '../store/appStore';

interface NavigationProps {
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ className = '' }) => {
  const currentPage = useCurrentPage();
  const { setCurrentPage } = useAppStore();

  const navItems = [
    {
      id: 'home',
      label: '首页',
      icon: Home,
      href: '/'
    },
    {
      id: 'calendar',
      label: '日历',
      icon: Calendar,
      href: '/calendar'
    },
    {
      id: 'stats',
      label: '统计',
      icon: BarChart3,
      href: '/stats'
    }
  ];

  const handleNavClick = (pageId: string, href: string) => {
    setCurrentPage(pageId as any);
    // 这里可以添加路由跳转逻辑
    window.history.pushState({}, '', href);
  };

  return (
    <nav className={`bg-white/80 backdrop-blur-sm border-t border-morandi-light-gray/50 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-morandi-green/10 rounded-lg">
              <Leaf className="w-6 h-6 text-morandi-green" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">花草养护</h1>
              <p className="text-xs text-morandi-gray">记录每一份绿色</p>
            </div>
          </div>

          {/* 导航菜单 */}
          <div className="flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.href)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                    ${
                      isActive
                        ? 'bg-morandi-green text-white shadow-soft'
                        : 'text-morandi-gray hover:text-morandi-green hover:bg-morandi-green/10'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium hidden sm:inline">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 用户信息区域 */}
          <div className="flex items-center space-x-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium text-gray-800">绿色生活</p>
              <p className="text-xs text-morandi-gray">无需登录，本地存储</p>
            </div>
            <div className="w-8 h-8 bg-morandi-light-green rounded-full flex items-center justify-center">
              <Leaf className="w-4 h-4 text-morandi-green" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// 移动端底部导航
export const MobileNavigation: React.FC = () => {
  const currentPage = useCurrentPage();
  const { setCurrentPage } = useAppStore();

  const navItems = [
    {
      id: 'home',
      label: '首页',
      icon: Home,
      href: '/'
    },
    {
      id: 'calendar',
      label: '日历',
      icon: Calendar,
      href: '/calendar'
    },
    {
      id: 'stats',
      label: '统计',
      icon: BarChart3,
      href: '/stats'
    }
  ];

  const handleNavClick = (pageId: string, href: string) => {
    setCurrentPage(pageId as any);
    window.history.pushState({}, '', href);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-morandi-light-gray/50 md:hidden">
      <div className="flex items-center justify-around py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id, item.href)}
              className={`
                flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? 'text-morandi-green'
                    : 'text-morandi-gray hover:text-morandi-green'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};