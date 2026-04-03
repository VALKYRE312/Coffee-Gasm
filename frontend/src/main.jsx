import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import "aos/dist/aos.css";
import './styles/globals.css';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext'; // <-- import UserProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>            {/* <-- Wrap your app with UserProvider */}
        <CartProvider>
          <App />
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
