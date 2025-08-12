const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const socketIO = require('socket.io');
const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose.connect("mongodb+srv://adithya3010:oWle1jDoomFNr0vt@cluster0.swket8r.mongodb.net/chat-app?retryWrites=true&w=majority&appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// Room routes removed. Only global chat is supported.

app.get('/', (req, res) => {
  res.send('Backend is running');
});

const http = require('http');
const server = http.createServer(app);
const Message = require('./models/Message');
const io = socketIO(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] }
});

const users = new Map();

io.on('connection', async (socket) => {
    // Send history
    const messages = await Message.find().sort({ timestamp: 1 }).limit(100);
    socket.emit('message history', messages);

    // Handle new user
    socket.on('new user', (username) => {
        users.set(socket.id, username);
        socket.broadcast.emit('user notification', `${username} joined the chat`);
        io.emit('online users', Array.from(users.values()));
    });

    // Handle messages
    socket.on('chat message', async ({ username, text }) => {
        let msg = new Message({ username, text });
        await msg.save();
        // Ensure timestamp is present
        msg = msg.toObject();
        if (!msg.timestamp) msg.timestamp = Date.now();
        io.emit('chat message', msg);
    });

    // Typing events
    socket.on('typing', (username) => {
        socket.broadcast.emit('show typing', username);
    });

    socket.on('stop typing', () => {
        socket.broadcast.emit('hide typing');
    });

    // Disconnect
    socket.on('disconnect', () => {
        const username = users.get(socket.id) || 'A user';
        users.delete(socket.id);
        socket.broadcast.emit('user notification', `${username} left the chat`);
        io.emit('online users', Array.from(users.values()));
    });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});