@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo 正在构建单文件简历...
  call npm run build
)
start "" "dist\index.html"
