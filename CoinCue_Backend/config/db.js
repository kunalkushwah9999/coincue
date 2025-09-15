// Third-party package jo MongoDB se baat karne me madad karta hai
const mongoose = require('mongoose');

// Database se connect karne ka function
const connectDB = async () => {
    try {
        // Step 1: .env file se MONGO_URI (database ka address) lena
        // Aur uss address par connect karne ki koshish karna
        await mongoose.connect(process.env.MONGO_URI);
        
        // Step 2: Agar connection safal ho jaaye, toh console par message dikhana
        console.log('MongoDB Connected Successfully...');
    } catch (err) {
        // Step 3: Agar connection me koi galti aaye, toh error message dikhana
        console.error('MongoDB Connection Error:', err.message);
        
        // Aur server ko band kar dena, kyunki database ke bina app nahi chal sakta
        process.exit(1);
    }
};

// Is function ko export karna taaki server.js isse istemaal kar sake
module.exports = connectDB;

