import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Cart from './components/Cart';
import Login from './components/Login';
import RestaurantMenu from './components/RestaurantMenu';
import { CartProvider } from './utils/cartContext';
import { UserProvider } from './utils/userContext';

const AppLayout = () => {
  return (
    <UserProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          {/* Header navigation */}
          <Header />

          {/* Dynamic page content */}
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/restaurant/:id" element={<RestaurantMenu />} />
            </Routes>
          </div>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-100 py-6 mt-12 text-center text-sm font-semibold text-gray-500">
            <div className="max-w-7xl mx-auto px-4">
              <p>© {new Date().getFullYear()} SpiceRoute. All rights reserved.</p>
              <p className="text-gray-400 mt-1 font-medium">Crafted with ♥ for foodies everywhere.</p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </UserProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  </React.StrictMode>
);

