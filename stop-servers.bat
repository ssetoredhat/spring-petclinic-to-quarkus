@echo off
REM Stop both backend and frontend servers for PetClinic (Quarkus + Next.js)

echo ========================================
echo Stopping PetClinic Servers
echo ========================================
echo.

echo Stopping Quarkus backend (Java processes)...
taskkill /F /IM java.exe >nul 2>&1
if %errorlevel% equ 0 (
    echo Quarkus backend stopped successfully
) else (
    echo No Quarkus backend processes found
)

echo.
echo Stopping Next.js frontend (Node.js processes)...
taskkill /F /IM node.exe >nul 2>&1
if %errorlevel% equ 0 (
    echo Next.js frontend stopped successfully
) else (
    echo No Next.js frontend processes found
)

echo.
echo ========================================
echo All servers stopped
echo ========================================
