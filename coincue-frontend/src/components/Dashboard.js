// Yeh file login hone ke baad ka main page hai. Ismein saare features hain.
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Header from './Header';
import GullakCard from './GullakCard';
import UpdatesFeed from './UpdatesFeed';
import AdminPanel from './AdminPanel';
import SettingsModal from './SettingsModal';
import InvestmentModal from './InvestmentModal';
import HistoryModal from './HistoryModal';
import ManualTransaction from './ManualTransaction';

// Backend server ka URL
const API_URL = 'http://localhost:5000';

const Dashboard = ({ token, setToken }) => {
    // State to store user data
    const [user, setUser] = useState(null);
    // State to store admin updates
    const [updates, setUpdates] = useState([]);
    // State to control all pop-ups (modals)
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isInvestmentOpen, setIsInvestmentOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    // Function to handle user logout
    const handleLogout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
    }, [setToken]);

    // Function to fetch user profile from the backend
    const fetchProfile = useCallback(async () => {
        try {
            const { data } = await axios.get(`${API_URL}/api/user/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(data);
        } catch (error) {
            console.error("Error fetching profile:", error);
            handleLogout(); // Logout if token is invalid
        }
    }, [token, handleLogout]);
    
    // Function to fetch admin updates from the backend
    const fetchUpdates = useCallback(async () => {
        try {
            const { data } = await axios.get(`${API_URL}/api/updates`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUpdates(data);
        } catch (error) {
            console.error("Error fetching updates:", error);
        }
    }, [token]);

    // This runs once when the component loads to get initial data
    useEffect(() => {
        fetchProfile();
        fetchUpdates();
    }, [fetchProfile, fetchUpdates]);
    
    // This sets up polling to check for new admin updates every 15 seconds
    useEffect(() => {
        const intervalId = setInterval(() => {
            fetchUpdates();
        }, 15000); // 15 seconds
        
        // Cleanup function to stop polling when the component is removed
        return () => clearInterval(intervalId);
    }, [fetchUpdates]);
    
    // Function to handle investment
    const investNow = async (investmentOption) => {
        try {
            // Backend ko batana ki kis cheez me invest karna hai
            const { data } = await axios.post(`${API_URL}/api/invest/now`, { investmentOption }, {
                 headers: { Authorization: `Bearer ${token}` }
            });
            alert(data.msg);
            fetchProfile(); // Refresh profile to show new balance (which will be 0)
        } catch (error) {
            alert("Investment failed. See console for details.");
            console.error(`Error during investment:`, error);
        }
    };

    // Show a loading message while user data is being fetched
    if (!user) {
        return <div>Loading your dashboard...</div>;
    }

    return (
        <div className="app-container">
            {/* Conditional Modals: Yeh pop-ups sirf tab dikhenge jab inka state 'true' hoga */}
            {isSettingsOpen && (
                <SettingsModal 
                    token={token}
                    user={user}
                    onClose={() => setIsSettingsOpen(false)}
                    onSettingsUpdate={fetchProfile}
                />
            )}
            {isInvestmentOpen && (
                <InvestmentModal 
                    user={user}
                    onClose={() => setIsInvestmentOpen(false)}
                    onInvestmentSuccess={investNow}
                />
            )}
            {isHistoryOpen && (
                <HistoryModal 
                    token={token}
                    onClose={() => setIsHistoryOpen(false)}
                />
            )}
            
            <Header userName={user.name} onLogout={handleLogout} />
            
            <GullakCard 
                balance={user.digitalGullakBalance}
                onInvestNow={() => setIsInvestmentOpen(true)} // Invest button ko modal se jodna
                onOpenSettings={() => setIsSettingsOpen(true)} // Settings button ko modal se jodna
                onShowHistory={() => setIsHistoryOpen(true)} // History button ko modal se jodna
            />
            
            <ManualTransaction token={token} onTransactionSuccess={fetchProfile} />
            
            {/* Only show the Admin Panel if the user's role is 'admin' */}
            {/* {user.role === 'admin' && <AdminPanel token={token} fetchUpdates={fetchUpdates} />} */}
            {user.role === 'admin' && (
  <AdminPanel 
    token={token} 
    fetchUpdates={fetchUpdates} 
    updates={updates}   // 👈 yahan pass karna hoga
  />
)}

            <UpdatesFeed updates={updates} />
        </div>
    );
};

export default Dashboard;

