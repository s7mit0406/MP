@echo off
cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║     🚀 LiveCode - Real-Time Pair Programming Platform     ║
echo ║              WebSocket Backend Enabled                    ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo ================================================================
echo STEP 1️⃣  - Install Dependencies (One time only^)
echo ================================================================
echo.
echo Run this command in Command Prompt:
echo.
echo   npm install
echo.
echo This installs: express, socket.io, cors, uuid
echo.
pause

cls
echo ================================================================
echo STEP 2️⃣  - Start the Server
echo ================================================================
echo.
echo Run this command in Command Prompt:
echo.
echo   npm start
echo.
echo Expected output:
echo   🚀 LiveCode Server Running
echo      Port: 3000
echo      WebSocket: ws://localhost:3000
echo      HTTP: http://localhost:3000
echo.
pause

cls
echo ================================================================
echo STEP 3️⃣  - Open in Browser
echo ================================================================
echo.
echo Open your browser:
echo.
echo   👉 http://localhost:3000
echo.

cls
echo ================================================================
echo ✨ Features Now Available:
echo ================================================================
echo.
echo ✅ Real-time code synchronization
echo ✅ Live cursor tracking
echo ✅ Instant chat messaging
echo ✅ User presence indicators
echo ✅ Activity feed
echo ✅ Automatic reconnection
echo ✅ Room-based collaboration
echo ✅ Auto-save to browser
echo.

cls
echo ================================================================
echo 🔗 How to Use:
echo ================================================================
echo.
echo 1. Enter your name
echo 2. Click '🎲 Generate' to create room code
echo 3. Click 'Create ^& Join Room'
echo 4. Click '📤 Invite Teammate' to get sharable link
echo 5. Send link to teammate
echo 6. Teammate enters name ^& joins
echo 7. Start coding together in real-time! 🎉
echo.

cls
echo ================================================================
echo 📊 Monitor Server:
echo ================================================================
echo.
echo Health status:
echo   👉 http://localhost:3000/health
echo.
echo Active rooms:
echo   👉 http://localhost:3000/api/rooms
echo.

cls
echo ================================================================
echo 🛠️  Development Options:
echo ================================================================
echo.
echo Auto-reload on changes:
echo   npm run dev
echo.
echo Run client ^& server together:
echo   npm run both
echo.
echo Different port:
echo   SET PORT=3001 ^& npm start
echo.

cls
echo ================================================================
echo 📚 Documentation:
echo ================================================================
echo.
echo • QUICKSTART.md      -> 5 minute setup
echo • WEBSOCKET_SETUP.md -> WebSocket details
echo • DEPLOYMENT.md      -> Deploy to cloud
echo • server.js          -> Backend code
echo • script.js          -> Frontend code
echo.

cls
echo ================================================================
echo 🚀 Ready to Deploy?
echo ================================================================
echo.
echo See DEPLOYMENT.md for:
echo • Heroku deployment
echo • Railway deployment
echo • Render deployment
echo • Self-hosted VPS
echo • Docker setup
echo.

cls
echo ================================================================
echo ❓ Troubleshooting:
echo ================================================================
echo.
echo Port in use?
echo   SET PORT=3001 ^& npm start
echo.
echo Dependencies missing?
echo   npm install
echo.
echo WebSocket won't connect?
echo   Check: http://localhost:3000/health
echo.

cls
echo ================================================================
echo.
echo 🎉 Let's build amazing things together!
echo.
echo Questions? Check the documentation files.
echo.
echo Made with ❤️  for developers
echo.
echo ================================================================
echo.
echo Press any key to continue...
pause >nul
