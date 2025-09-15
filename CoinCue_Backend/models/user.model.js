// Third-party package jo database schema banane me madad karta hai
const mongoose = require('mongoose');

// Har user ka structure (blueprint)
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['user', 'admin'], // Role ya toh 'user' ho sakta hai ya 'admin'
        default: 'user' // Naya user hamesha 'user' hi banega
    },
    digitalGullakBalance: { type: Number, default: 0 },
    settings: {
        roundUpTo: { type: Number, default: 10 },
        dailySavingLimit: { type: Number, default: 50 },
        autoInvest: { type: Boolean, default: false }, // Auto Invest ka option
        investmentChoice: { type: String, default: 'Digital Gold' }
    },
    dailySavingsToday: {
        amount: { type: Number, default: 0 },
        date: { type: Date, default: Date.now }
    },
}, { timestamps: true }); // 'createdAt' aur 'updatedAt' apne aap jod deta hai

// Is schema ko ek model banakar export karna
module.exports = mongoose.model('User', UserSchema);

