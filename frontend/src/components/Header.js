import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../utils/cartContext';
import { useUser } from '../utils/userContext';
import useOnlineStatus from '../utils/useOnlineStatus';

const Header = () => {
  const { getCartCount } = useCart();
  const { user, logout, isLoggedIn, selectedLocation, setSelectedLocation } = useUser();
  const isOnline = useOnlineStatus();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname === path
      ? 'text-orange-500 font-semibold'
      : 'text-gray-600 hover:text-orange-500 transition-colors duration-200';
  };

  const handleAuthAction = () => {
    if (isLoggedIn) {
      logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo, Name and Location */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <svg
                className="w-10 h-10 text-orange-500 transform group-hover:rotate-12 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" className="opacity-10" />
              </svg>
              <span className="text-2xl font-black tracking-tight text-gray-800">
                Spice<span className="text-orange-500">Route</span>
              </span>
            </Link>

            {/* Location Selector Dropdown */}
            <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-250/70 rounded-xl px-3 py-1.5 shadow-sm ml-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-orange-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-transparent text-xs font-bold text-gray-700 outline-none cursor-pointer border-none py-0.5"
              >
                <option value="Guntur">Guntur</option>
                <option value="Vijayawada">Vijayawada</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Nellore">Nellore</option>
                <option value="Vizag">Vizag</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
                <option value="Tirupati">Tirupati</option>
                <option value="Kurnool">Kurnool</option>
                <option value="Ongole">Ongole</option>
              </select>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className={`${isActive('/')}`}>
              Home
            </Link>
            <Link to="/about" className={`${isActive('/about')}`}>
              About
            </Link>

            {/* Cart Link with Badge */}
            <Link to="/cart" className={`relative flex items-center gap-1 ${isActive('/cart')}`}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>Cart</span>
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {getCartCount()}
                </span>
              )}
            </Link>
          </nav>

          {/* Status & Login Button */}
          <div className="flex items-center gap-4">
            {/* User Greeting if logged in */}
            {isLoggedIn && (
              <span className="text-sm font-semibold text-gray-700 hidden sm:inline">
                Hi, <span className="text-orange-500">{user.name}</span>
              </span>
            )}

            {/* Connection Status Indicator */}
            <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-full py-1 px-3">
              <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-xs text-gray-500 font-medium hidden sm:inline">
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>

            {/* Login/Logout Button */}
            <button
              onClick={handleAuthAction}
              className="bg-gray-800 text-white font-medium px-5 py-2 rounded-xl hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all duration-200"
            >
              {isLoggedIn ? 'Logout' : 'Login'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


