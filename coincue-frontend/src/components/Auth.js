// Yeh file user ko login aur register karne ka form dikhati hai.
import React, { useState } from 'react';
import axios from 'axios';

// Backend server ka URL
const API_URL = 'http://localhost:5000';

const Auth = ({ setToken }) => {
    // State to decide if we are showing Login or Register form
    const [isLogin, setIsLogin] = useState(true); 
    
    // State for form fields
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // State to show any error messages from the server
    const [error, setError] = useState('');
    // State to handle loading when API call is in progress
    const [loading, setLoading] = useState(false);

    // This function runs when the user submits the form
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent the page from reloading
        setError(''); // Clear any old errors
        setLoading(true); // Start loading

        // Determine the correct API endpoint based on whether it's login or register
        const url = isLogin ? `${API_URL}/api/auth/login` : `${API_URL}/api/auth/register`;
        const payload = isLogin ? { email, password } : { name, email, password };

        try {
            // Send the request to the backend
            const { data } = await axios.post(url, payload);

            // If successful, save the token to the browser's local storage
            localStorage.setItem('token', data.token); 
            
            // Update the token in the main App component to switch to the Dashboard
            setToken(data.token); 
        } catch (err) {
            // If there's an error, show it to the user
            if (!err.response) {
                // This is a network error
                setError('Cannot connect to the server. Please make sure your backend is running on port 5000.');
            } else {
                // This is an error from the server (e.g., "Invalid credentials")
                setError(err.response.data.msg || 'Something went wrong, please try again.');
            }
        } finally {
            setLoading(false); // Stop loading
        }
    };

    return (
        <div className="auth-container">
            <h2>Welcome to CoinCue</h2>
            <p>{isLogin ? 'Login to your account' : 'Create an account'}</p>
            
            <form className="auth-form" onSubmit={handleSubmit}>
                {!isLogin && (
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        required 
                    />
                )}
                <input 
                    type="email" 
                    placeholder="Your Email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Your Password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                />
                <button type="submit" className="button button-primary" disabled={loading}>
                    {loading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')}
                </button>
            </form>

            {error && <p className="error-message">{error}</p>}

            <button className="toggle-button" onClick={() => setIsLogin(!isLogin)} disabled={loading}>
                {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
            </button>
        </div>
    );
};

export default Auth;
