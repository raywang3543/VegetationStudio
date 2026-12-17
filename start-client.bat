@echo off
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
if not exist "node_modules\electron\shared-runtime.cjs" goto install
if not exist "node_modules\.bin\electron.cmd" goto install
if exist "node_modules\.bin\vite.cmd" goto launch
:install
call pnpm install --frozen-lockfile --prod=false
if errorlevel 1 goto failed
:launch
if not exist "dist\index.html" (
    call pnpm run build
    if errorlevel 1 goto failed
)
node "node_modules\electron\cli.js" electron\main.mjs %*
set "rc=%errorlevel%"
popd
exit /b %rc%

:failed
popd
exit /b 1
