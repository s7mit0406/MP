# 🚀 LiveCode - Real-time Pair Programming Platform

A modern, real-time code collaboration platform with WebSocket support. Multiple developers can code together in real-time, see cursor positions, chat, and more!

## ✨ Features

### **Real-Time Collaboration**
- ✅ Live code synchronization across all collaborators
- ✅ Real-time cursor tracking (see where others are coding)
- ✅ Instant code updates with debouncing for performance
- ✅ Multiple programming language support (JavaScript, Python, Java, C++, C#, CSS, HTML, SQL, Ruby)

### **Team Communication**
- ✅ Real-time chat with message history
- ✅ Activity feed tracking all events
- ✅ User presence indicators (Online, Editing, Offline)
- ✅ Join/Leave notifications

### **Room Management**
- ✅ Generate unique room codes
- ✅ Share room links with teammates
- ✅ Join existing rooms by code or link
- ✅ Recent rooms history

### **Backend Features**
- ✅ WebSocket real-time synchronization (Socket.IO)
- ✅ Automatic room cleanup
- ✅ Connection handling & reconnection
- ✅ Chat history per room
- ✅ Scalable architecture

## 📋 System Requirements

- **Node.js**: 14.0 or higher
- **npm**: 6.0 or higher
- **Modern browser** with WebSocket support

## 🚀 Installation & Setup

### Step 1: Install Dependencies

```bash
cd pro
npm install
```

This installs:
- `express` - Web server
- `socket.io` - WebSocket library
- `cors` - Cross-origin requests
- `uuid` - Unique ID generation

### Step 2: Start the Server

```bash
npm start
```

You should see:
```
┌─────────────────────────────────────┐
│   🚀 LiveCode Server Running       │
│   Port: 3000                        │
│   WebSocket: ws://localhost:3000    │
│   HTTP: http://localhost:3000       │
└─────────────────────────────────────┘
```

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🔧 Development Setup

### Run with Auto-Reload

```bash
npm run dev
```

Uses `nodemon` to automatically restart on file changes.

### Run Client & Server Together

```bash
npm run both
```

Runs both the Express server and development HTTP server.

## 📖 How to Use

### Create a Room

1. Enter your name
2. Click **"🎲 Generate"** to create a room code
3. Click **"Create & Join Room"**
4. Share the room code or link with teammates

### Join a Room

1. Go to login page
2. Enter your name
3. Click **"🔗 Join Existing Room"** tab
4. Enter the room code
5. Click **"Join Room"**

### Collaborate

1. **Type Code**: Start typing in the editor - changes sync in real-time
2. **See Cursors**: Watch teammates' cursor positions in the users panel
3. **Chat**: Send messages in the chat panel
4. **Share**: Click **"📤 Invite Teammate"** to get shareable link

## 🌐 Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy to Railway

```bash
npm install -g railway

railway link
railway up
```

### Deploy to Render

1. Connect GitHub repository to Render
2. Create Web Service
3. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Deploy

### Self-Host (VPS)

```bash
# SSH into your server
ssh user@your-server.com

# Clone repository
git clone your-repo-url
cd pro

# Install & start
npm install
npm start

# Use PM2 for persistence
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

## 📊 API Endpoints

### Health Check
```
GET /health
```
Returns server status and connected clients.

### List Rooms
```
GET /api/rooms
```
Returns all active rooms with stats.

### Room Info
```
GET /api/rooms/:roomId
```
Returns detailed info about a specific room.

## 🔌 WebSocket Events

### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `join-room` | `{roomId, userId, username, color}` | Join a collaboration room |
| `code-change` | `{code, language}` | Broadcast code changes |
| `cursor-move` | `{line, column}` | Update cursor position |
| `stop-editing` | - | Mark as done editing |
| `send-message` | `{message}` | Send chat message |
| `language-change` | `{language}` | Change code language |

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `user-joined` | `{user, users, totalUsers}` | New user joined |
| `code-update` | `{code, language, user}` | Code was updated |
| `cursor-update` | `{userId, username, line, column}` | Cursor moved |
| `new-message` | `{username, message, color, timestamp}` | New chat message |
| `user-left` | `{userId, username, remainingUsers}` | User disconnected |
| `load-code` | `{code, language}` | Load room code on join |
| `chat-history` | `[messages]` | Load message history |

## 🛠️ Configuration

### Server Port

Change in `server.js` or set environment variable:

```bash
PORT=8000 npm start
```

### CORS Settings

Edit `server.js` for different origins:

```javascript
const io = socketIo(server, {
  cors: {
    origin: "https://yourdomain.com",
    methods: ["GET", "POST"]
  }
});
```

### History Size

Maximum chat messages per room (default: 100):

```javascript
if (room.history.length > 100) room.history.shift();
```

## 📁 Project Structure

```
pro/
├── server.js              # Express + Socket.IO server
├── index.html            # Login page
├── workspace.html        # Collaboration workspace
├── script.js             # Client logic (WebSocket)
├── style.css             # Styling
├── package.json          # Dependencies
└── README.md            # This file
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### Connection Refused

Make sure server is running:
```bash
npm start
```

Check if `http://localhost:3000/health` returns status.

### CORS Errors

Update CORS settings in `server.js` to match your domain.

### Users Not Seeing Updates

- Check browser console for errors
- Verify both users in same room
- Restart server and reconnect

## 🚀 Performance Tips

1. **Code Updates**: Debounced to 300ms to reduce network traffic
2. **Room Cleanup**: Empty rooms are automatically deleted
3. **Chat History**: Limited to 100 messages per room
4. **Cursor Updates**: Only sent when position changes

## 📝 Notes

- All code is auto-saved to browser localStorage
- Chat history is reset when room is empty
- Rooms persist as long as they have users
- Maximum 6 colors for user avatars (cycling)

## 🤝 Contributing

Feel free to submit issues and pull requests!

## 📄 License

MIT License - Feel free to use and modify

## 🎯 Future Enhancements

- [ ] Persistent database storage
- [ ] User authentication
- [ ] Code execution/sandbox
- [ ] Video chat integration
- [ ] Screen sharing
- [ ] Advanced syntax highlighting
- [ ] Collaborative debugging
- [ ] Code snippets library
- [ ] Team management
- [ ] Activity logs

---

**Made with ❤️ for developers who code together** 

Questions? Open an issue or check the documentation below.

## 📚 Additional Resources

- [Socket.IO Documentation](https://socket.io/docs/)
- [Express.js Guide](https://expressjs.com/)
- [WebSocket Best Practices](https://www.ably.io/topic/websockets)
