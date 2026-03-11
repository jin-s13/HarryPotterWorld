# 🧙‍♂️ 霍格沃茨魔法世界

![霍格沃茨魔法世界](https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=hogwarts%20castle%20magic%20wizard%20world%20banner%20golden%20purple%20night%20sky%20stars%20harry%20potter%20style%20wide%20screen&image_size=landscape_16_9)

一个基于哈利波特IP的互动小游戏集合，包含学院测试、魔杖测试、呼神守卫、咒语大全等多个魔法主题功能。

## ✨ 功能特性

![功能预览](https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=harry%20potter%20game%20interface%20screenshot%20magic%20ui%20golden%20purple%20theme%20four%20houses%20wands%20spells%20display&image_size=landscape_16_9)

### 🎮 核心游戏
1. **学院帽测试** - 通过回答8个问题，测试你属于霍格沃茨四大学院中的哪一个
2. **魔杖测试** - 根据你的性格和偏好，生成专属于你的魔杖
3. **呼神守卫** - 输入关键词，召唤你的专属守护神

### 📚 实用功能
4. **魔法咒语大全** - 收录12个经典哈利波特咒语，包含效果和使用说明
5. **学院详情介绍** - 四个学院的详细信息，包括特质、知名校友、公共休息室等
6. **巫师名片生成器** - 制作你的专属巫师身份名片

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **样式框架**: TailwindCSS 3
- **状态管理**: Zustand
- **路由管理**: React Router
- **构建工具**: Vite
- **图标库**: Lucide React

## 🚀 快速开始

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm run dev
```

### 构建生产版本
```bash
pnpm run build
```

### 预览生产版本
```bash
pnpm run preview
```

## 🎨 设计特色

- 魔法复古风格UI，还原哈利波特魔法世界氛围
- 响应式设计，完美适配移动端和桌面端
- 流畅的动画效果和微交互
- 四个学院专属主题配色
- 官方风格学院徽章

## 📁 项目结构

```
src/
├── assets/          # 静态资源
├── components/      # 公共组件
├── constants/       # 常量数据（学院、问题、魔杖等）
├── hooks/           # 自定义Hooks
├── pages/           # 页面组件
│   ├── Home.tsx          # 首页
│   ├── Quiz.tsx          # 学院测试页
│   ├── Result.tsx        # 学院结果页
│   ├── Wand.tsx          # 魔杖测试页
│   ├── WandResult.tsx    # 魔杖结果页
│   ├── Patronus.tsx      # 呼神守卫页
│   ├── Spells.tsx        # 咒语大全页
│   ├── HouseDetail.tsx   # 学院详情页
│   └── WizardCard.tsx    # 巫师名片页
├── store/           # 状态管理
├── types/           # TypeScript类型定义
├── App.tsx          # 应用入口
├── main.tsx         # 渲染入口
└── index.css        # 全局样式
```

## 🎮 游戏说明

### 学院帽测试
- 8个精心设计的问题，每个问题对应不同学院特质
- 智能评分算法，精准匹配最适合的学院
- 详细的学院介绍和得分详情
- 支持分享结果功能

### 魔杖测试
- 6个关于性格和魔法偏好的问题
- 8种魔杖木材、4种杖芯类型
- 动态计算魔杖长度和柔韧度
- 生成专属魔杖图片和详细说明

### 呼神守卫
- 输入描述性格或美好回忆的关键词
- 16种不同类型的守护神
- AI生成哈利波特风格的银色守护神插画
- 支持保存和分享功能

### 魔法咒语大全
- 12个经典哈利波特咒语
- 包含咒语名称、中文译名、效果、难度
- 支持按类型筛选和关键词搜索

### 巫师名片生成器
- 自定义姓名、学院、魔杖、守护神信息
- 参考官方Wizard Passport设计风格
- 支持随机生成和下载功能

## 🔧 配置说明

### 环境要求
- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 端口配置
默认开发服务器端口：5174

## 📝 更新日志

### v1.0.0
- ✅ 学院帽测试功能
- ✅ 魔杖测试功能
- ✅ 呼神守卫功能
- ✅ 咒语大全功能
- ✅ 学院详情页面
- ✅ 巫师名片生成器
- ✅ 响应式设计适配
- ✅ 官方风格UI设计

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个项目！

## 📄 许可证

MIT License

## ⚠️ 免责声明

1. 本项目仅作为学习和娱乐用途，哈利波特相关版权归华纳兄弟和J.K.罗琳所有。
2. 本项目代码完全由AI生成，除项目说明文档/需求文档以外，不包含任何人工编写的部分。

## 致谢：本项目的灵感来源
1. 魔法工具集（https://wizard-tool.com/index.html）
2. 哈利波特分院测试（https://harry-potter-house-quiz.org/zh）
