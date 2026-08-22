import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ resData }) => {
  const { id, name, image, cuisines, avgRating, deliveryTime, costForTwo } = resData;

  const ratingColor =
    avgRating >= 4.5
      ? 'bg-emerald-500 text-white'
      : avgRating >= 4.2
      ? 'bg-green-500 text-white'
      : 'bg-amber-500 text-white';

  return (
    <Link
      to={`/restaurant/${id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      {/* Restaurant Image Wrapper */}
      <div className="relative w-full h-48 overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Rating Badge overlay */}
        <div className={`absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold shadow-md ${ratingColor}`}>
          <span>★</span>
          <span>{avgRating}</span>
        </div>
      </div>

      {/* Restaurant Body details */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-orange-500 transition-colors duration-200 line-clamp-1">
            {name}
          </h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {cuisines.join(', ')}
          </p>
        </div>

        {/* Specs footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50 text-xs font-semibold text-gray-600">
          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{deliveryTime} mins</span>
          </div>

          <div className="text-gray-400">•</div>

          <div>₹{costForTwo} for two</div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
