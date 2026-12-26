@echo off
setlocal EnableDelayedExpansion

rem ============================================================
rem  香橙派文档站 - Windows 快速启动脚本(预览 / 测试)
rem
rem  用法:
rem    start.bat              启动开发服务器(热更新,默认 8097 端口,自动打开浏览器)
rem    start.bat 8080         指定端口启动开发服务器
rem    start.bat serve        构建生产版本并预览(默认 8097 端口)
rem    start.bat serve 8080   构建生产版本并预览(指定端口)
rem
rem  可选环境变量:
rem    NO_OPEN=1              不自动打开浏览器
rem    HOST=127.0.0.1         指定监听地址(默认 0.0.0.0,允许局域网访问)
rem ============================================================

cd /d "%~dp0"

set "MODE=dev"
set "PORT=8097"
if not defined HOST set "HOST=0.0.0.0"
set "OPEN_FLAG="

if /i "%~1"=="serve" (
  set "MODE=serve"
  if not "%~2"=="" set "PORT=%~2"
) else if /i "%~1"=="build" (
  set "MODE=serve"
  if not "%~2"=="" set "PORT=%~2"
) else if not "%~1"=="" (
  set "PORT=%~1"
)

if "%NO_OPEN%"=="1" set "OPEN_FLAG=--no-open"

rem 端口必须是纯数字
echo %PORT%| findstr /r /c:"^[0-9][0-9]*$" >nul
if errorlevel 1 (
  echo [错误] 端口号无效: %PORT%
  echo 用法: start.bat [serve] [端口]
  echo.
  pause
  exit /b 1
)

rem 检查 node,找不到时自动搜索常见安装位置(含 WorkBuddy 托管目录)
where node >nul 2>nul
if errorlevel 1 (
  set "NODE_DIR="
  if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles%\nodejs"
  if not defined NODE_DIR if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles(x86)%\nodejs"
  if not defined NODE_DIR if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_DIR=%LOCALAPPDATA%\Programs\nodejs"
  if not defined NODE_DIR (
    set "WB_NODE_ROOT=%USERPROFILE%\.workbuddy\binaries\node\versions"
    if exist "!WB_NODE_ROOT!\current" (
      set /p WB_NODE_VER=<"!WB_NODE_ROOT!\current"
      if exist "!WB_NODE_ROOT!\!WB_NODE_VER!\node.exe" set "NODE_DIR=!WB_NODE_ROOT!\!WB_NODE_VER!"
    )
  )
  if defined NODE_DIR (
    echo 已在 "!NODE_DIR!" 找到 node,当前窗口临时加入 PATH。
    set "PATH=!NODE_DIR!;!PATH!"
  )
)
where node >nul 2>nul
if errorlevel 1 (
  echo [错误] 未找到 node,请先安装 Node.js 20 或更高版本: https://nodejs.org/
  echo 如果已经安装,请确认 node 已加入系统环境变量 PATH。
  echo.
  pause
  exit /b 1
)

rem 首次运行自动安装依赖
if not exist "node_modules\" (
  echo 首次运行,正在安装依赖,使用 CN 镜像,请稍候...
  call npm config set registry https://registry.npmmirror.com >nul 2>nul
  call npm install
  if errorlevel 1 (
    echo [错误] 依赖安装失败,请检查网络后重试。
    echo.
    pause
    exit /b 1
  )
)

rem 检查 Windows 原生 rspack 绑定(依赖若是从 Linux 环境拷贝过来会缺失)
set "RSPACK_DIR=node_modules\@rspack\binding-win32-x64-msvc"
set "RSPACK_PKG=@rspack/binding-win32-x64-msvc"
if /i "%PROCESSOR_ARCHITECTURE%"=="ARM64" (
  set "RSPACK_DIR=node_modules\@rspack\binding-win32-arm64-msvc"
  set "RSPACK_PKG=@rspack/binding-win32-arm64-msvc"
) else if /i "%PROCESSOR_ARCHITECTURE%"=="x86" (
  set "RSPACK_DIR=node_modules\@rspack\binding-win32-ia32-msvc"
  set "RSPACK_PKG=@rspack/binding-win32-ia32-msvc"
)
if not exist "!RSPACK_DIR!\" (
  echo 检测到缺少 Windows 原生 rspack 绑定,正在补装 !RSPACK_PKG! ...
  call npm install !RSPACK_PKG! --no-save
)

rem 端口占用检查
set "PORT_IN_USE="
for /f "tokens=*" %%a in ('netstat -ano ^| findstr /i /r /c:":%PORT% .*LISTENING"') do set "PORT_IN_USE=1"
if defined PORT_IN_USE (
  echo [错误] 端口 %PORT% 已被占用,请换一个端口。
  if /i "%MODE%"=="serve" (
    echo 提示: start.bat serve 8080
  ) else (
    echo 提示: start.bat 8080
  )
  echo.
  pause
  exit /b 1
)

rem 获取局域网 IP,失败则忽略,使用 ipconfig 避免依赖 PowerShell
set "LAN_IP="
set "IP_FALLBACK="
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i /c:"IPv4"') do (
  set "IP_T=%%a"
  set "IP_T=!IP_T: =!"
  for /f "tokens=1 delims=(" %%b in ("!IP_T!") do set "IP_T=%%b"
  if not "!IP_T!"=="" if not "!IP_T:~0,8!"=="169.254." (
    if not defined IP_FALLBACK set "IP_FALLBACK=!IP_T!"
    if "!IP_T:~0,8!"=="192.168." if not defined LAN_IP set "LAN_IP=!IP_T!"
  )
)
if not defined LAN_IP if defined IP_FALLBACK set "LAN_IP=!IP_FALLBACK!"

echo ========================================
if /i "%MODE%"=="serve" (
  echo  香橙派文档站 - 预览生产版本
  echo  模式: 先构建再预览
) else (
  echo  香橙派文档站 - 开发服务器
  echo  模式: 热更新预览 / 测试
)
echo  本机访问:   http://localhost:%PORT%
if defined LAN_IP echo  局域网访问: http://!LAN_IP!:%PORT%
echo  按 Ctrl+C 停止服务
echo ========================================
echo.

if /i "%MODE%"=="serve" (
  node "node_modules\@docusaurus\core\bin\docusaurus.mjs" serve --build --host %HOST% --port %PORT% !OPEN_FLAG!
) else (
  node "node_modules\@docusaurus\core\bin\docusaurus.mjs" start --host %HOST% --port %PORT% !OPEN_FLAG!
)

if errorlevel 1 (
  echo.
  echo [错误] 启动失败,请查看上面的错误信息。
  pause
)

endlocal
exit /b 0
