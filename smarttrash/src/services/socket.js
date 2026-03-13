// Socket.io service for real-time updates
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(userId, userType) {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    this.socket.on('connect', () => {
      console.log('✅ Connected to Socket.io server');
      this.socket.emit('join', { userId, userType });
    });

    this.socket.on('disconnect', () => {
      console.log('❌ Disconnected from Socket.io server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Emit events
  emitNewJob(jobData) {
    if (this.socket) {
      this.socket.emit('new-job', jobData);
    }
  }

  emitJobAccepted(data) {
    if (this.socket) {
      this.socket.emit('job-accepted', data);
    }
  }

  emitJobUpdate(data) {
    if (this.socket) {
      this.socket.emit('job-update', data);
    }
  }

  // Listen for events
  onJobAvailable(callback) {
    if (this.socket) {
      this.socket.on('job-available', callback);
    }
  }

  onJobAccepted(callback) {
    if (this.socket) {
      this.socket.on('job-accepted', callback);
    }
  }

  onJobStatusUpdate(callback) {
    if (this.socket) {
      this.socket.on('job-status-update', callback);
    }
  }

  // Remove listeners
  offJobAvailable() {
    if (this.socket) {
      this.socket.off('job-available');
    }
  }

  offJobAccepted() {
    if (this.socket) {
      this.socket.off('job-accepted');
    }
  }

  offJobStatusUpdate() {
    if (this.socket) {
      this.socket.off('job-status-update');
    }
  }
}

// Export singleton instance
const socketService = new SocketService();
export default socketService;
