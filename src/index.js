require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/', (req, res) => {
  res.json({ message: 'Bookstore API is running' });
});

// Load models and routes
console.log('Starting server...');
console.log('Loading models...');

try {
  const { sequelize, User, Product, Order, OrderItem } = require('./models');
  console.log('✓ Models loaded successfully');
  
  // Load routes
  console.log('Loading routes...');
  const authRoutes = require('./routes/auth');
  const productRoutes = require('./routes/product');
  const orderRoutes = require('./routes/order');
  const adminRoutes = require('./routes/admin');
  console.log('✓ Routes loaded successfully');
  
  // Use routes
  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/admin', adminRoutes);
  
  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
  });
  
  // Database connection and server start
  const PORT = process.env.PORT || 5000;
  
  sequelize.authenticate()
    .then(() => {
      console.log('✓ Database connected successfully');
      return sequelize.sync({ alter: true });
    })
    .then(() => {
      app.listen(PORT, () => {
        console.log('═══════════════════════════════════════');
        console.log(`✓ Server is running on port ${PORT}`);
        console.log(`✓ API URL: http://localhost:${PORT}`);
        console.log('═══════════════════════════════════════');
      });
    })
    .catch(err => {
      console.error('✗ Database connection error:', err.message);
      process.exit(1);
    });
    
} catch (error) {
  console.error('✗ Error loading modules:');
  console.error('  Message:', error.message);
  console.error('  Stack:', error.stack);
  process.exit(1);
}