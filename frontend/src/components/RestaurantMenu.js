import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../utils/cartContext';
import Shimmer from './Shimmer';

const RestaurantMenu = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { cartItems, addToCart, removeFromCart } = useCart();

  useEffect(() => {
    fetchRestaurantMenu();
  }, [id]);

  const fetchRestaurantMenu = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/restaurants/${id}`);
      if (!response.ok) {
        throw new Error('Restaurant details not found');
      }
      const data = await response.json();
      setRestaurant(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <Shimmer />;

  if (error || !restaurant) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        <div className="text-red-500 text-5xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Menu Unavailable</h2>
        <p className="text-gray-500 mb-6">{error || 'Unable to fetch the restaurant menu.'}</p>
        <Link
          to="/"
          className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const { name, cuisines, avgRating, deliveryTime, costForTwo, menu, image } = restaurant;

  const getItemQuantity = (itemId) => {
    const item = cartItems.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back button */}
      <Link to="/" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-orange-500 font-medium mb-6 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        <span>Back to Restaurants</span>
      </Link>

      {/* Restaurant Header Banner Card */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm flex flex-col md:flex-row gap-6 p-6 mb-8">
        <img
          src={image}
          alt={name}
          className="w-full md:w-56 h-40 md:h-full object-cover rounded-2xl shadow-inner bg-gray-50"
        />
        <div className="flex flex-col justify-between flex-grow">
          <div>
            <h1 className="text-3xl font-black text-gray-800">{name}</h1>
            <p className="text-gray-500 mt-2 font-medium">{cuisines.join(', ')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-gray-100 text-sm font-semibold text-gray-600">
            {/* Rating badge */}
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-100">
              <span className="text-emerald-500">★</span>
              <span>{avgRating} Rating</span>
            </div>

            {/* Time badge */}
            <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-xl border border-orange-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{deliveryTime} mins</span>
            </div>

            {/* Cost badge */}
            <div className="text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              ₹{costForTwo} for two
            </div>
          </div>
        </div>
      </div>

      {/* Menu Header */}
      <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-extrabold text-gray-800">Menu Recommended</h2>
        <span className="text-gray-400 font-medium">{menu.length} items available</span>
      </div>

      {/* Menu list */}
      <div className="space-y-4">
        {menu.map((item) => {
          const qty = getItemQuantity(item.id);
          return (
            <div
              key={item.id}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-start justify-between gap-4"
            >
              <div className="flex-grow space-y-2">
                {/* Veg / Non-Veg Indicator */}
                <div className="flex items-center gap-2">
                  <span
                    className={`flex items-center justify-center w-5 h-5 border-2 rounded ${
                      item.isVeg ? 'border-green-600' : 'border-red-600'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        item.isVeg ? 'bg-green-600' : 'bg-red-600'
                      }`}
                    />
                  </span>
                  {item.rating && (
                    <span className="text-xs font-bold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                      ★ {item.rating}
                    </span>
                  )}
                </div>

                {/* Title and Price */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                  <span className="text-base font-bold text-gray-900">₹{item.price}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>

              {/* Add Button Section */}
              <div className="flex-shrink-0 flex flex-col items-center gap-2">
                {qty === 0 ? (
                  <button
                    onClick={() => addToCart(item)}
                    className="w-28 bg-white border border-gray-200 text-orange-500 hover:text-white hover:bg-orange-500 font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 text-sm uppercase"
                  >
                    Add
                  </button>
                ) : (
                  <div className="w-28 flex items-center justify-between bg-orange-500 text-white font-bold px-3 py-2 rounded-xl shadow-md transition-all duration-200">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-2 hover:scale-125 transition-transform text-lg"
                    >
                      −
                    </button>
                    <span className="text-sm">{qty}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-2 hover:scale-125 transition-transform text-lg"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RestaurantMenu;
