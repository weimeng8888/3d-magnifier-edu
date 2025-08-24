@echo off
chcp 65001 >nul
title 3D放大镜教学平台 - 一键部署工具

echo.
echo ========================================
echo   3D放大镜教学平台 - 一键部署工具
echo ========================================
echo.
echo 🚀 本工具帮助您将项目部署到在线托管平台
echo.

:main_menu
echo 请选择部署平台：
echo.
echo 1. Gitee Pages（推荐 - 国内访问快）
echo 2. GitHub Pages（国际标准）
echo 3. 查看部署指南
echo 4. 检查项目文件
echo 5. 退出
echo.
set /p choice="请输入选择 (1-5): "

if "%choice%"=="1" goto gitee_deploy
if "%choice%"=="2" goto github_deploy
if "%choice%"=="3" goto show_guide
if "%choice%"=="4" goto check_files
if "%choice%"=="5" goto exit
echo 无效选择，请重新输入
goto main_menu

:gitee_deploy
echo.
echo 🚀 Gitee Pages 部署指南
echo ========================================
echo.
echo 📋 部署步骤：
echo.
echo 1. 注册Gitee账号
echo    访问：https://gitee.com
echo    使用邮箱注册并完成验证
echo.
echo 2. 创建仓库
echo    仓库名：3d-magnifier-edu
echo    可见性：公开
echo    不勾选初始化选项
echo.
echo 3. 上传文件（两种方法选一种）
echo.
echo    方法A - 网页上传（推荐）：
echo    • 进入仓库页面
echo    • 点击"上传文件"
echo    • 拖拽本文件夹所有内容
echo    • 填写提交信息并提交
echo.
echo    方法B - Git命令行：
echo    git init
echo    git remote add origin https://gitee.com/用户名/3d-magnifier-edu.git
echo    git add .
echo    git commit -m "初始化3D放大镜教学平台"
echo    git push -u origin master
echo.
echo 4. 启用Gitee Pages
echo    • 进入仓库 → 服务 → Gitee Pages
echo    • 选择master分支，根目录
echo    • 点击启动，等待1-2分钟
echo.
echo 5. 获取访问链接
echo    https://用户名.gitee.io/3d-magnifier-edu
echo.
echo ✨ 优势：国内访问速度快，无需VPN
echo.
pause
goto main_menu

:github_deploy
echo.
echo 🌍 GitHub Pages 部署指南
echo ========================================
echo.
echo 📋 部署步骤：
echo.
echo 1. 注册GitHub账号
echo    访问：https://github.com
echo    使用邮箱注册并完成验证
echo.
echo 2. 创建仓库
echo    Repository name: 3d-magnifier-edu
echo    Public（公开）
echo    不勾选初始化选项
echo.
echo 3. 上传文件
echo    • 拖拽上传或使用Git命令
echo    • 确保所有文件在根目录
echo.
echo 4. 启用GitHub Pages
echo    • 仓库设置 → Pages
echo    • Source: Deploy from a branch
echo    • Branch: main, Folder: / (root)
echo    • 保存设置
echo.
echo 5. 访问链接（需等待几分钟生效）
echo    https://用户名.github.io/3d-magnifier-edu
echo.
echo ✨ 优势：全球最大代码托管平台，功能强大
echo.
pause
goto main_menu

:show_guide
echo.
echo 📚 详细部署指南
echo ========================================
echo.
echo 📖 请查看以下文档：
echo.
echo • 部署指南.md - 详细部署步骤和平台对比
echo • README.md - 项目基础介绍
echo • 启动指南.md - 本地运行方法
echo.
echo 🌐 推荐平台排序：
echo 1. Gitee Pages（国内首选）
echo 2. GitHub Pages（国际标准）
echo 3. Netlify（功能丰富）
echo 4. Vercel（现代化）
echo.
echo 💡 建议：同时部署到Gitee和GitHub，
echo    国内用户访问Gitee版本，国际用户访问GitHub版本
echo.
pause
goto main_menu

:check_files
echo.
echo 🔍 检查项目文件
echo ========================================
echo.
echo 📁 当前目录文件：
dir /b
echo.
echo ✅ 必需文件检查：
if exist "index.html" (
    echo ✓ index.html - 主页面文件
) else (
    echo ✗ index.html - 缺失！
)

if exist "config.js" (
    echo ✓ config.js - 配置文件
) else (
    echo ✗ config.js - 缺失！
)

if exist "教学功能扩展.js" (
    echo ✓ 教学功能扩展.js - 功能模块
) else (
    echo ✗ 教学功能扩展.js - 缺失！
)

echo.
echo 📝 建议包含的文档：
if exist "README.md" (
    echo ✓ README.md
) else (
    echo ? README.md - 建议添加
)

if exist "部署指南.md" (
    echo ✓ 部署指南.md
) else (
    echo ? 部署指南.md - 建议添加
)

echo.
echo 💾 文件大小检查：
for %%f in (index.html) do echo index.html: %%~zf 字节
for %%f in (config.js) do echo config.js: %%~zf 字节

echo.
echo 🎯 部署准备状态：
if exist "index.html" if exist "config.js" (
    echo ✅ 项目文件完整，可以部署！
) else (
    echo ❌ 缺少必要文件，请检查项目完整性
)

echo.
pause
goto main_menu

:exit
echo.
echo 🎉 感谢使用3D放大镜教学平台部署工具！
echo.
echo 📚 有用的资源：
echo • 部署成功后，分享链接给其他用户
echo • 查看部署指南.md获取详细说明
echo • 遇到问题可查看常见问题解决方案
echo.
echo 🚀 部署成功后的链接示例：
echo • Gitee:  https://用户名.gitee.io/3d-magnifier-edu
echo • GitHub: https://用户名.github.io/3d-magnifier-edu
echo.
echo 💡 小贴士：
echo • 建议收藏部署后的链接
echo • 可以分享给学生和同事使用
echo • 支持所有现代浏览器，包括手机和平板
echo.
pause
exit
