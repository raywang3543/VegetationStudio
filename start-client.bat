@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
if not exist "node_modules\.bin\electron.cmd" (
    call npm ci
    if errorlevel 1 goto failed
)
if not exist "dist\index.html" (
    call npm run build
    if errorlevel 1 goto failed
)
node "node_modules\electron\cli.js" electron\main.mjs %*
set "rc=%errorlevel%"
popd
exit /b %rc%

:failed
popd
exit /b 1
