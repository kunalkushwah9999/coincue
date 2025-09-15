// Yeh component user ko manual transaction daalne ka form dikhata hai.
import React, { useState } from 'react';
import axios from 'axios';

// Backend server ka URL
const API_URL = 'http://localhost:5000';

// Is component ko Dashboard se 2 cheezein milti hain:
// token: User ka login token
// onTransactionSuccess: Transaction safal hone ke baad profile refresh karne wala function
const ManualTransaction = ({ token, onTransactionSuccess }) => {
    // State to store what the user is typing
    const [amount, setAmount] = useState('');
    // State to handle loading when API call is in progress
    const [loading, setLoading] = useState(false);

    // "Make Payment & Save" button dabane par yeh function chalta hai
    const handleTransaction = async () => {
        // Check karna ki user ne valid amount daala hai ya nahi
        if (!amount || Number(amount) <= 0) {
            return alert("Please enter a valid expense amount.");
        }
        setLoading(true);
        try {
            // Step 1: Backend ke transactions route par kharch ka amount post karna
            const { data } = await axios.post(`${API_URL}/api/transactions`, 
                { amount: Number(amount) }, // User dwara daala gaya amount
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Step 2: Server se mile success message ko dikhana
            alert(data.msg || "Transaction processed!");

            // Step 3: Input field ko saaf karna
            setAmount('');

            // Step 4: Dashboard ko batana ki balance update hua hai, profile refresh karo
            onTransactionSuccess();
        } catch (error) {
            // Agar koi error aata hai (jaise daily limit poori ho gayi)
            alert(error.response?.data?.msg || "Failed to process transaction.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card manual-transaction-card">
            <h3>Make a Transaction</h3>
            <p>Enter an expense amount. The change will be saved automatically based on your round-off setting.</p>
            <input 
                type="number" 
                className="input-field" 
                placeholder="e.g., 17" 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
            />
            <button className="button button-primary" onClick={handleTransaction} disabled={loading}>
                {loading ? 'Processing...' : 'Make Payment & Save'}
            </button>
        </div>
    );
};

export default ManualTransaction;

