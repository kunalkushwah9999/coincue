// Third-party package jo database schema banane me madad karta hai
const mongoose = require('mongoose');

// Admin dwara banaye gaye har update ka structure (blueprint)
const UpdateSchema = new mongoose.Schema({
    // Update ka title (jaise "Aaj ke liye best stock")
    title: {
        type: String,
        required: true, // Yeh field zaroori hai
    },
    // Update ka poora message ya content
    content: {
        type: String,
        required: true, // Yeh field bhi zaroori hai
    },
    // Kis admin ne yeh update post kiya hai, uski unique ID
    // 'ref: 'User'' ka matlab hai ki yeh ID 'users' collection se judi hai
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { 
    // `timestamps: true` apne aap 'createdAt' aur 'updatedAt' fields jod deta hai
    // Isse humein pata chalta hai ki update kab post hua tha
    timestamps: true 
});

// Is schema ko ek model banakar export karna taaki controllers isse istemaal kar sakein
module.exports = mongoose.model('Update', UpdateSchema);

