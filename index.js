const express = require('express');
const bodyParser = require('body-parser');
const crypto = require('crypto');
const shopifyRoutes = require('./routes/shopify.route');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for normal API routes - JSON parsing
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.use('/api/shopify/webhooks', express.raw({ type: 'application/json' }));

// Routes
app.use('/api/shopify', shopifyRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Shopify Node.js API',
    version: '1.0.0',
    endpoints: {
      test: 'GET /api/shopify/test',
      token: 'GET /api/shopify/token',
      shop: 'GET /api/shopify/shop',
      createCustomer: 'POST /api/shopify/customers',
      getCustomers: 'GET /api/shopify/customers',
      getCustomerById: 'GET /api/shopify/customers/:id',
      updateCustomer: 'PUT /api/shopify/customers/:id',
    },
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Documentation available at http://localhost:${PORT}`);
  console.log(`🧪 Test connection at http://localhost:${PORT}/api/shopify/test`);
});

module.exports = app;
