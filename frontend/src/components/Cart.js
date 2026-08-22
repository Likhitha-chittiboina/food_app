import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../utils/cartContext';
import { useUser } from '../utils/userContext';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, clearCart, getCartTotal } = useCart();
  const { isLoggedIn } = useUser();
  const [orderStatus, setOrderStatus] = useState('idle'); // idle | placing | success | error
  const [orderDetails, setOrderDetails] = useState(null);
  const location = useLocation();

  const totalItemCost = getCartTotal();
  const deliveryCharge = totalItemCost > 0 ? 40 : 0;
  const platformFee = totalItemCost > 0 ? 10 : 0;
  const finalTotal = totalItemCost + deliveryCharge + platformFee;

  const handlePlaceOrder = async () => {
    try {
      setOrderStatus('placing');
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          items: cartItems,
          totalAmount: finalTotal
        })
      });

      if (!response.ok) {
        throw new Error('Failed to process order');
      }

      const data = await response.json();
      setOrderDetails(data);
      setOrderStatus('success');
      clearCart();
    } catch (err) {
      console.error(err);
      setOrderStatus('error');
    }
  };

  if (orderStatus === 'success' && orderDetails) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        {/* Success Checkmark Ring */}
        <div className="flex items-center justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-black text-gray-800 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 font-medium mb-6">Delicious meals will reach you soon.</p>

        {/* Order Details Details Panel */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8 space-y-3 text-left text-sm font-semibold text-gray-700">
          <div className="flex justify-between">
            <span className="text-gray-400">Order ID:</span>
            <span>{orderDetails.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status:</span>
            <span className="text-orange-500">{orderDetails.status}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Estimated Delivery:</span>
            <span>{orderDetails.estimatedDeliveryTime} mins</span>
          </div>
          <div className="flex justify-between border-t border-gray-200/60 pt-3 text-base">
            <span>Total Paid:</span>
            <span className="text-gray-900 font-bold">₹{orderDetails.totalAmount}</span>
          </div>
        </div>

        <Link
          to="/"
          className="inline-block bg-orange-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/10 hover:shadow-lg"
        >
          Explore More Food
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-gray-800">Your Cart</h1>
        {cartItems.length > 0 && (
          <button
            onClick={clearCart}
            className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors py-1 px-3 rounded-lg hover:bg-red-50"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 px-4 border border-dashed border-gray-200 rounded-3xl bg-gray-50/50">
          <div className="text-gray-300 text-7xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added any mouth-watering dishes to your cart yet.</p>
          <Link
            to="/"
            className="inline-block bg-orange-500 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/10 transition-all active:scale-95"
          >
            See Restaurants Near You
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items list */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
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
                  <div>
                    <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                    <p className="text-sm font-semibold text-gray-500">₹{item.price} each</p>
                  </div>
                </div>

                {/* Quantity adjustments */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-gray-50 border border-gray-100 rounded-xl px-2.5 py-1">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-orange-500 px-1 font-bold"
                    >
                      −
                    </button>
                    <span className="text-sm px-3 font-bold text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="text-gray-500 hover:text-orange-500 px-1 font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-base font-bold text-gray-900 w-16 text-right">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Bill Details</h2>
              <div className="space-y-3 text-sm font-semibold text-gray-500">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="text-gray-800">₹{totalItemCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Partner Fee</span>
                  <span className="text-gray-800">₹{deliveryCharge}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span className="text-gray-800">₹{platformFee}</span>
                </div>
                <div className="flex justify-between border-t border-gray-150 pt-3 text-base text-gray-800 font-bold">
                  <span>To Pay</span>
                  <span className="text-orange-600 font-extrabold">₹{finalTotal}</span>
                </div>
              </div>

              {/* Place Order CTA */}
              {isLoggedIn ? (
                <button
                  disabled={orderStatus === 'placing'}
                  onClick={handlePlaceOrder}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  {orderStatus === 'placing' ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <span>Place Order & Pay</span>
                  )}
                </button>
              ) : (
                <Link
                  to="/login"
                  state={{ from: location }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  Login to Place Order
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

