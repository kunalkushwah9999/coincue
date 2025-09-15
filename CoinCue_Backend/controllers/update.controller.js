// // 'Update' model ko import karna taaki hum admin ke updates ko access kar sakein
// const Update = require('../models/update.model');

// // Desc: Sabhi users ke liye saare updates get karna
// // @route GET /api/updates
// exports.getAllUpdates = async (req, res) => {
//     try {
//         // Step 1: Database me 'updates' collection se saare documents dhoondhna
//         // .sort({ createdAt: -1 }) ka matlab hai ki sabse naye update ko list me sabse upar dikhao
//         const updates = await Update.find().sort({ createdAt: -1 });
        
//         // Step 2: Safalta par saare updates ko JSON format me bhej dena
//         res.json(updates);
//     } catch (err)
//         // Agar koi galti hoti hai, toh use console me dikhana aur server error bhejna
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

// const User = require('../models/user.model');

// exports.getUserProfile = async (req, res) => {
//     try {
//         const user = await User.findById(req.user.id).select('-password');
//         res.json(user);
//     } catch (err) { res.status(500).send('Server Error'); }
// };

// exports.updateUserSettings = async (req, res) => {
//     const { roundUpTo, dailySavingLimit, autoInvest, investmentChoice } = req.body;
//     try {
//         const user = await User.findById(req.user.id);
//         if (!user) return res.status(404).json({ msg: 'User not found' });

//         if (roundUpTo !== undefined) user.settings.roundUpTo = roundUpTo;
//         if (dailySavingLimit !== undefined) user.settings.dailySavingLimit = dailySavingLimit;
//         if (autoInvest !== undefined) user.settings.autoInvest = autoInvest;
//         if (investmentChoice) user.settings.investmentChoice = investmentChoice;
        
//         await user.save();
//         res.json({ msg: 'Settings updated successfully', settings: user.settings });
//     } catch (err) { res.status(500).send('Server Error'); }
// };

// Update model import
const Update = require("../models/update.model");

// Sabhi updates fetch karne ka function
const getAllUpdates = async (req, res) => {
  try {
    // Latest updates nikalenge (newest first)
    const updates = await Update.find().sort({ createdAt: -1 });

    if (!updates || updates.length === 0) {
      return res.status(404).json({ msg: "No updates found" });
    }

    // Response bhejna
    res.json(updates);
  } catch (err) {
    console.error("❌ Error fetching updates:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { getAllUpdates };
