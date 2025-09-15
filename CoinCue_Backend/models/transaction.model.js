// Third-party package jo database schema banane me madad karta hai
const mongoose = require('mongoose');

// Har transaction ka structure (blueprint)
const TransactionSchema = new mongoose.Schema({
    // Yeh transaction kis user ka hai, uski unique ID
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // Yeh ID 'users' collection se judi hai
        required: true // Yeh field zaroori hai
    },
    // User ne असल me kitna kharch kiya (jaise 17)
    originalAmount: { 
        type: Number, 
        required: true 
    },
    // Round-off ke baad kitna paisa bachaya gaya (jaise 3)
    savedAmount: { 
        type: Number, 
        required: true 
    },
}, { 
    // `timestamps: true` apne aap 'createdAt' aur 'updatedAt' fields jod deta hai
    // Isse humein pata chalta hai ki transaction kab hua tha
    timestamps: true 
});

// Is schema ko ek model banakar export karna taaki controllers isse istemaal kar sakein
module.exports = mongoose.model('Transaction', TransactionSchema);

