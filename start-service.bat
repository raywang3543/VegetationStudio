@echo off
setlocal EnableExtensions DisableDelayedExpansion
if /i "%~1"=="mcp" goto mcp
if "%~1"=="" goto web
if /i "%~1"=="web" goto web
echo Usage: %~nx0 [web ^| mcp [options]] 1>&2
exit /b 2

:mcp
pushd "%~dp0" || exit /b 1
rem Replace the mode argument with the module path, retaining all other arguments and stdio.
node -e "process.argv[1]=require('node:path').resolve('mcp/server.mjs'); import('./mcp/server.mjs')" -- %*
set "rc=%errorlevel%"
popd
exit /b %rc%

:web
pushd "%~dp0" || exit /b 1
if not exist "node_modules\.bin\vite.cmd" (
    call npm ci
    if errorlevel 1 goto failed
)
if not exist "dist\index.html" (
    call npm run build
    if errorlevel 1 goto failed
)
call npm run preview -- --port 7006 --strictPort
set "rc=%errorlevel%"
popd
exit /b %rc%

:failed
popd
exit /b 1
