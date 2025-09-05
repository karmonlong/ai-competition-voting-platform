# 开发环境设置指南

## 🚀 快速开始

### 1. 环境准备
确保已安装：
- Node.js 18+
- npm 9+
- Git

### 2. 克隆项目
```bash
git clone https://github.com/karmonlong/ai-competition-voting-platform.git
cd ai-competition-voting-platform
```

### 3. 配置国内镜像源（重要）
```bash
# 配置npm使用国内镜像
npm config set registry https://registry.npmmirror.com/

# 验证配置
npm config get registry
```

### 4. 安装依赖
```bash
# 安装项目依赖（使用国内镜像加速）
npm install

# 如果遇到网络问题，可以尝试：
npm install --registry https://registry.npmmirror.com/
```

### 5. 环境变量配置
```bash
# 复制环境变量模板
cp .env.local.example .env.local

# 配置Supabase（已预填您的API密钥）
# 文件已包含：
# NEXT_PUBLIC_SUPABASE_URL=https://ajapkrtcjhtpnerjqiiyn.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqYXBrdGNqaHRwbmVyanFpaXlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwMzQ4OTMsImV4cCI6MjA3MjYxMDg5M30.6RmbkxtJa2At1GuN2ncyPxga3VfulEcWwO8d-p8qu8w
```

### 6. 数据库设置
```bash
# 生成Prisma客户端
npm run db:generate

# 推送数据库schema（需要Supabase service role key）
# 请先设置SUPABASE_SERVICE_ROLE_KEY环境变量
npm run db:push

# 启动数据库Studio（可选）
npm run db:studio
```

### 7. 开发服务器
```bash
# 启动开发服务器
npm run dev

# 打开浏览器访问 http://localhost:3000
```

## 📋 开发工作流

### 日常开发命令
```bash
# 开发模式
npm run dev

# 代码检查
npm run lint

# 代码格式化
npm run format

# 类型检查
npm run type-check

# 运行测试
npm test

# 测试覆盖率
npm run test:coverage
```

### Git工作流
```bash
# 创建功能分支
git checkout -b feature/任务编号-功能描述

# 开发完成后
npm run lint
npm run type-check
npm test

# 提交代码
git add .
git commit -m "feat: 任务编号 - 功能描述"

# 推送到远程
git push origin feature/任务编号-功能描述
```

## 🔧 开发工具配置

### VS Code 推荐扩展
1. ESLint
2. Prettier
3. Tailwind CSS IntelliSense
4. TypeScript Importer
5. Prisma
6. GitLens

### 浏览器开发者工具
- React Developer Tools
- Redux DevTools (如果使用Redux)
- Vue.js devtools (如果使用Vue)

## 📁 项目结构说明

```
src/
├── app/                    # Next.js App Router页面
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 根布局
│   └── globals.css        # 全局样式
├── components/             # React组件
│   ├── ui/                # 基础UI组件
│   ├── auth/              # 认证相关组件
│   ├── competitions/      # 竞赛相关组件
│   └── common/            # 通用组件
├── lib/                    # 工具函数和配置
│   ├── supabase.ts        # Supabase客户端配置
│   ├── supabase-client.ts # 客户端Supabase
│   ├── prisma.ts          # Prisma客户端
│   └── utils.ts           # 工具函数
├── hooks/                  # 自定义Hooks
├── types/                  # TypeScript类型定义
└── utils/                  # 工具函数
```

## 🎯 任务开发指南

### 开始新任务
1. 查看对应的GitHub Issue
2. 创建功能分支：`git checkout -b feature/任务编号-功能描述`
3. 按照任务要求进行开发
4. 完成后提交PR

### 任务优先级
1. **基础设施** (001-003): 优先完成
2. **核心功能** (004-007): 并行开发
3. **用户体验** (008-010): 最后完成

## 🧪 测试指南

### 单元测试
```bash
# 运行所有测试
npm test

# 运行特定测试文件
npm test -- --testPathPattern=Button.test.tsx

# 监视模式
npm run test:watch
```

### 集成测试
```bash
# 运行集成测试
npm run test:integration

# 端到端测试（需要额外配置）
npm run test:e2e
```

## 🔒 环境变量

### 开发环境
- `.env.local`: 本地开发配置
- `.env.example`: 环境变量模板

### 生产环境
- 需要在部署平台配置相应的环境变量
- 敏感信息不要提交到代码仓库

## 🐛 常见问题

### 依赖安装失败
```bash
# 清理缓存
npm cache clean --force

# 删除node_modules重新安装
rm -rf node_modules package-lock.json
npm install
```

### Supabase连接失败
1. 检查网络连接
2. 验证API密钥是否正确
3. 检查Supabase项目状态
4. 查看浏览器控制台错误信息

### 端口占用
```bash
# 找到占用3000端口的进程
lsof -i :3000

# 终止进程
kill -9 PID
```

## 📊 性能优化

### 开发环境优化
- 使用React DevTools Profiler分析性能
- 启用Next.js分析：`npm run dev -- --analyze`
- 监控bundle大小

### 代码优化
- 使用React.memo优化组件重渲染
- 合理使用useCallback和useMemo
- 优化图片加载和压缩

## 🚀 部署准备

### 构建检查
```bash
# 生产构建
npm run build

# 检查构建结果
npm run start
```

### 环境检查
- 确认所有环境变量已设置
- 数据库连接正常
- 文件上传功能测试通过
- 认证系统正常工作

## 📞 技术支持

如遇到问题：
1. 查看项目文档
2. 检查GitHub Issues
3. 查看错误日志
4. 创建新的Issue寻求帮助

---

**Happy Coding!** 🎉