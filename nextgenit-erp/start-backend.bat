@echo off
REM ERP WEBSITE - Start Backend Server
REM This script starts the Node.js backend server on localhost:3000

echo.
echo ================================================
echo   ERP WEBSITE Backend Server Launcher
echo ================================================
echo.
echo Starting backend on http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
npm start

pause
