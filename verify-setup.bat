@echo off
REM LiveCode Setup Verification for Windows
REM Run this in Command Prompt to verify setup

echo.
echo 🔍 LiveCode Setup Verification
echo ==============================
echo.

REM Check Node.js
echo 📦 Checking Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js installed: %NODE_VERSION%
) else (
    echo ❌ Node.js not found. Download from https://nodejs.org/
    pause
    exit /b 1
)

REM Check npm
echo.
echo 📦 Checking npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo ✅ npm installed: %NPM_VERSION%
) else (
    echo ❌ npm not found
    pause
    exit /b 1
)

REM Check if in correct directory
echo.
echo 📁 Checking directory...
if exist "package.json" (
    echo ✅ Found package.json
) else (
    echo ❌ package.json not found. Make sure you're in the 'pro' directory
    pause
    exit /b 1
)

REM Check dependencies
echo.
echo 📚 Checking dependencies...
if exist "node_modules" (
    echo ✅ node_modules found
) else (
    echo ⚠️  node_modules not found. Run: npm install
)

REM Check required files
echo.
echo 📄 Checking files...
setlocal enabledelayedexpansion
set FILES=server.js index.html workspace.html script.js style.css
for %%F in (%FILES%) do (
    if exist "%%F" (
        echo ✅ %%F
    ) else (
        echo ❌ %%F missing
    )
)

echo.
echo ==============================
echo ✅ Verification complete!
echo.
echo 🚀 To start, run:
echo    npm install
echo    npm start
echo.
echo 📖 Then open: http://localhost:3000
echo.
pause
