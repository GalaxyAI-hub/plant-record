# 花草养护记录网站 - 技术架构文档

## 技术栈选择
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS（定制莫兰迪色系）
- **状态管理**: Zustand（轻量级状态管理）
- **路由**: React Router DOM
- **图标**: Lucide React
- **日期处理**: date-fns
- **图片生成**: 使用AI图片生成API

## 项目结构
```
plant_programm/
├── src/
│   ├── components/          # 通用组件
│   │   ├── PlantCard.tsx   # 植物卡片组件
│   │   ├── WaterButton.tsx # 浇水按钮组件
│   │   ├── Calendar.tsx    # 日历组件
│   │   └── StatsCard.tsx   # 统计卡片组件
│   ├── pages/              # 页面组件
│   │   ├── Home.tsx        # 首页（植物选择和浇水）
│   │   ├── Calendar.tsx    # 日历页面
│   │   └── Stats.tsx       # 统计页面
│   ├── hooks/              # 自定义Hooks
│   │   ├── usePlants.ts    # 植物数据管理
│   │   ├── useWatering.ts  # 浇水记录管理
│   │   └── useStorage.ts   # 本地存储管理
│   ├── utils/              # 工具函数
│   │   ├── dateUtils.ts    # 日期处理工具
│   │   ├── imageUtils.ts   # 图片处理工具
│   │   └── dataUtils.ts    # 数据处理工具
│   ├── types/              # TypeScript类型定义
│   │   └── index.ts        # 所有类型定义
│   ├── store/              # 状态管理
│   │   └── appStore.ts     # Zustand状态存储
│   ├── constants/          # 常量定义
│   │   └── index.ts        # 植物类型、状态等常量
│   ├── styles/             # 样式文件
│   │   └── globals.css     # 全局样式和莫兰迪色系
│   └── main.tsx            # 应用入口
├── public/
│   └── plant-images/       # 植物图片资源
└── package.json
```

## 数据模型设计

### Plant（植物）
```typescript
interface Plant {
  id: string;
  name: string;
  type: PlantType;
  imageUrl: string;
  addedDate: string; // ISO日期字符串
  description?: string;
}
```

### WateringRecord（浇水记录）
```typescript
interface WateringRecord {
  id: string;
  plantId: string;
  date: string; // ISO日期字符串
  time: string; // 时间字符串
  status?: PlantStatus;
  photoUrl?: string;
  notes?: string;
}
```

### PlantType（植物类型）
```typescript
enum PlantType {
  GREEN_VINE = '绿萝',
  SUCCULENT = '多肉',
  CACTUS = '仙人掌',
  SPIDER_PLANT = '吊兰',
  MONEY_TREE = '发财树',
  CUSTOM = '自定义'
}
```

### PlantStatus（植物状态）
```typescript
enum PlantStatus {
  EXCELLENT = '生长良好',
  GOOD = '状态不错',
  NORMAL = '状态一般',
  NEED_ATTENTION = '需要关注'
}
```

## 本地存储方案

### Storage Keys
- `plants`: 植物列表数据
- `wateringRecords`: 浇水记录数据
- `appSettings`: 应用设置（主题、语言等）

### 数据结构
```typescript
interface AppData {
  plants: Plant[];
  wateringRecords: WateringRecord[];
  settings: AppSettings;
}

interface AppSettings {
  theme: 'light' | 'dark';
  dateFormat: string;
  notifications: boolean;
}
```

## 页面路由设计

### 路由结构
- `/` - 首页（植物选择和浇水）
- `/calendar` - 日历视图
- `/stats` - 数据统计
- `/plant/:id` - 植物详情页

### 导航结构
```typescript
const navigation = [
  { name: '首页', href: '/', icon: Home },
  { name: '日历', href: '/calendar', icon: Calendar },
  { name: '统计', href: '/stats', icon: BarChart }
];
```

## UI设计规范

### 莫兰迪色系
```css
/* 主色调 */
--morandi-green: #a8b5a0;
--morandi-blue: #9db4c4;
--morandi-pink: #d4a5a5;
--morandi-beige: #d4c5a9;
--morandi-gray: #b8b5b0;

/* 辅助色 */
--morandi-light-green: #c8d2c2;
--morandi-light-blue: #b8c9d4;
--morandi-light-pink: #e8c5c5;
--morandi-light-beige: #e8d9c5;

/* 中性色 */
--morandi-white: #fafafa;
--morandi-light-gray: #f5f5f5;
--morandi-dark-gray: #666666;
```

### 动效设计
- 按钮点击：缩放效果（scale(0.95)）
- 卡片hover：轻微上浮和阴影
- 页面切换：淡入淡出
- 图标动画：旋转、弹跳等微动效

### 响应式断点
- 移动端：`< 768px`
- 平板：`768px - 1024px`
- 桌面：`> 1024px`

## 核心功能实现

### 1. 植物管理
- 使用 `usePlants` Hook 管理植物数据
- 支持CRUD操作
- 图片使用AI生成或本地资源

### 2. 浇水记录
- 使用 `useWatering` Hook 管理浇水记录
- 自动记录日期时间
- 支持状态描述和照片上传

### 3. 日历视图
- 使用 `react-calendar` 或自定义日历组件
- 标记有浇水记录的日期
- 点击查看当天详情

### 4. 数据统计
- 计算浇水频率和趋势
- 生成图表（使用 Recharts）
- 近期养护概览

### 5. 本地存储
- 使用 `localStorage` API
- 数据序列化和反序列化
- 错误处理和备份机制

## 性能优化

### 代码分割
- 路由级别的代码分割
- 组件懒加载

### 图片优化
- 使用适当的图片格式
- 图片压缩和缓存
- 懒加载实现

### 状态管理优化
- 避免不必要的重渲染
- 使用 React.memo 和 useMemo
- 状态本地化

## 错误处理

### 数据存储错误
- localStorage 不可用时的降级处理
- 数据损坏时的恢复机制

### 图片加载错误
- 默认图片备用方案
- 加载失败提示

### 用户操作错误
- 表单验证
- 操作确认提示
- 错误信息友好提示

## 浏览器兼容性
- Chrome/Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- 移动端浏览器

## 部署方案
- 静态网站托管（Vercel、Netlify）
- CDN加速
- HTTPS支持