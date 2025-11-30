#!/bin/bash
# GitHub仓库创建和推送脚本

echo "🌱 植物养护应用 - GitHub推送助手"
echo "=================================="

# 检查是否已安装GitHub CLI
if ! command -v gh &> /dev/null; then
    echo "❌ 请先安装GitHub CLI: https://cli.github.com/"
    exit 1
fi

# 检查是否已登录GitHub
if ! gh auth status &> /dev/null; then
    echo "❌ 请先登录GitHub: gh auth login"
    exit 1
fi

# 获取仓库名称
read -p "请输入仓库名称 (默认: plant-care-app): " repo_name
repo_name=${repo_name:-plant-care-app}

# 获取仓库描述
read -p "请输入仓库描述: " repo_description

# 创建GitHub仓库
echo "📦 正在创建GitHub仓库..."
gh repo create "$repo_name" \
    --public \
    --description "$repo_description" \
    --source=. \
    --remote=origin \
    --push

if [ $? -eq 0 ]; then
    echo "✅ GitHub仓库创建成功!"
    echo "📍 仓库地址: https://github.com/$(gh api user --jq .login)/$repo_name"
else
    echo "❌ 仓库创建失败，请检查错误信息"
    exit 1
fi

echo "🎉 推送完成！您的代码现在托管在GitHub上。"
echo "🔗 在线演示: https://traeplantprogramm0s1c.vercel.app"