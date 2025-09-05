# AI竞赛投票平台 - 国内部署方案

## 🎯 部署架构（国内优化版）

### 技术栈调整
- **前端**: Vercel (国内访问优化) 或 阿里云静态网站托管
- **后端**: 腾讯云云函数 SCF 或 阿里云函数计算
- **数据库**: 腾讯云PostgreSQL 或 阿里云RDS
- **存储**: 腾讯云COS 或 阿里云OSS
- **CDN**: 腾讯云CDN 或 阿里云CDN
- **域名**: 国内备案域名 + SSL证书

### 为什么选择国内云服务？
1. **访问速度**: 国内节点，延迟更低
2. **合规性**: 符合国内法律法规
3. **成本**: 国内云服务价格更优
4. **技术支持**: 中文支持，时区匹配

## 📋 部署步骤

### 1. 基础设施准备
```bash
# 选择云服务商（推荐腾讯云）
# 1. 注册腾讯云账号
# 2. 完成实名认证
# 3. 申请ICP备案（如需自定义域名）
```

### 2. 创建云服务资源
```bash
# 腾讯云控制台操作
# 1. 创建CloudBase环境（全托管Serverless）
# 2. 创建PostgreSQL数据库
# 3. 创建COS存储桶
# 4. 配置CDN加速
```

### 3. 数据库迁移（从Supabase到国内）
```sql
-- 腾讯云PostgreSQL创建脚本
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";
-- 其他表结构保持不变
```

### 4. 环境变量配置
```bash
# 国内云服务商配置
TENCENT_CLOUD_SECRET_ID=your-secret-id
TENCENT_CLOUD_SECRET_KEY=your-secret-key
TENCENT_CLOUD_REGION=ap-guangzhou

# 数据库配置
DATABASE_URL=postgresql://user:password@localhost:5432/aicompetition

# 存储配置
COS_BUCKET_NAME=ai-competition-1250000000
COS_REGION=ap-guangzhou
```

## 🏗️ 替代方案对比

| 方案 | 优点 | 缺点 | 推荐度 |
|------|------|------|--------|
| **腾讯云CloudBase** | 全托管、自动扩缩容、成本低 | 功能相对简单 | ⭐⭐⭐⭐⭐ |
| **阿里云函数计算** | 性能稳定、生态完善 | 配置复杂、成本较高 | ⭐⭐⭐⭐ |
| **华为云** | 政企支持好、安全性高 | 生态相对较小 | ⭐⭐⭐ |
| **Vercel+国内CDN** | 部署简单、全球加速 | 需要备案、有访问限制 | ⭐⭐⭐ |

## 🚀 推荐方案：腾讯云CloudBase

### 为什么选择CloudBase？
1. **一站式解决方案**: 包含数据库、存储、CDN、域名
2. **Serverless架构**: 按需付费，自动扩缩容
3. **开发友好**: 支持Git自动部署
4. **成本优势**: 免费额度充足，后续成本低

### CloudBase配置步骤

#### 1. 创建CloudBase环境
```bash
# 安装CloudBase CLI
npm install -g @cloudbase/cli

# 登录腾讯云
cloudbase login

# 创建环境
cloudbase env:create ai-competition-env
```

#### 2. 数据库配置
```yaml
# cloudbase/database/schema.sql
# 表结构与Supabase保持一致，移除RLS相关配置
```

#### 3. 存储配置
```yaml
# cloudbase/storage/config.yaml
buckets:
  - name: user-avatars
    permission: private
  - name: competition-files
    permission: private
  - name: public-assets
    permission: public-read
```

#### 4. 函数配置
```yaml
# cloudbase/functions/app.yaml
name: ai-competition-api
runtime: Nodejs16.13
memorySize: 512
timeout: 10
environment:
  variables:
    NODE_ENV: production
    DATABASE_URL: ${{DATABASE_URL}}
```

## 📱 前端部署优化

### 1. 静态资源优化
```javascript
// next.config.js
module.exports = {
  assetPrefix: 'https://cdn.example.com',
  images: {
    domains: ['cos.ap-guangzhou.myqcloud.com'],
  },
  // 国内CDN配置
  headers: async () => {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### 2. 域名和备案
```bash
# 1. 购买国内域名（如阿里云万网）
# 2. 提交ICP备案申请
# 3. 配置SSL证书
# 4. DNS解析到CDN
```

## 🔧 开发环境配置

### 1. 创建国内开发配置
```bash
# 创建国内环境配置文件
cp .env.example .env.china

# 国内环境变量
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_CDN_URL=https://cdn.yourdomain.com
SUPABASE_URL=postgresql://localhost:5432/aicompetition
```

### 2. 数据库迁移工具
```bash
# 创建迁移脚本
npm install -g db-migrate

# 迁移命令
npm run migrate:china
```

## 📊 成本估算（月）

| 服务 | 配置 | 费用（元） |
|------|------|------------|
| CloudBase | 基础版 | 免费 |
| PostgreSQL | 基础版 | ~20 |
| COS存储 | 10GB | ~5 |
| CDN流量 | 100GB | ~10 |
| 域名+SSL | 年费 | ~100 |
| **总计** | | **~35元/月** |

## 🚀 部署命令

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp .env.china.example .env.china

# 3. 数据库迁移
npm run migrate:china

# 4. 部署到CloudBase
cloudbase framework deploy --env ai-competition-env

# 5. 前端部署
npm run deploy:china
```

## 📋 部署检查清单

- [ ] 腾讯云账号注册和实名认证
- [ ] CloudBase环境创建
- [ ] PostgreSQL数据库创建
- [ ] COS存储桶配置
- [ ] 域名购买和备案
- [ ] SSL证书申请
- [ ] CDN配置
- [ ] 环境变量配置
- [ ] 数据库迁移
- [ ] 应用部署
- [ ] 域名解析
- [ ] SSL证书部署
- [ ] 功能测试
- [ ] 性能优化
- [ ] 监控配置

## 🎯 下一步行动

1. **立即执行**: 注册腾讯云账号
2. **环境准备**: 创建CloudBase环境和数据库
3. **代码适配**: 调整任务文件中的技术实现
4. **部署测试**: 先部署测试环境验证方案
5. **生产部署**: 完成备案后部署生产环境

---

*部署方案更新时间: 2025年9月*  
*推荐方案: 腾讯云CloudBase全栈Serverless*