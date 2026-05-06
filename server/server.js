import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import http from 'http';
import os from 'os';
import connectDB from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import { Server } from 'socket.io';

dotenv.config();

const app = express();
const server = http.createServer(app);

// ── Get local network IP ─────────────────────────────
const getLocalIP = () => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
};

const LOCAL_IP = getLocalIP();

// ── Socket.IO setup ───────────────────────────────────
export const io = new Server(server, {
  cors: {
    origin: [
      process.env.CLIENT_URL || 'http://localhost:5173',
      `http://${LOCAL_IP}:5173`
    ],
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Store online users
export const userSocketMap = {};

io.on('connection', (socket) => {
  const userId = socket.handshake.query.userId;

  console.log('User Connected:', userId);

  if (userId) userSocketMap[userId] = socket.id;

  io.emit('getOnlineUsers', Object.keys(userSocketMap));

  socket.on('disconnect', () => {
    console.log('User Disconnected:', userId);
    delete userSocketMap[userId];
    io.emit('getOnlineUsers', Object.keys(userSocketMap));
  });
});

// ── Middleware ────────────────────────────────────────
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || 'http://localhost:5173',
      `http://${LOCAL_IP}:5173`
    ],
    credentials: true,
  })
);

app.use(express.json({ limit: '4mb' }));

// ── Routes ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send('Server is running.');
});

app.get('/api/status', (req, res) => {
  res.send('Server is live');
});

app.use('/api/auth', userRouter);
app.use('/api/messages', messageRouter);

// ── Start Server ──────────────────────────────────────
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, '0.0.0.0', () => {
      console.log('\n🚀 SERVER RUNNING');
      console.log('────────────────────────────');
      console.log(`Local:   http://localhost:${PORT}`);
      console.log('────────────────────────────\n');
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();