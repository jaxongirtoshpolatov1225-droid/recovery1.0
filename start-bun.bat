@echo off
echo 🚀 Starting Recovery 1.0 with Bun.js...
echo.

REM Check if Bun.js is installed
bun --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Bun.js is not installed!
    echo Please install Bun.js from: https://bun.sh/docs/installation
    echo.
    pause
    exit /b 1
)

echo ✅ Bun.js found!
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    bun install
    cd server
    bun install
    cd ../client
    bun install
    cd ..
    echo.
)

echo 🚀 Starting servers...
echo.

REM Start both servers
start "Recovery Server" cmd /k "cd server && bun --watch bun-server.ts"
timeout /t 2 /nobreak >nul
start "Recovery Client" cmd /k "cd client && bun run vite"

echo ✅ Servers started!
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5000
echo ⚡ Runtime: Bun.js
echo.
echo Press any key to exit...
pause >nul
