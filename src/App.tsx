import React, { useState, useEffect, useRef } from 'react';
import { Navigation, MobileNavigation } from './components/Navigation';
import { Home } from './pages/Home';
import { CalendarPage } from './pages/CalendarPage';
import { StatsPage } from './pages/StatsPage';
import { PlantHistoryPage } from './pages/PlantHistoryPage';
import { useCurrentPage } from './store/appStore';
import { useStorage } from './hooks/useStorage';
import { useAppStore } from './store/appStore';

class ErrorBoundary extends React.Component<React.PropsWithChildren, { hasError: boolean }> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen p-6">
          <div className="max-w-6xl mx-auto">
            <div className="card text-center">
              <p className="text-morandi-gray">页面渲染失败</p>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children as React.ReactElement;
  }
}

function App() {
  const currentPage = useCurrentPage();
  const { getAppData } = useStorage();
  const { setSettings, selectedPlantId } = useAppStore();
  const hasLoadedSettings = useRef(false);

  // 初始化应用数据
  useEffect(() => {
    if (!hasLoadedSettings.current) {
      const data = getAppData();
      // 只加载设置数据，植物和浇水记录由各自的hook管理
      setSettings(data.settings);
      hasLoadedSettings.current = true;
    }
  }, [getAppData, setSettings]);

  // 路由处理
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'calendar':
        return <CalendarPage />;
      case 'stats':
        return <StatsPage />;
      case 'plant-history':
        return selectedPlantId ? (
          <PlantHistoryPage 
            plantId={selectedPlantId} 
            onBack={() => useAppStore.getState().setCurrentPage('home')}
          />
        ) : <Home />;
      default:
        return <Home />;
    }
  };

  // 监听浏览器历史变化
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      switch (path) {
        case '/calendar':
          useAppStore.getState().setCurrentPage('calendar');
          break;
        case '/stats':
          useAppStore.getState().setCurrentPage('stats');
          break;
        default:
          useAppStore.getState().setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    handlePopState();
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(135deg, #e8d9c5 0%, #e8c5c5 50%, #b8c9d4 100%)'
    }}>
      {/* 桌面端导航 */}
      <Navigation className="hidden md:block" />
      
      {/* 主要内容区域 */}
      <main className="pb-20 md:pb-0">
        <ErrorBoundary>
          {renderCurrentPage()}
        </ErrorBoundary>
      </main>
      
      {/* 移动端底部导航 */}
      <MobileNavigation />
    </div>
  );
}

export default App;
