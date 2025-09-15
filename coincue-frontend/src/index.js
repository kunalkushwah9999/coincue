import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global styles ko import karna
import App from './App'; // Main App component ko import karna

// React app ko shuru karne ka code
// Step 1: public/index.html me se 'root' ID waale element ko dhoondhna
const root = ReactDOM.createRoot(document.getElementById('root'));

// Step 2: Uss 'root' element ke andar hamare main <App /> component ko daalna (render karna)
root.render(
  // React.StrictMode development me extra checks karne me madad karta hai
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
