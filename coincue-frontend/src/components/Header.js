// Yeh component upar ka header dikhata hai.
import React from 'react';

// Is component ko Dashboard se 2 cheezein milti hain:
// userName: Login kiye hue user ka naam
// onLogout: 'Logout' button dabane par chalne wala function
const Header = ({ userName, onLogout }) => {
    return (
        <header className="header">
            <h1 className="header-title">Welcome, {userName}!</h1>
            <button className="button button-danger" onClick={onLogout}>Logout</button>
        </header>
    );
};

export default Header;
