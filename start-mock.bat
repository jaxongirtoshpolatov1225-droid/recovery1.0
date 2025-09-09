@echo off
echo 🚀 Starting Recovery 1.0 with Mock Server...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found!
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "client\node_modules" (
    echo 📦 Installing client dependencies...
    cd client
    npm install
    cd ..
    echo.
)

if not exist "server\node_modules" (
    echo 📦 Installing server dependencies...
    cd server
    npm install
    cd ..
    echo.
)

echo 🚀 Starting servers...
echo.

REM Start mock server
start "Recovery Mock Server" cmd /k "cd server && npm start"
timeout /t 3 /nobreak >nul

REM Start client
start "Recovery Client" cmd /k "cd client && npm run dev"

echo ✅ Servers started!
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5000
echo ✅ Mock data available for testing
echo.
echo Demo Account:
echo Email: demo@recovery1.com
echo Password: demo123
echo.
echo Press any key to exit...
pause >nul
