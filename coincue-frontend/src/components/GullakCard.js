// Yeh component digital gullak ka balance aur action buttons dikhata hai.
import React from 'react';

// Is component ko Dashboard se 4 cheezein milti hain:
// balance: Gullak ka current balance
// onInvestNow: 'Invest Now' button dabane par chalne wala function
// onOpenSettings: 'Settings' button dabane par chalne wala function
// onShowHistory: 'History' button dabane par chalne wala function
const GullakCard = ({ balance, onInvestNow, onOpenSettings, onShowHistory }) => {
    return (
        // Yeh ek sundar gradient waala card hai
        <div className="card gullak-card">
            <h2>Your Digital Gullak</h2>
            <p className="balance">₹{balance.toFixed(2)}</p>
            
            {/* Action buttons */}
            <div>
                <button 
                    className="button" 
                    style={{background: 'rgba(255,255,255,0.2)'}} 
                    onClick={onShowHistory}
                >
                    History
                </button>
                <button 
                    className="button" 
                    style={{background: 'rgba(255,255,255,0.2)', marginLeft: '1rem'}} 
                    onClick={onInvestNow}
                >
                    Invest Now
                </button>
                 <button 
                    className="button" 
                    style={{background: 'rgba(255,255,255,0.2)', marginLeft: '1rem'}} 
                    onClick={onOpenSettings}
                 >
                    Settings
                </button>
            </div>
        </div>
    );
};

export default GullakCard;
    