@echo off
rem Start the Socket.IO server. Installs dependencies if missing.
cd /d "%~dp0..\backend"
if not exist node_modules (
  echo Installing backend Node dependencies...
  npm install express socket.io cors
)
echo Starting Socket.IO server (node socket-server.js)...
node socket-server.js
pause
