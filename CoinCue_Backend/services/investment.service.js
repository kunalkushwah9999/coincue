// 'User' model ko import karna taaki hum sabhi users ka data access kar sakein
const User = require('../models/user.model');

// Yeh function 'server.js' me lage cron job dwara har mahine apne aap chalega
const scheduleMonthlyInvestment = async () => {
    try {
        // Step 1: Database me se sirf un users ko dhoondhna jinka...
        // ...'autoInvest' setting 'true' hai, aur...
        // ...jinke digitalGullakBalance me 0 se zyada paisa hai.
        const usersToInvest = await User.find({ 
            'settings.autoInvest': true, 
            digitalGullakBalance: { $gt: 0 } 
        });

        console.log(`Found ${usersToInvest.length} users for automatic monthly investment.`);

        // Step 2: Har user ke liye ek-ek karke investment process chalaana
        for (const user of usersToInvest) {
            const amount = user.digitalGullakBalance;
            const choice = user.settings.investmentChoice;
            
            // Asli app me yahan broker ki API call hogi. Abhi hum ise simulate kar rahe hain.
            console.log(`Auto-investing ₹${amount} for user ${user.email} into ${choice}`);
            
            // Step 3: Investment ke baad Gullak ko khaali karna
            user.digitalGullakBalance = 0;
            await user.save();
        }
    } catch (error) {
        console.error('Error during automatic investment:', error);
    }
};

// Is function ko export karna taaki server.js isse istemaal kar sake
module.exports = scheduleMonthlyInvestment;

