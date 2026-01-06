const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

// Socket.IO setup with CORS
const io = socketIO(server, {
  cors: {
    origin: "*", // In production, specify your Vercel URL
    methods: ["GET", "POST"]
  }
});

// Store connected users
let users = [];

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // User joins
  socket.on('user_join', (username) => {
    users.push({ id: socket.id, username });
    io.emit('user_list', users);
    io.emit('receive_message', {
      username: 'System',
      message: `${username} joined the chat`,
      time: new Date().toLocaleTimeString()
    });
  });

  // Send message
  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });

  // User typing
  socket.on('typing', (username) => {
    socket.broadcast.emit('user_typing', username);
  });

  // User disconnects
  socket.on('disconnect', () => {
    const user = users.find(u => u.id === socket.id);
    if (user) {
      users = users.filter(u => u.id !== socket.id);
      io.emit('user_list', users);
      io.emit('receive_message', {
        username: 'System',
        message: `${user.username} left the chat`,
        time: new Date().toLocaleTimeString()
      });
    }
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
