// Third-party package jo JSON Web Tokens ko handle karta hai
const jwt = require('jsonwebtoken');

// Yeh middleware (security guard) har private request se pehle chalega
module.exports = function (req, res, next) {
    // Step 1: Request ke header se 'Authorization' nikaalna
    const authHeader = req.header('Authorization');
    
    // Step 2: Check karna ki token bheja gaya hai ya nahi
    if (!authHeader) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Step 3: Token ka format check karna (e.g., "Bearer eyJhbGci...")
    const tokenParts = authHeader.split(' ');
    if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
        return res.status(401).json({ msg: 'Token format is not valid' });
    }
    const token = tokenParts[1];

    try {
        // Step 4: Token ko secret key se verify karna
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Step 5: Token ke andar se user ki details nikaalkar request me jod dena
        req.user = decoded.user;
        
        // Step 6: Sab kuch sahi hone par, user ko aage jaane ki anumati dena
        next();
    } catch (err) {
        // Agar token galat ya expire ho gaya hai, toh error bhejna
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

