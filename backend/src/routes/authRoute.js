const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rute Login
router.post('/login', authController.login);

module.exports = router;