#!/bin/bash
# 简化的GitHub推送脚本

echo "🌱 植物养护应用 - GitHub推送"
echo "============================"

# 检查Git仓库
echo "🔍 检查Git仓库状态..."
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "🔧 初始化Git仓库..."
    git init
fi

# 显示当前状态
echo "📋 当前文件状态："
git status --short | head -20

# 添加文件
echo ""
echo "📦 添加所有文件..."
git add .

# 提交
echo ""
echo "📝 提交更改..."
git commit -m "feat: Plant care tracking app with React + TypeScript + Vite

- Add plant management system
- Add watering record tracking
- Add calendar view for history
- Add statistics dashboard
- Add responsive design with Morandi color scheme
- Add local storage persistence
- Deploy to Vercel"

# 推送到GitHub
echo ""
echo "🚀 准备推送到GitHub..."
echo ""
echo "📋 推送步骤："
echo "1. 访问: https://github.com/new"
echo "2. 创建仓库名为: plant-record"
echo "3. 创建完成后，复制HTTPS地址"
echo "4. 运行以下命令："
echo ""
echo "git remote add origin https://github.com/您的用户名/plant-record.git"
echo "git push -u origin main"
echo ""

read -p "按回车键查看当前分支和远程仓库状态..."

echo ""
echo "📊 当前分支："
git branch -a

echo ""
echo "🌐 远程仓库："
git remote -v

echo ""
echo "✅ 准备就绪！请按上述步骤推送到GitHub。"
echo "🔗 在线演示: https://traeplantprogramm0s1c.vercel.app"