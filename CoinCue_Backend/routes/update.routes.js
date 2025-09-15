// // Third-party package jo routing me madad karta hai
// const express = require('express');
// const router = express.Router();

// // Hamare "security guard" ko import karna
// const auth = require('../middleware/auth.middleware'); // Check karta hai ki user login hai ya nahi

// // User waale controller se functions ko import karna
// const { 
//     getUserProfile, 
//     updateUserSettings 
// } = require('../controllers/user.controller');

// // @route   GET /api/user/profile
// // @desc    Login kiye hue user ki profile details get karna
// // @access  Private (Sirf login kiye hue user hi access kar sakte hain)
// router.get('/profile', auth, getUserProfile);

// // @route   PUT /api/user/settings
// // @desc    User ki settings ko update karna
// // @access  Private (Sirf login kiye hue user hi access kar sakte hain)
// router.put('/settings', auth, updateUserSettings);

// // Is router ko export karna taaki server.js me istemaal ho sake
// module.exports = router;

// Third-party package jo routing me madad karta hai
const express = require("express");
const router = express.Router();

// Security guard (login check)
const auth = require("../middleware/auth.middleware");

// Controller se function import
const { getAllUpdates } = require("../controllers/update.controller");

// @route   GET /api/updates
// @desc    Admin dwara banaye gaye sabhi updates ko fetch karna
// @access  Private (sirf login user dekh sakta hai)
router.get("/", auth, getAllUpdates);

// Is router ko export karna
module.exports = router;
