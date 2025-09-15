// Yeh component user ko invest karne ke liye ek pop-up dikhata hai.
import React, { useState } from 'react';

// Is component ko Dashboard se 3 cheezein milti hain:
// user: User ki current details, jisse hum gullak balance dikha sakein
// onClose: Modal ko band karne waala function
// onInvestmentSuccess: "Confirm Investment" button dabane par chalne wala function
const InvestmentModal = ({ user, onClose, onInvestmentSuccess }) => {
    // User ki default investment choice ko state me save karna
    const [investmentOption, setInvestmentOption] = useState(user.settings.investmentChoice);

    // Invest Now button dabane par
    const handleInvest = () => {
        // Check karna ki gullak me paisa hai ya nahi
        if (user.digitalGullakBalance <= 0) {
            return alert("You have no balance to invest.");
        }
        // Dashboard ko batana ki investment karna hai aur kaunsa option chuna hai
        onInvestmentSuccess(investmentOption);
        
        // Modal ko band karna
        onClose();
    };
    
    return (
        // Yeh poori screen par ek halka sa kaala overlay banata hai
        <div className="modal-overlay">
            {/* Yeh pop-up ka main content box hai */}
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Invest Your Savings</h3>
                    <button onClick={onClose} className="modal-close-button">&times;</button>
                </div>
                
                <p>Your Gullak Balance: <strong>₹{user.digitalGullakBalance.toFixed(2)}</strong></p>
                
                <div className="settings-group">
                    <label>Choose where to invest:</label>
                    <select value={investmentOption} onChange={e => setInvestmentOption(e.target.value)}>
                        <option value="Digital Gold">24K Digital Gold</option>
                        <option value="Mutual Fund">Mutual Fund</option>
                        <option value="Best Stocks">Best Stocks</option>
                    </select>
                </div>

                <p style={{color: '#6c757d', fontSize: '0.9rem'}}>
                    This will invest your entire gullak balance of ₹{user.digitalGullakBalance.toFixed(2)} into {investmentOption}.
                </p>

                <button className="button button-primary" onClick={handleInvest}>
                    Confirm Investment
                </button>
            </div>
        </div>
    );
};

export default InvestmentModal;
