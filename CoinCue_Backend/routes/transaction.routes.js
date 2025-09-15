// Third-party package jo routing me madad karta hai
const express = require('express');
const router = express.Router();

// Hamare "security guard" ko import karna
const auth = require('../middleware/auth.middleware'); // Check karta hai ki user login hai ya nahi

// Transaction waale controller se functions ko import karna
const { 
    processTransaction, 
    getTransactionHistory 
} = require('../controllers/transaction.controller');

// @route   POST /api/transactions
// @desc    Ek naya transaction process karna aur Gullak me paise jodna
// @access  Private (Sirf login kiye hue user hi access kar sakte hain)
router.post('/', auth, processTransaction);

// @route   GET /api/transactions/history
// @desc    User ki asli savings history dekhne ke liye
// @access  Private (Sirf login kiye hue user hi access kar sakte hain)
router.get('/history', auth, getTransactionHistory);

// Is router ko export karna taaki server.js me istemaal ho sake
module.exports = router;

