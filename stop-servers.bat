@echo off
REM Stop both backend and frontend servers for Spring PetClinic

echo ========================================
echo Stopping Spring PetClinic Servers
echo ========================================
echo.

echo Stopping backend (Java processes)...
taskkill /F /IM java.exe >nul 2>&1
if %errorlevel% equ 0 (
    echo Backend stopped successfully
) else (
    echo No backend processes found
)

echo.
echo Stopping frontend (Node.js processes)...
taskkill /F /IM node.exe >nul 2>&1
if %errorlevel% equ 0 (
    echo Frontend stopped successfully
) else (
    echo No frontend processes found
)

echo.
echo ========================================
echo All servers stopped
echo ========================================
