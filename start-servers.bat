@echo off
REM Start both backend and frontend servers for PetClinic (Quarkus + Next.js)

echo ========================================
echo Starting PetClinic Servers (Quarkus)
echo ========================================
echo.
echo Backend: http://localhost:8080 (Quarkus)
echo Frontend: http://localhost:3000 (Next.js)
echo.
echo Press Ctrl+C to stop all servers
echo ========================================
echo.

REM Start backend in a new window
start "PetClinic Backend (Quarkus)" cmd /k "cd /d %~dp0backend && mvn quarkus:dev"

REM Wait a bit for backend to start
timeout /t 5 /nobreak >nul

REM Start frontend in a new window
start "PetClinic Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Both servers are starting in separate windows...
echo Backend: http://localhost:8080 (Quarkus dev mode)
echo Frontend: http://localhost:3000 (Next.js)
echo.
echo Close the server windows to stop them.
