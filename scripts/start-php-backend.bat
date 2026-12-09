@echo off
rem Start PHP built-in server for the backend (requires php in PATH)
cd /d "%~dp0..\backend"
echo Starting PHP built-in server on http://localhost:8000
php -S localhost:8000
pause
