// Third-party packages ko import karna
require('dotenv').config(); // .env file se environment variables load karne ke liye
const express = require('express'); // Web framework
const cors = require('cors'); // Frontend se connection ke liye
const cron = require('node-cron'); // Scheduled tasks ke liye

// Custom files ko import karna
const connectDB = require('./config/db'); // Database connection logic
const scheduleMonthlyInvestment = require('./services/investment.service'); // Mahine ke ant me investment ke liye logic

// Express app ko initialize karna
const app = express();

// CORS (Cross-Origin Resource Sharing) ko enable karna
// Isse aapka React frontend backend se aaram se baat kar paayega
app.use(cors());

// MongoDB Database se connect karna
connectDB();

// Middlewares
// express.json() incoming requests ko JSON format me samajhne me madad karta hai
app.use(express.json());

// --- API Routes ---
// Har feature ke liye alag route file ko yahan jodna
app.use('/api/auth', require('./routes/auth.routes')); // Authentication (login/register)
app.use('/api/user', require('./routes/user.routes')); // User profile aur settings
app.use('/api/transactions', require('./routes/transaction.routes')); // Transactions
app.use('/api/invest', require('./routes/investment.routes')); // Investment
app.use('/api/updates', require('./routes/update.routes')); // Admin updates (for users)
app.use('/api/admin', require('./routes/admin.routes')); // Admin actions

// Ek basic route server ko test karne ke liye
app.get('/', (req, res) => {
    res.send('CoinCue API is running successfully!');
});

// --- Scheduled Tasks (Cron Jobs) ---
// Mahine ke ant me investment ke liye Cron job
// Yeh har mahine ki 1st tareek ko raat 12 baje chalega
cron.schedule('0 0 1 * *', () => {
    console.log('Monthly investment job chala raha hai...');
    scheduleMonthlyInvestment();
});

// Port define karna, .env file se ya default 5000
const PORT = process.env.PORT || 5000;

// Server ko start karna aur console par message dikhana
app.listen(PORT, () => console.log(`Server port ${PORT} par shuru ho gaya hai`));

