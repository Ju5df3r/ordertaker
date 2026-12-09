@echo off
rem Start web-admin (Vite) using cmd to avoid PowerShell execution policy issues
cd /d "%~dp0..\web-admin"
echo Starting web admin (Vite)...
call npm run dev
pause
