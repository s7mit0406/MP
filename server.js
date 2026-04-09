const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// ============ ROOM MANAGEMENT ============
const rooms = new Map(); // Map of room -> { users: Map, code: string, language: string }
const userSockets = new Map(); // Map of userId -> socket data

class Room {
  constructor(id) {
    this.id = id;
    this.users = new Map(); // userId -> { username, color, cursor }
    this.code = '';
    this.language = 'javascript';
    this.createdAt = new Date();
    this.history = []; // Chat history
  }

  addUser(userId, username, socketId, color) {
    this.users.set(userId, {
      username,
      socketId,
      color,
      cursor: { line: 0, column: 0 },
      isEditing: false,
      joinedAt: new Date()
    });
  }

  removeUser(userId) {
    this.users.delete(userId);
  }

  getUsers() {
    return Array.from(this.users.values()).map((user, idx) => ({
      id: Array.from(this.users.keys())[idx],
      ...user
    }));
  }

  isEmpty() {
    return this.users.size === 0;
  }
}

// ============ SOCKET.IO EVENTS ============

io.on('connection', (socket) => {
  console.log(`🔌 New connection: ${socket.id}`);

  // User joins a room
  socket.on('join-room', (data) => {
    const { roomId, userId, username, color } = data;

    // Create room if doesn't exist
    if (!rooms.has(roomId)) {
      rooms.set(roomId, new Room(roomId));
    }

    const room = rooms.get(roomId);
    room.addUser(userId, username, socket.id, color);
    userSockets.set(socket.id, { userId, roomId, username });

    // Join socket to room namespace
    socket.join(roomId);

    console.log(`✅ ${username} joined room ${roomId}. Total users: ${room.users.size}`);

    // Notify others
    io.to(roomId).emit('user-joined', {
      user: { username, color, userId },
      users: room.getUsers(),
      totalUsers: room.users.size
    });

    // Send current code to newly joined user
    socket.emit('load-code', {
      code: room.code,
      language: room.language
    });

    // Send chat history to newly joined user
    socket.emit('chat-history', room.history);
  });

  // User sends code
  socket.on('code-change', (data) => {
    const { code, language } = data;
    const userData = userSockets.get(socket.id);
    
    if (!userData) return;

    const room = rooms.get(userData.roomId);
    if (!room) return;

    room.code = code;
    if (language) room.language = language;

    // Broadcast to all users in room EXCEPT sender
    socket.to(userData.roomId).emit('code-update', {
      code,
      language,
      user: userData.username
    });
  });

  // User updates cursor position
  socket.on('cursor-move', (data) => {
    const { line, column } = data;
    const userData = userSockets.get(socket.id);
    
    if (!userData) return;

    const room = rooms.get(userData.roomId);
    if (!room) return;

    const user = room.users.get(userData.userId);
    if (user) {
      user.cursor = { line, column };
      user.isEditing = true;
    }

    // Broadcast cursor position
    socket.to(userData.roomId).emit('cursor-update', {
      userId: userData.userId,
      username: userData.username,
      line,
      column
    });
  });

  // User marks as done editing
  socket.on('stop-editing', () => {
    const userData = userSockets.get(socket.id);
    
    if (!userData) return;

    const room = rooms.get(userData.roomId);
    if (!room) return;

    const user = room.users.get(userData.userId);
    if (user) {
      user.isEditing = false;
    }

    socket.to(userData.roomId).emit('user-stopped-editing', {
      userId: userData.userId,
      username: userData.username
    });
  });

  // User sends chat message
  socket.on('send-message', (data) => {
    const { message } = data;
    const userData = userSockets.get(socket.id);
    
    if (!userData) return;

    const room = rooms.get(userData.roomId);
    if (!room) return;

    const user = room.users.get(userData.userId);
    if (!user) return;

    const chatMessage = {
      id: uuidv4(),
      userId: userData.userId,
      username: userData.username,
      message,
      color: user.color,
      timestamp: new Date()
    };

    // Store in history
    room.history.push(chatMessage);
    if (room.history.length > 100) room.history.shift(); // Keep last 100 messages

    // Broadcast to all
    io.to(userData.roomId).emit('new-message', chatMessage);
  });

  // Language change
  socket.on('language-change', (data) => {
    const { language } = data;
    const userData = userSockets.get(socket.id);
    
    if (!userData) return;

    const room = rooms.get(userData.roomId);
    if (!room) return;

    room.language = language;

    socket.to(userData.roomId).emit('language-changed', {
      language,
      user: userData.username
    });
  });

  // Get room info
  socket.on('get-room-info', (data) => {
    const { roomId } = data;
    const room = rooms.get(roomId);

    if (room) {
      socket.emit('room-info', {
        code: room.code,
        language: room.language,
        users: room.getUsers(),
        history: room.history
      });
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    const userData = userSockets.get(socket.id);
    
    if (!userData) {
      console.log(`❌ User disconnected: ${socket.id}`);
      userSockets.delete(socket.id);
      return;
    }

    const room = rooms.get(userData.roomId);
    if (room) {
      room.removeUser(userData.userId);

      // Notify others
      io.to(userData.roomId).emit('user-left', {
        userId: userData.userId,
        username: userData.username,
        remainingUsers: room.getUsers()
      });

      // Clean up empty rooms
      if (room.isEmpty()) {
        rooms.delete(userData.roomId);
        console.log(`🗑️ Room ${userData.roomId} deleted (empty)`);
      }
    }

    userSockets.delete(socket.id);
    console.log(`❌ ${userData.username} disconnected from ${userData.roomId}`);
  });

  // Error handling
  socket.on('error', (error) => {
    console.error(`⚠️ Socket error: ${error}`);
  });
});

// ============ REST ROUTES ============

// Get room stats
app.get('/api/rooms', (req, res) => {
  const stats = Array.from(rooms.entries()).map(([id, room]) => ({
    id,
    users: room.users.size,
    language: room.language,
    createdAt: room.createdAt
  }));

  res.json({
    totalRooms: rooms.size,
    rooms: stats
  });
});

// Get specific room info
app.get('/api/rooms/:roomId', (req, res) => {
  const room = rooms.get(req.params.roomId);

  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }

  res.json({
    id: room.id,
    users: room.getUsers(),
    codeLength: room.code.length,
    language: room.language,
    createdAt: room.createdAt
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date(),
    connectedSockets: io.engine.clientsCount,
    activeRooms: rooms.size
  });
});

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ============ SERVER START ============

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ┌─────────────────────────────────────┐
  │   🚀 LiveCode Server Running       │
  │   Port: ${PORT}                         │
  │   WebSocket: ws://localhost:${PORT}     │
  │   HTTP: http://localhost:${PORT}       │
  └─────────────────────────────────────┘
  
  📊 Monitor at http://localhost:${PORT}/health
  🔗 API at http://localhost:${PORT}/api/rooms
  
  Ready for real-time collaboration! 🎉
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n✋ Shutting down gracefully...');
  io.close();
  server.close(() => {
    console.log('🛑 Server closed');
    process.exit(0);
  });
});

module.exports = server;
