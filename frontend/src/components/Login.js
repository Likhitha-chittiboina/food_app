import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '../utils/userContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  // Find redirect path (default is home page '/')
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    // Extract name from email for mock login personalization
    let userName = email.split('@')[0];
    // Capitalize first letter
    userName = userName.charAt(0).toUpperCase() + userName.slice(1);

    // Mock Login success
    login({ name: userName, email });
    navigate(from, { replace: true });
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4">
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black text-gray-800">
            Welcome to <span className="text-orange-500">SpiceRoute</span>
          </h1>
          <p className="text-sm text-gray-400 font-medium">Log in to order delicious hot meals.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 border border-red-100 rounded-xl p-3 text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. likhitha@gmail.com"
              required
              className="w-full px-4 py-3 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:shadow-orange-500/10 active:scale-95 transition-all duration-200"
          >
            Login
          </button>
        </form>

        <div className="text-center text-xs text-gray-400 font-medium pt-2">
          Demo login: Enter any valid email and a 4+ character password.
        </div>
      </div>
    </div>
  );
};

export default Login;
