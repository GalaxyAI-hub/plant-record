#!/bin/bash
# GitHub推送助手 - 完整流程

echo "🌱 植物养护应用 - GitHub推送助手"
echo "=================================="

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 函数：打印带颜色的消息
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# 检查Git仓库
print_info "检查Git仓库状态..."
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    print_info "初始化Git仓库..."
    git init
fi

# 显示当前状态
echo ""
print_info "当前Git状态："
git status --short

# 添加文件
echo ""
print_info "添加所有文件到暂存区..."
git add .

# 提交更改
echo ""
print_info "提交更改..."
git commit -m "feat: Plant care tracking app with React + TypeScript + Vite

- Add plant management system
- Add watering record tracking  
- Add calendar view for history
- Add statistics dashboard
- Add responsive design with Morandi color scheme
- Add local storage persistence
- Deploy to Vercel"

if [ $? -eq 0 ]; then
    print_success "提交成功！"
else
    print_warning "没有新的更改需要提交"
fi

# GitHub仓库设置
REPO_NAME="plant-record"
REPO_DESCRIPTION="植物养护追踪应用 - React + TypeScript + Vite"

echo ""
print_info "GitHub推送步骤："
echo "1. 访问: https://github.com/new"
echo "2. 创建仓库名为: ${REPO_NAME}"
echo "3. 填写描述: ${REPO_DESCRIPTION}"
echo "4. 选择 'Public'（公开）"
echo "5. 不要勾选任何初始化选项"
echo "6. 点击 'Create repository'"

echo ""
read -p "创建完成后，按回车键继续..."

# 获取GitHub用户名
echo ""
read -p "请输入您的GitHub用户名: " github_username

if [ -z "$github_username" ]; then
    print_error "GitHub用户名不能为空"
    exit 1
fi

# 设置远程仓库
print_info "设置远程仓库..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/${github_username}/${REPO_NAME}.git

# 推送到GitHub
echo ""
print_info "推送到GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    print_success "推送成功！🎉"
    echo ""
    print_info "仓库信息："
    echo "📍 仓库地址: https://github.com/${github_username}/${REPO_NAME}"
    echo "🌐 在线演示: https://traeplantprogramm0s1c.vercel.app"
    echo "📋 项目文档: README.md"
    echo ""
    print_success "您的植物养护应用已成功上传到GitHub！"
else
    echo ""
    print_error "推送失败，请检查："
    echo "• GitHub用户名是否正确: ${github_username}"
    echo "• 仓库是否已创建: ${REPO_NAME}"
    echo "• 网络连接是否正常"
    echo "• 是否有GitHub推送权限"
    echo ""
    print_info "您可以手动运行："
    echo "git remote add origin https://github.com/${github_username}/${REPO_NAME}.git"
    echo "git push -u origin main"
fi