// LiveCode Platform - Real-time Code Collaboration with WebSocket
// Client-side Socket.IO implementation

let socketConnection = null;
const SOCKET_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000'
  : window.location.origin;

const CollaborationState = {
  currentUser: null,
  userId: null,
  room: null,
  code: '',
  language: 'javascript',
  collaborators: {},
  cursorPositions: {},
  activityLog: [],
  userColor: null
};

const colors = ['#ff6b6b', '#4ecdc4', '#ffd700', '#a8e6cf', '#ff8e72', '#c7ceea', '#ffb3ba'];

function initSocketConnection() {
  if (typeof io === 'undefined') {
    console.warn('Socket.IO not loaded, using demo mode');
    return;
  }

  socketConnection = io(SOCKET_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5
  });

  socketConnection.on('connect', () => {
    console.log('✅ Connected to server');
    showNotification('Connected to collaboration server', '#238636');
  });

  socketConnection.on('user-joined', (data) => {
    console.log('👥 User joined:', data.user.username);
    displayUsers(data.users);
    logActivity(`${data.user.username} joined`, 'join');
    showNotification(`${data.user.username} joined!`, data.user.color);
  });

  socketConnection.on('code-update', (data) => {
    const editor = document.getElementById('editor');
    editor.value = data.code;
    CollaborationState.code = data.code;
    logActivity(`${data.user} updated code`, 'edit');
    showCodeChangeNotification(data.user);
    updateCodeStats();
  });

  socketConnection.on('load-code', (data) => {
    const editor = document.getElementById('editor');
    editor.value = data.code;
    CollaborationState.code = data.code;

    const languageSelect = document.getElementById('language');
    if (languageSelect) {
      languageSelect.value = data.language;
      CollaborationState.language = data.language;
    }
    updateCodeStats();
  });

  socketConnection.on('cursor-update', (data) => {
    CollaborationState.cursorPositions[data.userId] = {
      username: data.username,
      line: data.line,
      column: data.column
    };
    displayUsers();
  });

  socketConnection.on('new-message', (data) => {
    addMessage(data.username, data.message, data.color);
    logActivity(`${data.username} sent message`, 'chat');
  });

  socketConnection.on('chat-history', (history) => {
    history.forEach(msg => {
      addMessage(msg.username, msg.message, msg.color);
    });
  });

  socketConnection.on('user-left', (data) => {
    console.log('👋 User left:', data.username);
    displayUsers(data.remainingUsers);
    logActivity(`${data.username} left`, 'leave');
    showNotification(`${data.username} left`, '#da3633');
  });

  socketConnection.on('disconnect', () => {
    console.log('❌ Disconnected');
    showNotification('Disconnected - reconnecting...', '#da3633');
  });

  socketConnection.on('reconnect', () => {
    console.log('♻️ Reconnected');
    showNotification('Reconnected!', '#238636');
    if (CollaborationState.room && CollaborationState.userId) {
      socketConnection.emit('join-room', {
        roomId: CollaborationState.room,
        userId: CollaborationState.userId,
        username: CollaborationState.currentUser,
        color: CollaborationState.userColor
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const username = localStorage.getItem('username');
  const room = localStorage.getItem('room');

  if (document.getElementById('editor')) {
    let userId = localStorage.getItem('userId');
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('userId', userId);
    }

    CollaborationState.currentUser = username;
    CollaborationState.userId = userId;
    CollaborationState.room = room;
    CollaborationState.userColor = colors[Math.floor(Math.random() * colors.length)];

    initSocketConnection();
    initializeWorkspaceUI(username, room);
    initializeLiveCodeSharing();

    if (socketConnection) {
      socketConnection.emit('join-room', {
        roomId: room,
        userId: userId,
        username: username,
        color: CollaborationState.userColor
      });
    }
  }
});

function initializeWorkspaceUI(username, room) {
  displayRoomInfo(room);
  displayUsers([]);

  const editor = document.getElementById('editor');
  if (!editor) return;

  const storedCode = localStorage.getItem(`code_${room}`);
  if (storedCode) {
    editor.value = storedCode;
    CollaborationState.code = storedCode;
  }

  let editTimeout;
  editor.addEventListener('input', function() {
    CollaborationState.code = this.value;
    localStorage.setItem(`code_${room}`, this.value);

    clearTimeout(editTimeout);
    editTimeout = setTimeout(() => {
      if (socketConnection && socketConnection.connected) {
        socketConnection.emit('code-change', {
          code: this.value,
          language: CollaborationState.language
        });
      }
    }, 300);

    updateCodeStats();
  });

  editor.addEventListener('click', updateCursorPosition);
  editor.addEventListener('keyup', updateCursorPosition);

  editor.addEventListener('blur', () => {
    if (socketConnection && socketConnection.connected) {
      socketConnection.emit('stop-editing');
    }
  });

  updateCodeStats();
}

function updateCursorPosition() {
  const editor = document.getElementById('editor');
  if (!editor) return;

  const text = editor.value.substring(0, editor.selectionStart);
  const lines = text.split('\n');
  const line = lines.length - 1;
  const column = lines[line].length;

  if (socketConnection && socketConnection.connected) {
    socketConnection.emit('cursor-move', { line, column });
  }
}

function displayRoomInfo(room) {
  const roomCodeDisplay = document.getElementById('room-code-display');
  if (roomCodeDisplay) {
    roomCodeDisplay.value = room;
  }

  const currentUrl = window.location.origin + window.location.pathname.replace('workspace.html', 'index.html');
  const shareLink = `${currentUrl}?room=${room}`;

  const modalRoomCode = document.getElementById('modal-room-code');
  const modalShareLink = document.getElementById('modal-share-link');
  if (modalRoomCode) modalRoomCode.value = room;
  if (modalShareLink) modalShareLink.value = shareLink;
}

function displayUsers(users = []) {
  const usersDiv = document.getElementById('users');
  if (!usersDiv) return;

  usersDiv.innerHTML = '';

  const currentUserEl = document.createElement('div');
  currentUserEl.className = 'user-item';
  currentUserEl.style.background = 'rgba(35, 134, 54, 0.1)';
  currentUserEl.innerHTML = `
    <div class="user-avatar" style="background: ${CollaborationState.userColor};">
      ${CollaborationState.currentUser.charAt(0).toUpperCase()}
    </div>
    <div>
      <div class="user-name">${CollaborationState.currentUser} <span class="you-badge">YOU</span></div>
      <div class="user-status">🟢 Online</div>
      <div class="cursor-position" style="font-size: 0.8em; color: ${CollaborationState.userColor};">You</div>
    </div>
  `;
  usersDiv.appendChild(currentUserEl);

  users.forEach(user => {
    if (user.userId === CollaborationState.userId) return;

    const userEl = document.createElement('div');
    userEl.className = 'user-item';
    const status = user.isEditing ? '🟢 Editing' : '🔵 Online';
    userEl.innerHTML = `
      <div class="user-avatar" style="background: ${user.color};">
        ${user.username.charAt(0).toUpperCase()}
      </div>
      <div>
        <div class="user-name">${user.username}</div>
        <div class="user-status">${status}</div>
        <div class="cursor-position" style="font-size: 0.8em; color: ${user.color};">
          Line: ${user.cursor.line + 1} | Col: ${user.cursor.column}
        </div>
      </div>
    `;
    usersDiv.appendChild(userEl);
  });
}

function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  const message = messageInput.value.trim();

  if (!message) return;

  if (socketConnection && socketConnection.connected) {
    socketConnection.emit('send-message', { message });
  } else {
    addMessage(CollaborationState.currentUser, message, CollaborationState.userColor);
  }

  messageInput.value = '';
  messageInput.focus();
}

function addMessage(author, text, color) {
  const chatBox = document.getElementById('chatBox');
  if (!chatBox) return;

  const emptyMsg = chatBox.querySelector('.empty-chat');
  if (emptyMsg) {
    emptyMsg.remove();
  }

  const messageEl = document.createElement('div');
  messageEl.className = 'message';
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  messageEl.innerHTML = `
    <div class="message-header">
      <span class="message-author" style="color: ${color};">${escapeHtml(author)}</span>
      <span class="message-time">${time}</span>
    </div>
    <div class="message-text">${escapeHtml(text)}</div>
  `;

  chatBox.appendChild(messageEl);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function onLanguageChange() {
  const languageSelect = document.getElementById('language');
  if (!languageSelect) return;

  const language = languageSelect.value;
  CollaborationState.language = language;

  if (socketConnection && socketConnection.connected) {
    socketConnection.emit('language-change', { language });
  }

  logActivity(`Language: ${language}`, 'info');
}

function updateCodeStats() {
  const editor = document.getElementById('editor');
  if (!editor) return;

  const code = editor.value;
  const lines = code.split('\n').length;
  const chars = code.length;

  const lineCountEl = document.getElementById('line-count');
  const charCountEl = document.getElementById('char-count');

  if (lineCountEl) lineCountEl.textContent = `Lines: ${lines}`;
  if (charCountEl) charCountEl.textContent = `Chars: ${chars}`;
}

function copyCode() {
  const editor = document.getElementById('editor');
  if (!editor) return;

  editor.select();
  document.execCommand('copy');
  showNotification('✓ Code copied!', '#238636');
}

function clearCode() {
  if (confirm('Clear code for all users?')) {
    const editor = document.getElementById('editor');
    editor.value = '';

    if (socketConnection && socketConnection.connected) {
      socketConnection.emit('code-change', { code: '', language: CollaborationState.language });
    }

    localStorage.setItem(`code_${CollaborationState.room}`, '');
    logActivity('Code cleared', 'info');
  }
}

function logActivity(message, type = 'info') {
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  CollaborationState.activityLog.push({ message, type, timestamp });

  if (CollaborationState.activityLog.length > 10) {
    CollaborationState.activityLog.shift();
  }

  updateActivityFeed();
}

function updateActivityFeed() {
  const activityFeed = document.getElementById('activity-feed');
  if (!activityFeed) return;

  activityFeed.innerHTML = '';

  if (CollaborationState.activityLog.length === 0) {
    activityFeed.innerHTML = '<p style="color: #6e7681; text-align: center; margin: 10px 0;">No activity yet...</p>';
    return;
  }

  CollaborationState.activityLog.forEach(activity => {
    const activityEl = document.createElement('div');
    activityEl.style.cssText = `padding: 6px; margin-bottom: 6px; background: #0d1117; border-left: 2px solid #58a6ff; border-radius: 4px; color: #8b949e; font-size: 0.8em;`;

    let icon = '📝';
    if (activity.type === 'chat') icon = '💬';
    if (activity.type === 'join') icon = '👋';
    if (activity.type === 'leave') icon = '🚪';

    activityEl.textContent = `${icon} ${activity.message} @ ${activity.timestamp}`;
    activityFeed.appendChild(activityEl);
  });
}

function showCodeChangeNotification(username) {
  const notification = document.createElement('div');
  notification.style.cssText = `position: fixed; top: 20px; right: 20px; background: #58a6ff; color: white; padding: 12px 16px; border-radius: 8px; z-index: 1000; animation: slideInRight 0.3s ease; font-weight: 600;`;
  notification.textContent = `✏️ ${username} updated code`;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function showNotification(message, color = '#238636') {
  const notification = document.createElement('div');
  notification.style.cssText = `position: fixed; top: 20px; right: 20px; background: ${color}; color: white; padding: 12px 16px; border-radius: 8px; z-index: 3000; animation: slideInRight 0.3s ease; font-weight: 600;`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function escapeHtml(text) {
  const map = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'};
  return text.replace(/[&<>"']/g, m => map[m]);
}

function initializeLiveCodeSharing() {
  updateCodeStats();
}

function copyRoomCode() {
  const roomCode = document.getElementById('room-code-display').value;
  navigator.clipboard.writeText(roomCode).then(() => {
    showNotification('✓ Room code copied!', '#238636');
  }).catch(() => {
    document.getElementById('room-code-display').select();
    document.execCommand('copy');
    showNotification('✓ Room code copied!', '#238636');
  });
}

function copyShareLink() {
  const currentUrl = window.location.origin + window.location.pathname.replace('workspace.html', 'index.html');
  const shareLink = `${currentUrl}?room=${CollaborationState.room}`;

  navigator.clipboard.writeText(shareLink).then(() => {
    showNotification('🔗 Share link copied!', '#238636');
  }).catch(() => {
    const temp = document.createElement('textarea');
    temp.value = shareLink;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showNotification('🔗 Share link copied!', '#238636');
  });
}

function openShareModal() {
  const modal = document.getElementById('share-modal');
  if (modal) modal.style.display = 'flex';
}

function closeShareModal() {
  const modal = document.getElementById('share-modal');
  if (modal) modal.style.display = 'none';
}

window.addEventListener('click', function(e) {
  const modal = document.getElementById('share-modal');
  if (e.target === modal) modal.style.display = 'none';
});

function logout() {
  if (confirm('Leave the room?')) {
    if (socketConnection && socketConnection.connected) {
      socketConnection.disconnect();
    }
    localStorage.removeItem('username');
    localStorage.removeItem('room');
    window.location.href = 'index.html';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const languageSelect = document.getElementById('language');
  if (languageSelect) {
    languageSelect.addEventListener('change', onLanguageChange);
  }

  const messageInput = document.getElementById('messageInput');
  if (messageInput) {
    messageInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }
});

console.log('🎉 LiveCode WebSocket Client loaded!');
