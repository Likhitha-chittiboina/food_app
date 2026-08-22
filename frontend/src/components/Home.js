import React, { useState, useEffect } from 'react';
import RestaurantCard from './RestaurantCard';
import Shimmer from './Shimmer';
import useOnlineStatus from '../utils/useOnlineStatus';
import { useUser } from '../utils/userContext';

const Home = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Active filters tracker
  const [activeFilters, setActiveFilters] = useState({
    topRated: false,
    vegOnly: false,
    fastDelivery: false
  });

  const isOnline = useOnlineStatus();
  const { selectedLocation } = useUser();

  // Fetch data on mount & when filters or location updates
  useEffect(() => {
    if (isOnline) {
      fetchRestaurants();
    }
  }, [isOnline, activeFilters, selectedLocation]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query parameters
      const params = new URLSearchParams();
      if (selectedLocation) params.append('location', selectedLocation);
      if (activeFilters.topRated) params.append('topRated', 'true');
      if (activeFilters.vegOnly) params.append('vegOnly', 'true');
      if (activeFilters.fastDelivery) params.append('fastDelivery', 'true');
      if (searchText.trim()) params.append('search', searchText.trim());

      const response = await fetch(`http://localhost:5000/api/restaurants?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch restaurants');
      }
      const data = await response.json();
      setListOfRestaurants(data);
      setFilteredRestaurants(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Could not connect to the backend server. Please make sure the backend is running.');
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRestaurants();
  };

  const toggleFilter = (filterKey) => {
    setActiveFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  if (!isOnline) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        <div className="text-red-500 text-5xl mb-4">📶</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">No Internet Connection</h2>
        <p className="text-gray-500">Please check your network settings and try again.</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search and Filters segment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex w-full md:w-96 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500 transition-all">
          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="flex-grow px-4 py-2.5 text-sm text-gray-700 bg-transparent border-none outline-none placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-5 transition-colors"
          >
            Search
          </button>
        </form>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Top Rated button */}
          <button
            onClick={() => toggleFilter('topRated')}
            className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-200 ${
              activeFilters.topRated
                ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/10'
                : 'bg-white border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500'
            }`}
          >
            ★ Top Rated (4.3+)
          </button>

          {/* Veg Only button */}
          <button
            onClick={() => toggleFilter('vegOnly')}
            className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-200 ${
              activeFilters.vegOnly
                ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/10'
                : 'bg-white border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500'
            }`}
          >
            🥦 Veg Only
          </button>

          {/* Fast Delivery button */}
          <button
            onClick={() => toggleFilter('fastDelivery')}
            className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-200 ${
              activeFilters.fastDelivery
                ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/10'
                : 'bg-white border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500'
            }`}
          >
            ⚡ Fast Delivery (≤20m)
          </button>
        </div>
      </div>

      {/* Main content display area */}
      {loading ? (
        <Shimmer />
      ) : error ? (
        <div className="text-center py-20 px-4">
          <div className="text-red-500 text-5xl mb-4">🔌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Connection Problem</h2>
          <p className="text-gray-500 max-w-md mx-auto">{error}</p>
        </div>
      ) : filteredRestaurants.length === 0 ? (
        <div className="text-center py-20 px-4">
          <div className="text-gray-300 text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Restaurants Found</h2>
          <p className="text-gray-500">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} resData={restaurant} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;
