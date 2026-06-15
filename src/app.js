const express = require('express');
const authRoutes = require('./routes/auth.routes');
const checkoutRoutes = require('./routes/checkout.routes');
const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', checkoutRoutes);
app.use('/api', healthRoutes);

app.use((err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

module.exports = app;
