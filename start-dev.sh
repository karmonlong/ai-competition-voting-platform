#!/bin/bash

echo "🚀 启动AI竞赛投票平台开发环境"
echo "================================"

# 检查Node.js版本
echo "📋 检查环境..."
node --version
npm --version

# 设置国内npm镜像
echo "🔧 配置国内npm镜像源..."
npm config set registry https://registry.npmmirror.com/

# 检查依赖是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 安装项目依赖..."
    npm install --registry https://registry.npmmirror.com/
else
    echo "✅ 依赖已安装，跳过安装步骤"
fi

# 生成Prisma客户端
echo "🏗️ 生成Prisma客户端..."
npm run db:generate

# 启动开发服务器
echo "🌟 启动开发服务器..."
echo "访问: http://localhost:3000"
echo "按 Ctrl+C 停止服务器"
echo "================================"

npm run dev