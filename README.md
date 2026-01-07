# 💬 Real-Time Chat Application - Backend

Socket.IO powered Node.js backend for group and private messaging with real-time updates.

## 🚀 Live Demo

**Backend API:** [https://chat-app-production-fe7c.up.railway.app/]  
**Frontend App:** [https://chat-app-frontend-beige-ten.vercel.app/]

## ✨ Features

- ✅ Real-time group chat (broadcast to all connected users)
- ✅ Private 1-on-1 messaging
- ✅ User presence tracking (online/offline)
- ✅ Typing indicators
- ✅ Read receipts (✓ sent, ✓✓ read)
- ✅ User list with live updates
- ✅ System notifications (user joins/leaves)

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.IO** - WebSocket implementation
- **CORS** - Cross-origin resource sharing

##  WebSocket Events

### Client → Server
- `user_join` - User joins chat room
- `send_message` - Send group message
- `send_private_message` - Send private message
- `typing` - User typing indicator
- `disconnect` - User leaves

### Server → Client
- `receive_message` - Receive group message
- `receive_private_message` - Receive private message
- `user_list` - Updated list of online users
- `user_typing` - Another user is typing
- `message_read` - Message read receipt

## Run Locally

```bash
# Install dependencies
{
  "express": "^4.18.2",
  "socket.io": "^4.6.1",
  "cors": "^2.8.5"
}

npm install

# Start server
npm start

# Server runs on http://localhost:5000
Deployed on Railway with automatic deployments from GitHub.

Environment Variables:

PORT - Server port (Railway auto-assigns)

📁 Project Structure
text
backend/
├── index.js          # Main server file
├── package.json      # Dependencies
└── README.md         # Documentation
👨‍💻 Developer
[Your Name]
GitHub: @shidoariki

📄 License
MIT License - feel free to use for learning!
