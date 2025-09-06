# 🚀 AI竞赛投票平台 - 快速开始

## 一键启动开发环境

```bash
# 运行启动脚本
./start-dev.sh
```

## 手动步骤

### 1. 环境检查
确保已安装：
- Node.js 18+ ✅ (v18.20.8)
- npm 9+ ✅ (v10.8.2)

### 2. 配置国内镜像（已自动配置）
```bash
npm config set registry https://registry.npmmirror.com/
```

### 3. 安装依赖
```bash
npm install --registry https://registry.npmmirror.com/
```

### 4. 数据库设置
```bash
# 生成Prisma客户端
npm run db:generate

# 推送数据库schema（需要配置service role key）
npm run db:push
```

### 5. 启动开发服务器
```bash
npm run dev
```

访问: http://localhost:3000

## 📋 项目状态检查

### 已完成的文件：
- ✅ package.json - 项目依赖配置
- ✅ .env.local - Supabase配置（含您的API密钥）
- ✅ next.config.js - Next.js配置
- ✅ tsconfig.json - TypeScript配置
- ✅ tailwind.config.js - 样式配置
- ✅ prisma/schema.prisma - 数据库模型
- ✅ src/app/ - Next.js应用结构
- ✅ src/components/ - UI组件
- ✅ src/lib/ - 工具库
- ✅ GitHub Issues - 10个开发任务已创建

### 可用的npm脚本：
```bash
npm run dev          # 开发服务器
npm run build        # 生产构建
npm run start        # 生产服务器
npm run lint         # 代码检查
npm run format       # 代码格式化
npm run test         # 运行测试
npm run db:generate  # 生成Prisma客户端
npm run db:push      # 推送数据库schema
npm run db:studio    # 数据库管理界面
```

## 🎯 下一步开发

### 优先级任务：
1. **任务001**: 验证开发环境 ✅（已完成基础搭建）
2. **任务002**: 实现用户认证系统
3. **任务003**: 配置Supabase数据库

### GitHub Issues:
查看所有任务：https://github.com/karmonxing/ai-competition-voting-platform/issues

## 🔧 开发命令

```bash
# 创建功能分支
git checkout -b feature/002-auth-system

# 开发完成后
git add .
git commit -m "feat: 任务002 - 实现用户认证系统"
git push origin feature/002-auth-system
```

## 🆘 常见问题

### 依赖安装失败
```bash
# 清理缓存
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --registry https://registry.npmmirror.com/
```

### 端口3000被占用
```bash
# 找到占用进程
lsof -i :3000
# 终止进程
kill -9 PID
```

### Supabase连接问题
1. 检查网络连接
2. 验证API密钥是否正确
3. 查看浏览器控制台错误信息

## 📚 相关文档

- [README.md](README.md) - 项目总览
- [DEVELOPMENT.md](DEVELOPMENT.md) - 详细开发指南
- [DEPLOYMENT.md](DEPLOYMENT.md) - 部署方案
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - 项目完成总结

---

**🎉 项目已完全就绪，可以开始开发！**

**祝您编码愉快！** 🚀

*快速开始指南 - 2025年9月6日*