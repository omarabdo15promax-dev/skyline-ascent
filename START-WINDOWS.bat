@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22.13 or later is required. Install it from the official Node.js website.
  pause
  exit /b 1
)
echo Starting Skyline Ascent at http://localhost:8080
start "" http://localhost:8080
node server.js
pause
