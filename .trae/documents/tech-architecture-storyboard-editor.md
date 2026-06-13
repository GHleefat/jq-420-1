## 1. 架构设计

```mermaid
graph TD
    UI["React 界面层"] --> State["Zustand 状态管理"]
    UI --> Hooks["自定义 Hooks"]
    State --> Utils["工具函数库"]
    UI --> Components["组件库"]
    Components --> Cards["镜头卡片"]
    Components --> Layout["布局组件"]
    Components --> Export["导出模块"]
    Hooks --> Drag["useDragDrop"]
    Hooks --> Duration["useDuration"]
    Utils --> ExportUtils["导出工具"]
    Utils --> TimeUtils["时间计算"]
    State --> Storage["LocalStorage 持久化"]
```

纯前端单页应用，无后端依赖，数据本地存储。采用 React 组件化架构，Zustand 管理全局状态，自定义 Hooks 封装拖拽和时长计算逻辑。

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand 4
- **拖拽库**：`@dnd-kit/core` + `@dnd-kit/sortable` - 现代拖拽解决方案，支持触控
- **图标库**：lucide-react
- **导出方案**：原生 `html2canvas` 用于图片生成，浏览器 `window.print()` 用于打印
- **数据持久化**：LocalStorage

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| `/` | 分镜编辑器主页面 |

单页面应用，无需复杂路由。所有功能在主页完成。

## 4. 数据模型

### 4.1 数据结构定义

```mermaid
erDiagram
    PROJECT {
        string id "项目ID"
        string title "项目标题"
        int targetDuration "目标时长(秒)"
        Shot[] shots "镜头列表"
        datetime createdAt "创建时间"
        datetime updatedAt "更新时间"
    }

    SHOT {
        string id "镜头ID"
        int order "排序序号"
        string sceneType "景别"
        string description "画面描述"
        string dialogue "台词"
        int duration "时长(秒)"
        string notes "备注"
        datetime createdAt "创建时间"
    }

    PROJECT ||--o{ SHOT : contains
```

### 4.2 TypeScript 类型定义

```typescript
type ShotType = '大远景' | '远景' | '全景' | '中景' | '近景' | '特写' | '大特写' | '其他';

interface Shot {
  id: string;
  order: number;
  sceneType: ShotType;
  description: string;
  dialogue: string;
  duration: number;
  notes: string;
  createdAt: number;
}

interface Project {
  id: string;
  title: string;
  targetDuration: number;
  shots: Shot[];
  createdAt: number;
  updatedAt: number;
}
```

### 4.3 初始 Mock 数据

应用启动时加载 3 个示例镜头，帮助用户快速理解使用方式：

| 镜头 | 景别 | 画面描述 | 台词 | 时长 |
|------|------|---------|------|------|
| 1 | 全景 | 清晨阳光穿过树林，主角从远处走来 | （旁白）新的一天开始了 | 5秒 |
| 2 | 中景 | 主角停下脚步，抬头望向天空 | 深呼吸，微笑 | 3秒 |
| 3 | 特写 | 主角手中的旧照片，手指轻轻划过 | 「一切都会好起来的」 | 4秒 |

## 5. 核心模块说明

### 5.1 Zustand Store (`src/store/useStoryboardStore.ts`)

```typescript
interface StoryboardState {
  project: Project;
  addShot: (shot: Omit<Shot, 'id' | 'order' | 'createdAt'>) => void;
  updateShot: (id: string, updates: Partial<Shot>) => void;
  deleteShot: (id: string) => void;
  reorderShots: (fromIndex: number, toIndex: number) => void;
  setTargetDuration: (seconds: number) => void;
  setTitle: (title: string) => void;
  getTotalDuration: () => number;
  isOverDuration: () => boolean;
  loadFromStorage: () => void;
}
```

### 5.2 自定义 Hooks

- `useDragDrop.ts` - 封装 dnd-kit 拖拽逻辑
- `useDuration.ts` - 时长格式化、进度计算、警告状态

### 5.3 工具函数

- `timeUtils.ts` - 秒与分:秒格式互转、时长格式化
- `exportUtils.ts` - 分镜表排版、图片生成、打印设置

### 5.4 组件结构

```
src/
├── components/
│   ├── Header.tsx          # 顶部工具栏
│   ├── DurationPanel.tsx   # 总时长面板
│   ├── ShotCard.tsx        # 镜头卡片
│   ├── ShotList.tsx        # 卡片列表容器
│   ├── ShotForm.tsx        # 镜头表单
│   ├── ExportModal.tsx     # 导出预览弹窗
│   └── EmptyState.tsx      # 空状态
├── store/
│   └── useStoryboardStore.ts
├── hooks/
│   ├── useDragDrop.ts
│   └── useDuration.ts
├── utils/
│   ├── timeUtils.ts
│   └── exportUtils.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```
