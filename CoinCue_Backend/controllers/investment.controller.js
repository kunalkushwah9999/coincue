// 'User' model ko import karna taaki hum user ka data access kar sakein
const User = require('../models/user.model');

// Desc: User ke Gullak balance ko manually invest karna
// @route POST /api/invest/now
exports.investNow = async (req, res) => {
    // Frontend se investment ka option (e.g., "Digital Gold") nikaalna
    const { investmentOption } = req.body; 
    
    try {
        // Step 1: User ko uski ID se database me dhoondhna (ID token se milti hai)
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        // Step 2: User ka Gullak balance check karna
        const amountToInvest = user.digitalGullakBalance;
        if (amountToInvest <= 0) {
            return res.status(400).json({ msg: 'Not enough balance to invest.' });
        }

        // Step 3: Investment ko simulate karna
        // Asli app me yahan broker (jaise Groww) ki API call hogi. Abhi hum ise console par print kar rahe hain.
        console.log(`Simulating investment of ₹${amountToInvest} into ${investmentOption} for user ${user.email}`);
        
        // Step 4: Investment ke baad Gullak ko khaali karna
        user.digitalGullakBalance = 0;
        
        // Step 5: User ki nayi details ko database me save karna
        await user.save();
        
        // Step 6: Frontend ko safalta ka message bhejna
        res.json({ 
            msg: `Successfully invested ₹${amountToInvest.toFixed(2)} in ${investmentOption}. Your Gullak is now empty.` 
        });
    } catch (err) {
        // Agar koi galti hoti hai, toh use console me dikhana aur server error bhejna
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

