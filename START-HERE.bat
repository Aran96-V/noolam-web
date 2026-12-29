@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get the LTS version from https://nodejs.org then run this again. & pause & exit /b)
if not exist node_modules (echo Installing packages, one time only... & call npm install)
echo Starting the site. Keep this window OPEN while you view it.
call npm run dev
pause
