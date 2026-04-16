@echo off
REM ERP WEBSITE - Start Frontend Development Server
REM This script starts the Vite dev server on localhost:5173

echo.
echo ================================================
echo   ERP WEBSITE Frontend Server Launcher
echo ================================================
echo.
echo IMPORTANT: Ensure backend is running on http://localhost:3000 first!
echo.
echo Starting frontend dev server on http://localhost:5173
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0client"
npm run dev

pause
