# Info Insight - AI 智能洞察平台

基于 React + Tailwind CSS + Lucide React 构建的 AI 智能舆情洞察平台 Demo，支持从任务创建到报告生成的全链路交互体验。

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.x | UI 框架 |
| Vite | 6.x | 构建工具 |
| Tailwind CSS | 3.x | 原子化 CSS 样式 |
| Lucide React | 1.20.x | 图标库 |
| PostCSS + Autoprefixer | - | CSS 后处理 |

## 功能概览

### 页面 A - 极简创建向导
- **预设模版市场**：提供竞品监控、行业舆情周报等专家级模版，免配置一键启动
- **自然语言输入**：用大白话描述洞察目标，Agent 自动决策剩余链路
- **AI 智能推荐面板**：渐进式暴露推荐数据源与关键词，支持自定义增删
- **一键生成报告**：Agent 管道自动调度，思考链动态展示生成过程

### 页面 B - DIY 报告工作台
- **报告大盘预览**：可编辑标题、标签管理、核心洞察观点的增删改
- **任务参数微调**：降噪敏感度、调度频率、过滤引擎等高级参数配置
- **原始数据回溯**：溯源数据源快照，支持原文审计校验，防止 AI 幻觉

## 快速开始

### 环境要求
- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 项目结构

```
info_insight/
├── public/                  # 静态资源
├── src/
│   ├── assets/              # 项目资源文件
│   ├── AIInsightPlatform.jsx  # 核心业务组件（双页面布局）
│   ├── App.jsx              # 应用入口组件
│   ├── App.css              # 应用样式
│   ├── index.css            # 全局样式（Tailwind 指令）
│   └── main.jsx             # React 挂载入口
├── index.html               # HTML 模板
├── tailwind.config.js       # Tailwind CSS 配置
├── postcss.config.js        # PostCSS 配置
├── vite.config.js           # Vite 配置
├── eslint.config.js         # ESLint 配置
└── package.json             # 项目依赖与脚本
```

## 核心组件说明

### `AIInsightPlatform.jsx`

平台核心组件，包含两个主视图：

| 视图 | 状态值 | 说明 |
|------|--------|------|
| 创建向导 | `create` | 模版选择 → 目标输入 → AI 推荐 → 一键生成 |
| 报告工作台 | `workspace` | 报告预览 / 参数微调 / 数据回溯（三个子 Tab） |

主要交互状态：
- `activeView` - 控制页面 A/B 切换
- `activeTab` - 控制工作台子页面切换（`overview` / `finetune` / `backtrack`）
- `aiPanelVisible` - AI 推荐面板显隐
- `isGenerating` - 报告生成加载态

## 许可证

Private - 仅供内部使用
