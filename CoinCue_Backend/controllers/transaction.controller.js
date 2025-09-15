// Zaroori models ko import karna
const User = require('../models/user.model');
const Transaction = require('../models/transaction.model');

// Desc: User dwara kiye gaye manual transaction ko process karna
// @route POST /api/transactions
exports.processTransaction = async (req, res) => {
    // Frontend se kharch ka amount nikaalna
    const { amount } = req.body; 
    const userId = req.user.id; // ID token se milti hai
    try {
        // Step 1: User ko database me dhoondhna
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        
        // Step 2: Daily limit counter ko reset karna agar naya din hai
        const today = new Date().setHours(0, 0, 0, 0);
        if (new Date(user.dailySavingsToday.date).setHours(0, 0, 0, 0) !== today) {
            user.dailySavingsToday = { amount: 0, date: new Date() };
        }

        // Step 3: User ki setting ke hisaab se Round-off karke savings calculate karna
        const roundUpTo = user.settings.roundUpTo;
        const roundedAmount = Math.ceil(amount / roundUpTo) * roundUpTo;
        const savedAmount = roundedAmount - amount;

        // Agar bachane ke liye koi paisa nahi hai (jaise 20 ka kharch 10 ki setting par)
        if (savedAmount <= 0) {
            // Fir bhi transaction ko history me save karna taaki user ko dikhe ki usne kharch kiya tha
            const zeroSaveTransaction = new Transaction({
                userId,
                originalAmount: amount,
                savedAmount: 0,
            });
            await zeroSaveTransaction.save();
            return res.json({ msg: 'Transaction successful, but no amount was saved to Gullak.' });
        }

        // Step 4: Daily limit check karna
        if (user.dailySavingsToday.amount + savedAmount > user.settings.dailySavingLimit) {
            return res.status(400).json({ msg: 'Daily savings limit would be exceeded with this transaction.' });
        }

        // Step 5: Gullak balance aur aaj ki savings ko update karna
        user.digitalGullakBalance += savedAmount;
        user.dailySavingsToday.amount += savedAmount;

        // Step 6: Naya transaction record banana
        const newTransaction = new Transaction({
            userId,
            originalAmount: amount,
            savedAmount: savedAmount.toFixed(2),
        });

        // Step 7: User aur transaction, dono ko ek saath database me save karna
        await Promise.all([user.save(), newTransaction.save()]);
        
        // Step 8: Frontend ko safalta ka message bhejna
        res.json({ 
            msg: `Successfully saved ₹${savedAmount.toFixed(2)} to your Gullak.`, 
            newBalance: user.digitalGullakBalance 
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Desc: User ki asli savings history dena
// @route GET /api/transactions/history
exports.getTransactionHistory = async (req, res) => {
    try {
        // User ke saare transactions ko database se dhoondhna aur sabse naye waale upar rakhna
        const transactions = await Transaction.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(20);
        res.json(transactions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

