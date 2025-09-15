// Yeh component user ki savings history dikhane ke liye ek pop-up dikhata hai.
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Backend server ka URL
const API_URL = 'http://localhost:5000';

// Is component ko Dashboard se 2 cheezein milti hain:
// token: User ka login token
// onClose: Modal ko band karne waala function
const HistoryModal = ({ token, onClose }) => {
    // State to store the list of transactions
    const [history, setHistory] = useState([]);
    // State to handle loading while fetching data
    const [loading, setLoading] = useState(true);

    // This runs once when the component loads
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                // Step 1: Backend se user ki savings history get karna
                const { data } = await axios.get(`${API_URL}/api/transactions/history`, { 
                     headers: { Authorization: `Bearer ${token}` }
                });
                // Step 2: History ko state me save karna
                setHistory(data); 
            } catch (error) {
                console.error("Error fetching history:", error);
                alert("Could not fetch transaction history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [token]); // Yeh effect tabhi dobara chalega jab token badlega (jo ki nahi hoga)
    
    return (
        // Yeh poori screen par ek halka sa kaala overlay banata hai
        <div className="modal-overlay">
            {/* Yeh pop-up ka main content box hai */}
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Savings History</h3>
                    <button onClick={onClose} className="modal-close-button">&times;</button>
                </div>
                
                {loading ? (
                    <p>Loading history...</p>
                ) : history.length > 0 ? (
                    // Agar history hai, toh har transaction ke liye ek item banana
                    <div style={{maxHeight: '400px', overflowY: 'auto'}}>
                    {history.map((item) => (
                        <div key={item._id} className="history-item">
                           <p>Saved <span>₹{item.savedAmount.toFixed(2)}</span> from an expense of ₹{item.originalAmount}</p>
                           <small>{new Date(item.createdAt).toLocaleString()}</small>
                        </div>
                    ))}
                    </div>
                ) : (
                    // Agar koi history nahi hai, toh yeh message dikhana
                    <p>No transaction history found.</p>
                )}
            </div>
        </div>
    );
};

export default HistoryModal;
