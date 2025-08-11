import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiChevronRight, FiClock, FiTrendingUp } from "react-icons/fi";

export default function ChildCategory({ parentCategory = "", isLoading = false }) {
  const [childCategories, setChildCategories] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // Simulate data fetching
  useEffect(() => {
    if (isLoading) return;
    
    // This would typically come from an API
    const mockData = {
      "Fans": ["Ceiling Fan", "Table Fan", "Exhaust Fan", "Pedestal Fan", "Wall Fan"],
      "Lighting": ["LED Bulbs", "Tube Lights", "Panel Lights", "Spot Lights"],
      "Appliances": ["Mixer Grinders", "Water Heaters", "Irons", "Induction Cookers"]
    };

    setChildCategories(mockData[parentCategory] || []);
    
    // Recently viewed would come from localStorage or context
    setRecentlyViewed(["Table Fan", "LED Bulbs", "Water Heaters"]);
  }, [parentCategory, isLoading]);

  if (isLoading) {
    return (
      <div className="p-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-gray-100 rounded-lg mb-3"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          {parentCategory || "All"} Categories
        </h1>
        
        {recentlyViewed.length > 0 && (
          <div className="flex items-center text-sm text-gray-500">
            <FiClock className="mr-1" />
            Recently Viewed
          </div>
        )}
      </div>

      {/* Main Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {childCategories.map((category, index) => (
          <Link
            key={index}
            to={`/category/${parentCategory.toLowerCase()}/${category.toLowerCase().replace(/\s+/g, '-')}`}
            className="group flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 shadow-sm"
          >
            <div className="flex items-center">
              <div className="p-2 mr-3 bg-blue-100 rounded-lg text-blue-600">
                <FiTrendingUp size={20} />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-blue-600">
                {category}
              </span>
            </div>
            <FiChevronRight className="text-gray-400 group-hover:text-blue-500" />
          </Link>
        ))}
      </div>

      {/* Recently Viewed Section */}
      {recentlyViewed.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <FiClock className="mr-2" />
            Recently Viewed
          </h2>
          <div className="flex flex-wrap gap-2">
            {recentlyViewed.map((item, index) => (
              <Link
                key={index}
                to={`/category/${parentCategory.toLowerCase()}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}