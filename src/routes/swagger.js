const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');

const swaggerPath = path.resolve(process.cwd(), 'swagger.yaml');
let swaggerDoc = {};
try {
  const file = fs.readFileSync(swaggerPath, 'utf8');
  swaggerDoc = yaml.load(file);
} catch (err) {
  console.warn('Could not load swagger.yaml', err.message);
}

router.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

module.exports = router;
