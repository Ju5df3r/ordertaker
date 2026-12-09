/**
 * Socket.IO Server for Real-Time Features
 * COFFEE LANG - Real-time communication server
 * 
 * This server handles real-time updates for:
 * - Order status changes
 * - Rider location updates
 * - Live delivery tracking
 * - Push notifications
 * - Admin dashboard updates
 */

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*", // In production, specify your app domains
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store connected users and their roles
const connectedUsers = new Map();
const riderLocations = new Map();
const activeDeliveries = new Map();

// Authentication middleware
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  
  // In production, verify JWT token here
  // For now, we'll accept any connection
  socket.data.userId = socket.handshake.auth.userId;
  socket.data.role = socket.handshake.auth.role;
  
  next();
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  const userId = socket.data.userId;
  const role = socket.data.role;
  
  // Store user connection
  if (userId) {
    connectedUsers.set(userId, {
      socketId: socket.id,
      role: role,
      connectedAt: new Date()
    });
  }

  // Join role-specific rooms
  if (role) {
    socket.join(`role:${role}`);
  }
  
  // Join user-specific room
  if (userId) {
    socket.join(`user:${userId}`);
  }

  // Handle room joins
  socket.on('join_room', ({ room }) => {
    socket.join(room);
    console.log(`Socket ${socket.id} joined room: ${room}`);
  });

  socket.on('leave_room', ({ room }) => {
    socket.leave(room);
    console.log(`Socket ${socket.id} left room: ${room}`);
  });

  // Handle rider location updates
  socket.on('rider:location_update', (data) => {
    const { riderId, latitude, longitude, deliveryId } = data;
    
    // Store rider location
    riderLocations.set(riderId, {
      latitude,
      longitude,
      updatedAt: new Date()
    });
    
    // Broadcast to admin room
    io.to('role:admin').emit('rider:location_update', {
      riderId,
      location: { latitude, longitude },
      deliveryId
    });
    
    // Broadcast to customer room if delivery is assigned
    if (deliveryId) {
      const delivery = activeDeliveries.get(deliveryId);
      if (delivery) {
        io.to(`user:${delivery.customerId}`).emit('rider:location_update', {
          riderId,
          location: { latitude, longitude },
          deliveryId
        });
      }
    }
  });

  // Handle order status updates
  socket.on('order:status_change', (data) => {
    const { orderId, status, customerId } = data;
    
    // Broadcast to customer
    if (customerId) {
      io.to(`user:${customerId}`).emit('order:status_change', {
        orderId,
        status
      });
    }
    
    // Broadcast to admin room
    io.to('role:admin').emit('order:status_change', {
      orderId,
      status
    });
    
    // Broadcast to rider room
    io.to('role:rider').emit('order:status_change', {
      orderId,
      status
    });
  });

  // Handle new orders
  socket.on('customer:order_placed', (data) => {
    const { order, customerId } = data;
    
    // Broadcast to admin room
    io.to('role:admin').emit('admin:new_order', order);
    
    // Broadcast to rider room
    io.to('role:rider').emit('rider:new_order', order);
  });

  // Handle delivery assignment
  socket.on('delivery:assigned', (data) => {
    const { orderId, riderId, customerId } = data;
    
    // Store active delivery
    activeDeliveries.set(orderId, {
      riderId,
      customerId,
      assignedAt: new Date()
    });
    
    // Notify rider
    io.to(`user:${riderId}`).emit('delivery:assigned', {
      orderId,
      customerId
    });
    
    // Notify customer
    io.to(`user:${customerId}`).emit('delivery:assigned', {
      orderId,
      riderId
    });
  });

  // Handle notifications
  socket.on('notification:send', (data) => {
    const { userId, notification } = data;
    
    io.to(`user:${userId}`).emit('notification', notification);
  });

  // Handle system alerts (admin)
  socket.on('admin:system_alert', (data) => {
    io.to('role:admin').emit('admin:system_alert', data);
  });

  // Handle rider online status
  socket.on('rider:status_change', (data) => {
    const { riderId, isOnline } = data;
    
    // Broadcast to admin room
    io.to('role:admin').emit('rider:status_change', {
      riderId,
      isOnline
    });
    
    // Broadcast to customer room (for available riders)
    io.to('role:customer').emit('rider:status_change', {
      riderId,
      isOnline
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    
    // Remove from connected users
    if (userId) {
      connectedUsers.delete(userId);
    }
    
    // If rider disconnects, notify admin
    if (role === 'rider' && userId) {
      io.to('role:admin').emit('rider:disconnected', { riderId: userId });
    }
  });
});

// REST API endpoint for server status
app.get('/status', (req, res) => {
  res.json({
    status: 'online',
    connectedUsers: connectedUsers.size,
    activeDeliveries: activeDeliveries.size,
    onlineRiders: riderLocations.size
  });
});

// REST API endpoint to get active riders
app.get('/riders/active', (req, res) => {
  const riders = Array.from(riderLocations.entries()).map(([riderId, location]) => ({
    riderId,
    ...location
  }));
  
  res.json({ riders });
});

// REST API endpoint to send notification to specific user
app.post('/notify', (req, res) => {
  const { userId, notification } = req.body;
  
  io.to(`user:${userId}`).emit('notification', notification);
  
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Socket.IO server running on port ${PORT}`);
});

module.exports = { app, server, io };
