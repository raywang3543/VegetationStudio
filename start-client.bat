@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
node tooling\setup.mjs prepare
if errorlevel 1 goto failed
node "node_modules\electron\cli.js" electron/main.mjs %*
set "rc=%errorlevel%"
popd
exit /b %rc%

:failed
popd
exit /b 1
