// Third-party package jo routing me madad karta hai
const express = require('express');
const router = express.Router();

// Hamare "security guard" ko import karna
const auth = require('../middleware/auth.middleware'); // Check karta hai ki user login hai ya nahi

// Investment waale controller ko import karna
const { investNow } = require('../controllers/investment.controller');

// @route   POST /api/invest/now
// @desc    User ke Digital Gullak ke balance ko manually invest karna
// @access  Private (Sirf login kiye hue user hi access kar sakte hain)
router.post('/now', auth, investNow);

// Is router ko export karna taaki server.js me istemaal ho sake
module.exports = router;

