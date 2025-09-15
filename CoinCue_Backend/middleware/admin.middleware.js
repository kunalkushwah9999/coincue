// Yeh middleware (high-level security guard) check karega ki user admin hai ya nahi.
// Isse pehle 'auth.middleware' chalna zaroori hai, kyunki wahi 'req.user' ko set karta hai.

module.exports = function(req, res, next) {
    // Step 1: Check karna ki 'req.user' (jo pichhle guard ne set kiya tha) मौजूद hai aur uska 'role' admin hai
    if (req.user && req.user.role === 'admin') {
        // Agar user login hai aur uska role 'admin' hai, toh use aage jaane ki anumati do
        next();
    } else {
        // Agar user admin nahi hai, toh use '403 Forbidden' error bhej do
        // 403 ka matlab hai "Main jaanta hoon tum kaun ho, lekin tumhare paas yahan aane ki permission nahi hai."
        res.status(403).json({ msg: 'Access denied. Admins only.' });
    }
};

