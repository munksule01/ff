import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';

// Load environment variables
dotenv.config();

// ━━━━━━━━━━━━━━━━━━━━━━━ ENVIRONMENT VALIDATION ━━━━━━━━━━━━━━━━━━━━━━━
const requiredEnvVars = ['JWT_SECRET', 'MONGODB_URI'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error(`❌ Missing required environment variables: ${missingEnvVars.join(', ')}`);
  process.exit(1);
}

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();
const httpServer = createServer(app);

// ━━━━━━━━━━━━━━━━━━━━━━━ SECURITY MIDDLEWARE ━━━━━━━━━━━━━━━━━━━━━━━
// Helmet.js - Set security HTTP headers
app.use(helmet());

// Rate limiting - Prevent brute force attacks
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Strict limit for auth endpoints
  message: 'Too many login attempts, please try again later.',
  skipSuccessfulRequests: true // Don't count successful requests
});

// Apply general rate limiting
app.use(generalLimiter);

// Initialize Socket.io with security
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply strict rate limiting to auth routes only
app.use('/api/auth/register', authLimiter);
app.use('/api/auth/login', authLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SmartTrash API is running',
    timestamp: new Date().toISOString()
  });
});

// Socket.io connection handling with authentication
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) {
    return next(new Error('Authentication token is required'));
  }
  // Token validation can be done here with JWT verification if needed
  next();
});

io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);

  try {
    // Join room based on user type
    socket.on('join', (data) => {
      try {
        const { userId, userType } = data;
        if (!userId || !userType) {
          socket.emit('error', { message: 'userId and userType are required' });
          return;
        }
        socket.join(userId);
        socket.join(userType); // Join 'resident' or 'collector' room
        console.log(`✅ User ${userId} joined as ${userType}`);
      } catch (err) {
        console.error('Error in join event:', err);
        socket.emit('error', { message: 'Failed to join room' });
      }
    });

    // Notify collectors of new job
    socket.on('new-job', (jobData) => {
      try {
        if (!jobData) {
          socket.emit('error', { message: 'Job data is required' });
          return;
        }
        io.to('collector').emit('job-available', jobData);
        console.log('📢 New job broadcasted to collectors');
      } catch (err) {
        console.error('Error broadcasting new job:', err);
        socket.emit('error', { message: 'Failed to broadcast job' });
      }
    });

    // Notify resident when job is accepted
    socket.on('job-accepted', (data) => {
      try {
        if (!data || !data.residentId) {
          socket.emit('error', { message: 'residentId is required' });
          return;
        }
        io.to(data.residentId).emit('job-accepted', data);
        console.log(`✅ Job accepted notification sent to resident ${data.residentId}`);
      } catch (err) {
        console.error('Error notifying job acceptance:', err);
        socket.emit('error', { message: 'Failed to send acceptance notification' });
      }
    });

    // Notify resident of job updates
    socket.on('job-update', (data) => {
      try {
        if (!data || !data.residentId) {
          socket.emit('error', { message: 'residentId is required' });
          return;
        }
        io.to(data.residentId).emit('job-status-update', data);
        console.log(`📍 Job update sent to resident ${data.residentId}`);
      } catch (err) {
        console.error('Error sending job update:', err);
        socket.emit('error', { message: 'Failed to send update' });
      }
    });

    socket.on('disconnect', () => {
      console.log('❌ Client disconnected:', socket.id);
    });

    // Global error handler for socket events
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  } catch (err) {
    console.error('Error in socket connection:', err);
    socket.emit('error', { message: 'Connection error' });
  }
});

// Error handling middleware
app.use((err, req, res, _next) => {
  console.error('🔴 Error:', err.stack);
  
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { error: err })
  });
});

// 404 handler (must be after all routes)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.url,
    method: req.method
  });
});

// Unhandled Promise Rejection Handler
process.on('unhandledRejection', (reason, promise) => {
  console.error('🔴 Unhandled Rejection at:', promise, 'reason:', reason);
  // Log to monitoring service in production
});

// Uncaught Exception Handler
process.on('uncaughtException', (error) => {
  console.error('🔴 Uncaught Exception:', error);
  process.exit(1); // Exit process as per best practices
});

// Start server
const PORT = process.env.PORT || 5000;
const server = httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io ready for real-time updates`);
  console.log(`🔒 Security: Helmet, Rate Limiting, CORS enabled`);
});

// ━━━━━━━━━━━━━━━━━━━━━━━ GRACEFUL SHUTDOWN ━━━━━━━━━━━━━━━━━━━━━━━
const gracefulShutdown = async (signal) => {
  console.log(`\n📢 ${signal} signal received: closing HTTP server`);
  
  // Stop accepting new connections
  server.close(async () => {
    console.log('✅ HTTP server closed');
    
    // Close Socket.io
    io.close();
    console.log('✅ Socket.io connections closed');
    
    // Close database connection
    try {
      // Mongoose connection close
      const mongoose = await import('mongoose');
      await mongoose.disconnect();
      console.log('✅ MongoDB connection closed');
    } catch (err) {
      console.error('Error closing MongoDB connection:', err);
    }
    
    console.log('🛑 Server shutdown complete');
    process.exit(0);
  });

  // Force shutdown after 30 seconds
  setTimeout(() => {
    console.error('❌ Forced shutdown - could not close gracefully');
    process.exit(1);
  }, 30000);
};

// Listen for termination signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('unhandledRejection', (err) => {
  console.log('❌ Unhandled Rejection:', err.message);
  httpServer.close(() => process.exit(1));
});

export { io };
