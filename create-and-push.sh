#!/bin/bash
# GitHub推送助手 - 创建仓库并推送

echo "🌱 植物养护应用 - GitHub推送助手"
echo "=================================="

# 检查Git状态
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "🔧 初始化Git仓库..."
    git init
fi

echo "📋 当前Git状态："
git status --short

# 添加所有文件
echo ""
echo "📦 添加所有文件到暂存区..."
git add .

# 提交更改
echo ""
echo "📝 提交更改..."
git commit -m "Initial commit: Plant care tracking app with React + TypeScript + Vite" --allow-empty

# 创建GitHub仓库并推送
echo ""
echo "🚀 创建GitHub仓库 'plant-record' 并推送..."
echo "请稍等，正在创建远程仓库..."

# 使用GitHub API创建仓库（需要token）
curl -X POST \
  -H "Accept: application/vnd.github.v3+json" \
  -H "Authorization: token YOUR_GITHUB_TOKEN" \
  https://api.github.com/user/repos \
  -d '{
    "name": "plant-record",
    "description": "植物养护追踪应用 - React + TypeScript + Vite",
    "private": false,
    "has_issues": true,
    "has_projects": true,
    "has_wiki": true
  }' 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ GitHub仓库创建成功！"
    
    # 添加远程仓库
    git remote remove origin 2>/dev/null || true
    git remote add origin https://github.com/$(git config user.name)/plant-record.git
    
    # 推送到GitHub
    echo "📤 推送到GitHub..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "🎉 推送成功！"
        echo "📍 仓库地址: https://github.com/$(git config user.name)/plant-record"
        echo "🌐 在线演示: https://traeplantprogramm0s1c.vercel.app"
    else
        echo "❌ 推送失败，请检查网络连接和GitHub权限"
    fi
else
    echo "❌ 无法自动创建仓库，请手动创建后推送"
    echo "请访问: https://github.com/new 创建仓库 'plant-record'"
    echo "然后运行: git remote add origin https://github.com/您的用户名/plant-record.git"
    echo "最后运行: git push -u origin main"
fi