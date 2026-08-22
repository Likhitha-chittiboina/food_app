import React from 'react';

const Shimmer = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
      {/* Search and Filters Shimmer */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="h-10 w-full md:w-80 bg-gray-200 rounded-lg"></div>
        <div className="flex gap-2">
          <div className="h-8 w-24 bg-gray-200 rounded-full"></div>
          <div className="h-8 w-24 bg-gray-200 rounded-full"></div>
          <div className="h-8 w-24 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      {/* Grid Shimmer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array(8)
          .fill('')
          .map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-[340px]"
            >
              {/* Image Skeleton */}
              <div className="w-full h-44 bg-gray-200"></div>

              {/* Content Skeleton */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
                  {/* Cuisines */}
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>

                {/* Footer specs */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="h-4 bg-gray-200 rounded w-10"></div>
                  <div className="h-4 bg-gray-200 rounded w-14"></div>
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Shimmer;
