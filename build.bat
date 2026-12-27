@echo off
setlocal EnableDelayedExpansion

rem ============================================================
rem  香橙派文档站 - 快速构建与打包脚本
rem
rem  用法:
rem    build.bat                  正式构建(根路径)+ 打包 build.tar.gz,不自动启动 dev server
rem    build.bat nopack           只构建 build 目录,不打 tar.gz 包
rem    build.bat gh               GitHub Pages 子路径构建,包名为 build-gh.tar.gz,不覆盖正式包
rem    build.bat restart          构建完成后在独立窗口恢复 dev server(默认不启动)
rem    参数可组合: build.bat nopack restart
rem
rem  可选环境变量:
rem    PORT=8097                  构建前要停止的 dev server 端口(默认 8097)
rem    SITE_URL / SITE_BASE_URL   手动指定构建域名与基础路径(优先级高于默认)
rem    NO_PAUSE=1                 出错时不暂停等待按键(供脚本或 CI 调用)
rem ============================================================

cd /d "%~dp0"

if not defined PORT set "PORT=8097"
set "DO_PACK=1"
set "MODE=prod"
set "DO_RESTART=0"

:parse_args
if "%~1"=="" goto args_done
if /i "%~1"=="nopack" (
  set "DO_PACK=0"
) else if /i "%~1"=="gh" (
  set "MODE=gh"
) else if /i "%~1"=="restart" (
  set "DO_RESTART=1"
) else if /i "%~1"=="norestart" (
  set "DO_RESTART=0"
) else if /i "%~1"=="help" (
  goto show_help
) else if /i not "%~1"=="" (
  echo [提示] 忽略未知参数: %~1
)
shift
goto parse_args

:args_done
rem 端口号必须是纯数字
echo %PORT%| findstr /r /c:"^[0-9][0-9]*$" >nul
if errorlevel 1 (
  echo [错误] 端口参数无效: %PORT%
  echo.
  if not "%NO_PAUSE%"=="1" pause
  exit /b 1
)

if /i "%MODE%"=="gh" (
  if not defined SITE_URL set "SITE_URL=https://myxxr.github.io"
  if not defined SITE_BASE_URL set "SITE_BASE_URL=/orange-pi-docs/"
  set "PKG=build-gh.tar.gz"
) else (
  set "PKG=build.tar.gz"
)
if defined SITE_BASE_URL if not "%SITE_BASE_URL%"=="/" (
  if /i not "%MODE%"=="gh" set "PKG=build-custom-base.tar.gz"
)

echo ========================================
echo  香橙派文档站 - 快速构建
if /i "%MODE%"=="gh" (
  echo  模式: GitHub Pages 子路径
  echo  路径: !SITE_BASE_URL!
) else (
  echo  模式: 正式生产环境 - 根路径 
)
echo  产物包: %PKG%
echo  开始时间: %DATE% %TIME%
echo ========================================
echo.

rem 1. 检查 node,找不到时自动搜索常见安装位置(含 WorkBuddy 托管目录)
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
  echo.
  if not "%NO_PAUSE%"=="1" pause
  exit /b 1
)

rem 2. 首次运行或依赖树来自其他系统时自动补装依赖与 rspack 原生绑定
if not exist "node_modules\" (
  echo 首次运行,正在安装依赖...
  call npm config set registry https://registry.npmmirror.com >nul 2>nul
  call npm install
  if errorlevel 1 (
    echo [错误] 依赖安装失败,请检查网络后重试。
    echo.
    if not "%NO_PAUSE%"=="1" pause
    exit /b 1
  )
)

set "RSPACK_DIR=node_modules\@rspack\binding-win32-x64-msvc"
set "RSPACK_PKG=@rspack/binding-win32-x64-msvc"
if /i "%PROCESSOR_ARCHITECTURE%"=="ARM64" (
  set "RSPACK_DIR=node_modules\@rspack\binding-win32-arm64-msvc"
  set "RSPACK_PKG=@rspack/binding-win32-arm64-msvc"
)
if not exist "!RSPACK_DIR!\" (
  echo 检测到缺少 Windows 原生 rspack 绑定,正在补装 !RSPACK_PKG! ...
  call npm install !RSPACK_PKG! --no-save
  if errorlevel 1 (
    echo [错误] rspack 原生绑定安装失败。
    echo.
    if not "%NO_PAUSE%"=="1" pause
    exit /b 1
  )
)

rem 3. 构建前停掉占用目标端口的 dev server,避免同时读写 .docusaurus 导致冲突或 OOM
echo [1/3] 检查并停止占用端口 %PORT% 的开发服务器...
set "KILLED=0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr /i /r /c:":%PORT% .*LISTENING"') do (
  taskkill /F /PID %%a >nul 2>nul
  set "KILLED=1"
)
if "%KILLED%"=="1" (
  echo       已停止旧 dev server。
) else (
  echo       端口 %PORT% 当前空闲,无需停止。
)

rem 4. 先用 cmd 的 rmdir 永久清空旧产物与缓存,避免 Docusaurus 内部删除被环境移入回收站(产生大量碎文件)
if exist "build\" rmdir /s /q "build"
if exist ".docusaurus\" rmdir /s /q ".docusaurus"

rem 5. 执行生产构建(直接调用 node,避免 cmd 下 docusaurus bin 无 shim 报错)
set "CODEBUDDY_SAFE_DELETE_ENABLED=0"
echo.
echo [2/3] 正在执行 Docusaurus 生产构建...
node "node_modules\@docusaurus\core\bin\docusaurus.mjs" build
if errorlevel 1 (
  echo.
  echo [错误] 构建失败,请查看上方报错信息,通常是文档内链或 MDX 语法问题。
  echo.
  if not "%NO_PAUSE%"=="1" pause
  exit /b 1
)

if not exist "build\index.html" (
  echo [错误] 构建结束但未找到 build\index.html。
  echo.
  if not "%NO_PAUSE%"=="1" pause
  exit /b 1
)

rem 5. 打包 tar.gz(供上传到服务器解压部署)
if "%DO_PACK%"=="1" (
  echo.
  echo [3/3] 正在打包部署文件...
  if exist "%PKG%" del /f /q "%PKG%" >nul 2>nul
  where tar.exe >nul 2>nul
  if errorlevel 1 (
    echo [警告] 未找到系统 tar.exe,跳过打包。build 目录已是最新,可手动压缩上传。
  ) else (
    tar -czf "%PKG%" -C build .
    if errorlevel 1 (
      echo [错误] 打包 %PKG% 失败。
      echo.
      if not "%NO_PAUSE%"=="1" pause
      exit /b 1
    )
    for %%F in ("%PKG%") do (
      set "PKG_SIZE=%%~zF"
      set /a PKG_MB=!PKG_SIZE! / 1048576
      echo       已生成 %CD%\%PKG% ，大小约 !PKG_MB! MB
    )
  )
) else (
  echo.
  echo [3/3] 已指定 nopack,跳过 tar.gz 打包。
)

rem 6. 仅当显式传入 restart 时才恢复 dev server(独立最小化窗口,不自动打开浏览器)
if "%DO_RESTART%"=="1" (
  echo.
  echo 正在后台恢复 %PORT% 端口开发服务器...
  set "NO_OPEN=1"
  start "OrangePiDocs-Dev" /min cmd /c start.bat %PORT%
  echo       开发服务器已在独立窗口启动,可稍后访问 http://localhost:%PORT%
)

echo.
echo ========================================
echo  构建成功! 结束时间: %DATE% %TIME%
if "%DO_PACK%"=="1" echo  上传服务器用: %CD%\%PKG%
if "%DO_RESTART%"=="1" echo  本地预览地址: http://localhost:%PORT%
if not "%DO_RESTART%"=="1" echo  未自动启动 dev server,需要预览请另行运行 start.bat
echo  提醒: 若已上传到 Cloudflare 站点,记得清理 CF 缓存。
echo ========================================
echo.

endlocal
exit /b 0

:show_help
echo 用法:
echo   build.bat                  正式构建 + 打包 build.tar.gz(不自动启动 dev server)
echo   build.bat nopack           只构建不打包 tar.gz
echo   build.bat gh               GitHub Pages 子路径构建,生成 build-gh.tar.gz
echo   build.bat restart          构建后额外在独立窗口恢复 dev server
exit /b 0
