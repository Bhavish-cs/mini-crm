@echo off
echo ================================
echo     Mini CRM - Starting...
echo ================================
echo.

echo [1/2] Starting Backend Server...
start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend App...
start cmd /k "cd frontend && npm start"

echo.
echo ================================
echo   Both servers are starting!
echo ================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause > nul
