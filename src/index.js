const express = require('express');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');

const authRoutes = require('./routes/auth');
const checkoutRoutes = require('./routes/checkout');
const healthRoutes = require('./routes/health');
const swaggerRoute = require('./routes/swagger');

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/checkout', checkoutRoutes);
app.use('/health', healthRoutes);
app.use('/docs', swaggerRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
