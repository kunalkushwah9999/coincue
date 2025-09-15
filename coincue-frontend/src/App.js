// Yeh humari app ki main file hai. Yeh decide karti hai ki user ko Login screen dikhani hai ya Dashboard.
import React, { useState, useEffect } from 'react';
import Auth from './components/Auth'; // Auth component ko import karna
import Dashboard from './components/Dashboard'; // Dashboard component ko import karna
import './App.css'; // Global styling ko yahan import kiya gaya hai

function App() {
  // Browser ki local storage se token check karna taaki page refresh par logout na ho
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // Isse app ko smooth loading feel milti hai
  const [loading, setLoading] = useState(true);

  // Jab app pehli baar load ho, toh token ko dobara check karna
  useEffect(() => {
    setToken(localStorage.getItem('token'));
    setLoading(false);
  }, []);

  // Jab tak token check ho raha hai, loading dikhana
  if (loading) {
    return <div>Loading App...</div>
  }

  // --- YAHAN SAARA CONNECTION HOTA HAI ---
  // Agar token hai, toh user ko Dashboard dikhao.
  // Agar token nahi hai, toh user ko Login/Register screen (Auth component) dikhao.
  return (
    <div>
      {token ? (
        // Agar user login hai, toh Dashboard component ko initialize karo
        <Dashboard token={token} setToken={setToken} />
      ) : (
        // Agar user login nahi hai, toh Auth component ko initialize karo
        <Auth setToken={setToken} />
      )}
    </div>
  );
}

export default App;

