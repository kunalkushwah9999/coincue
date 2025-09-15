// Third-party package jo routing me madad karta hai
const express = require('express');
const router = express.Router();

// Authentication controller se functions ko import karna
const { 
    registerUser, 
    loginUser 
} = require('../controllers/auth.controller');

// @route   POST /api/auth/register
// @desc    Naye user ko register karne ka raasta
// @access  Public (Iske liye login ki zaroorat nahi hai)
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    User ko login karne ka raasta
// @access  Public (Iske liye bhi login ki zaroorat nahi hai)
router.post('/login', loginUser);

// Is router ko export karna taaki server.js me istemaal ho sake
module.exports = router;

