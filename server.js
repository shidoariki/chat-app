const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let users = [];
let privateChats = {}; // Store private messages

io.on('connection', (socket) => {
  console.log('✅ New user connected:', socket.id);

  // USER JOINS (choose group or private)
  socket.on('user_join', (userData) => {
    const user = {
      id: socket.id,
      username: userData.username,
      status: 'online'
    };
    users.push(user);
    
    socket.join('group'); // Auto join group room
    console.log(`👤 ${userData.username} joined. Total: ${users.length}`);
    
    io.emit('user_list', users);
    io.emit('receive_message', {
      username: 'System',
      message: `${userData.username} joined the chat`,
      type: 'system'
    });
  });

  // GROUP CHAT MESSAGE
  socket.on('send_message', (data) => {
    console.log(`💬 [GROUP] ${data.username}: ${data.message}`);
    io.to('group').emit('receive_message', {
      senderId: socket.id,
      username: data.username,
      message: data.message,
      type: 'group',
      time: new Date().toLocaleTimeString(),
      read: false
    });
  });

  // PRIVATE MESSAGE
  socket.on('send_private_message', (data) => {
    const { recipientId, message, username, senderId } = data;
    const messageData = {
      senderId,
      senderName: username,
      message,
      type: 'private',
      time: new Date().toLocaleTimeString(),
      read: false,
      messageId: Date.now() + Math.random()
    };
    
    console.log(`🔒 [PRIVATE] ${username} → ${recipientId}: ${message}`);
    
    // Send to both sender and recipient
    io.to(senderId).emit('receive_private_message', messageData);
    io.to(recipientId).emit('receive_private_message', messageData);
  });

  // MARK MESSAGE AS READ
  socket.on('mark_as_read', (messageId) => {
    io.emit('message_read', { messageId });
  });

  // TYPING INDICATOR
  socket.on('typing', (username) => {
    socket.broadcast.emit('user_typing', username);
  });

  // DISCONNECT
  socket.on('disconnect', () => {
    const user = users.find(u => u.id === socket.id);
    if (user) {
      users = users.filter(u => u.id !== socket.id);
      console.log(`👋 ${user.username} left. Total: ${users.length}`);
      
      io.emit('user_list', users);
      io.emit('receive_message', {
        username: 'System',
        message: `${user.username} left the chat`,
        type: 'system'
      });
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
