@echo off
setlocal
cd /d "%~dp0"
if not exist "dist\index.html" goto offline
if not exist "serve.cjs" goto offline
set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%NODE_EXE%" goto launch
where.exe node.exe >nul 2>&1
if errorlevel 1 goto offline
set "NODE_EXE=node.exe"
:launch
"%NODE_EXE%" serve.cjs --open
if not errorlevel 1 exit /b 0
:offline
if exist "Khajoor Mintz.html" (
  start "" "Khajoor Mintz.html"
  exit /b 0
)
echo The presentation files are missing. See README.md for the build steps.
pause
exit /b 1
