// Third-party package jo routing me madad karta hai
const express = require('express');
const router = express.Router();

// Hamare "security guards" ko import karna
const auth = require('../middleware/auth.middleware'); // Pehla guard: Check karta hai ki user login hai ya nahi
const admin = require('../middleware/admin.middleware'); // Doosra guard: Check karta hai ki user admin hai ya nahi

// Admin ke actions waale controller ko import karna
const { 
    createUpdate, 
    modifyUpdate, 
    deleteUpdate 
} = require('../controllers/admin.controller');

// Is file ke saare routes par hum dono guards lagayenge.
// Pehle 'auth' check karega, fir 'admin' check karega.

// @route   POST /api/admin/updates
// @desc    Admin ek naya "Daily Update" banata hai
// @access  Private (Sirf Admin ke liye)
router.post('/updates', [auth, admin], createUpdate);

// @route   PUT /api/admin/updates/:id
// @desc    Admin ek maujooda update ko modify karta hai
// @access  Private (Sirf Admin ke liye)
router.put('/updates/:id', [auth, admin], modifyUpdate);

// @route   DELETE /api/admin/updates/:id
// @desc    Admin ek update ko delete karta hai
// @access  Private (Sirf Admin ke liye)
router.delete('/updates/:id', [auth, admin], deleteUpdate);

// Is router ko export karna taaki server.js me istemaal ho sake
module.exports = router;

