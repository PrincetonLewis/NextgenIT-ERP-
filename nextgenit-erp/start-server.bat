@echo off
setlocal
if not exist logs mkdir logs

:: Kill any running node server.js processes (Windows)
for /f "tokens=2 delims=," %%a in ('tasklist /fi "imagename eq node.exe" /fo csv /nh') do (
  rem nothing
)

REM Use bundled node if present
set NODE_BIN=%~dp0node\node-v24.12.0-win-x64\node.exe
if exist "%NODE_BIN%" (
  echo Starting server with bundled node
  start "NextgenIT ERP" "%NODE_BIN%" server.js > logs\server.out.log 2> logs\server.err.log
) else (
  echo Starting server with system node
  start "NextgenIT ERP" node server.js > logs\server.out.log 2> logs\server.err.log
)
echo Server started, logs: logs\server.out.log
pause

