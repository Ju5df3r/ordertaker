@echo off
rem Launch PHP backend, Socket.IO server, and web admin in separate cmd windows
cd /d "%~dp0.."

start "PHP Backend" cmd /k "%~dp0start-php-backend.bat"
start "Socket Server" cmd /k "%~dp0start-socket-server.bat"
start "Web Admin (Vite)" cmd /k "%~dp0start-web-admin.bat"

echo Launched all services. Close windows to stop them.
exit
