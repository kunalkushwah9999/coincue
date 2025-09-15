// 'Update' model ko import karna taaki hum admin ke updates ko access kar sakein
const Update = require('../models/update.model');

// Desc: Admin ek naya "Daily Update" banata hai
// @route POST /api/admin/updates
exports.createUpdate = async (req, res) => {
    // Frontend se title aur content nikaalna
    const { title, content } = req.body;
    try {
        // Step 1: Ek naya update object banana
        const newUpdate = new Update({ 
            title, 
            content, 
            author: req.user.id // Admin ki ID token se milti hai
        });
        
        // Step 2: Naye update ko database me save karna
        const savedUpdate = await newUpdate.save();

        // Step 3: Frontend ko safalta ka message bhejna
        res.status(201).json({ msg: 'Update created successfully', update: savedUpdate });
    } catch (err) {
        // Agar koi galti hoti hai, toh use console me dikhana aur server error bhejna
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Desc: Admin ek maujooda update ko modify karta hai
// @route PUT /api/admin/updates/:id
exports.modifyUpdate = async (req, res) => {
    const { title, content } = req.body;
    try {
        // Step 1: Update ko uski ID se database me dhoondhna
        let update = await Update.findById(req.params.id);
        if (!update) {
            return res.status(404).json({ msg: 'Update not found' });
        }

        // Step 2: Update ke title aur content ko nayi value se badalna
        update.title = title || update.title;
        update.content = content || update.content;
        
        // Step 3: Update ko database me save karna
        await update.save();

        // Step 4: Frontend ko safalta ka message bhejna
        res.json({ msg: 'Update modified successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Desc: Admin ek update ko delete karta hai
// @route DELETE /api/admin/updates/:id
exports.deleteUpdate = async (req, res) => {
    try {
        // Step 1: Update ko uski ID se database me dhoondhna
        const update = await Update.findById(req.params.id);
        if (!update) {
            return res.status(404).json({ msg: 'Update not found' });
        }

        // Step 2: Update ko database se delete karna
        await update.deleteOne(); // Updated method for Mongoose v6+
        
        // Step 3: Frontend ko safalta ka message bhejna
        res.json({ msg: 'Update deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

