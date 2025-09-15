    // User model aur zaroori packages ko import karna
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Desc: Ek naya user register karna
exports.registerUser = async (req, res) => {
    // Request se name, email, password nikaalna
    const { name, email, password } = req.body;
    try {
        // Step 1: Check karna ki user pehle se hai ya nahi
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // Step 2: Naya user object banana
        user = new User({ name, email, password });

        // Step 3: Password ko hash (encrypt) karna
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // Step 4: User ko database me save karna
        await user.save();

        // Step 5: Login ke liye ek JWT token banana
        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token }); // Token ko vaapas bhejna
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Desc: Maujooda user ko login karna
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Step 1: User ko email se dhoondhna
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Step 2: Password ko compare karna
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Step 3: Naya JWT token banana
        const payload = { user: { id: user.id, role: user.role } };
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

