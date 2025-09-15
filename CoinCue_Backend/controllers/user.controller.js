// 'User' model ko import karna taaki hum user ka data access kar sakein
const User = require('../models/user.model');

// Desc: Login kiye hue user ki profile details get karna
exports.getUserProfile = async (req, res) => {
    try {
        // Step 1: User ki ID 'auth.middleware' se nikaalna (req.user.id)
        // .select('-password') ka matlab hai ki user ki saari details bhejo, lekin password mat bhejna
        const user = await User.findById(req.user.id).select('-password');
        
        // Step 2: User ki details ko JSON format me bhej dena
        res.json(user);
    } catch (err) {
        // Agar koi galti hoti hai, toh use console me dikhana aur server error bhejna
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Desc: User ki settings (jaise round-up, daily limit) ko update karna
exports.updateUserSettings = async (req, res) => {
    // Request se nayi settings nikaalna
    const { roundUpTo, dailySavingLimit, isPaused, investmentChoice } = req.body;
    
    try {
        // Step 1: User ko uski ID se database me dhoondhna
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        // Step 2: User ki settings ko update karna, lekin sirf unhe jo request me bheji gayi hain
        if (roundUpTo) user.settings.roundUpTo = roundUpTo;
        if (dailySavingLimit) user.settings.dailySavingLimit = dailySavingLimit;
        if (isPaused !== undefined) user.settings.isPaused = isPaused;
        if (investmentChoice) user.settings.investmentChoice = investmentChoice;
        
        // Step 3: User ki nayi details ko database me save karna
        await user.save();
        
        // Step 4: Safalta ka message aur nayi settings bhejna
        res.json({ msg: 'Settings updated successfully', settings: user.settings });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

