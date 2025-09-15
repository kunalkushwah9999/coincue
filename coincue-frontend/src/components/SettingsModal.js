// Yeh component settings update karne ke liye ek pop-up dikhata hai.
import React, { useState } from 'react';
import axios from 'axios';

// Backend server ka URL
const API_URL = 'http://localhost:5000';

// Is component ko Dashboard se 4 cheezein milti hain:
// token: User ka login token
// user: User ki current details
// onClose: Modal ko band karne waala function
// onSettingsUpdate: Settings update hone ke baad profile refresh karne waala function
const SettingsModal = ({ token, user, onClose, onSettingsUpdate }) => {
    // User ki current settings ko state me save karna
    const [settings, setSettings] = useState(user.settings);

    // Form me kisi bhi field ke badalne par yeh function chalta hai
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Checkbox ke liye alag logic
        if (type === 'checkbox') {
            setSettings(prev => ({ ...prev, [name]: checked }));
        } else {
            // Baaki ke fields ke liye
            const isNumber = type === 'range' || name === 'roundUpTo';
            setSettings(prev => ({ ...prev, [name]: isNumber ? Number(value) : value }));
        }
    };

    // "Save Changes" button dabane par yeh function chalta hai
    const handleSave = async () => {
        try {
            // Step 1: Backend ke settings route par PUT request bhejna
            await axios.put(`${API_URL}/api/user/settings`, settings, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Step 2: Dashboard ko batana ki settings update ho gayi hain, profile refresh karo
            onSettingsUpdate();
            alert("Settings saved successfully!");

            // Step 3: Modal ko band karna
            onClose();
        } catch (error) {
            alert("Failed to save settings.");
            console.error("Settings save karne me error:", error);
        }
    };

    return (
        // Yeh poori screen par ek halka sa kaala overlay banata hai
        <div className="modal-overlay">
            {/* Yeh pop-up ka main content box hai */}
            <div className="modal-content">
                <div className="modal-header">
                    <h3>App Settings</h3>
                    <button onClick={onClose} className="modal-close-button">&times;</button>
                </div>

                <div className="settings-group">
                    <label>Round-up to Nearest:</label>
                    <select name="roundUpTo" value={settings.roundUpTo} onChange={handleChange}>
                        <option value={10}>₹10</option>
                        <option value={50}>₹50</option>
                        <option value={100}>₹100</option>
                    </select>
                </div>

                <div className="settings-group">
                    <label>Daily Saving Limit: ₹{settings.dailySavingLimit}</label>
                    <input
                        type="range"
                        name="dailySavingLimit"
                        min="10"
                        max="500"
                        step="10"
                        value={settings.dailySavingLimit}
                        onChange={handleChange}
                    />
                </div>

                 <div className="settings-group">
                    <label>Default Investment Choice:</label>
                    <select name="investmentChoice" value={settings.investmentChoice} onChange={handleChange}>
                        <option value="Digital Gold">24K Digital Gold</option>
                        <option value="Mutual Fund">Mutual Fund</option>
                        <option value="Best Stocks">Best Stocks</option>
                    </select>
                </div>

                <div className="settings-group">
                    <label>
                        <input
                            type="checkbox"
                            name="autoInvest"
                            checked={settings.autoInvest}
                            onChange={handleChange}
                        />
                        Enable Automatic Investment at Month End
                    </label>
                </div>

                <button className="button button-primary" onClick={handleSave}>Save Changes</button>
            </div>
        </div>
    );
};

export default SettingsModal;

