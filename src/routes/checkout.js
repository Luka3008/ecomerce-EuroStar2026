const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, checkoutController.checkout);

module.exports = router;
