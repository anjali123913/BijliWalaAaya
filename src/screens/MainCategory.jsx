import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiZap, FiSettings, FiHome, FiTrendingUp, FiClock } from "react-icons/fi";

export default function MainCategory() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [recentCategories, setRecentCategories] = useState([]);

  // Simulate API fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setCategories([
        { 
          id: 1, 
          name: "Electrical Repair", 
          icon: <FiZap className="w-5 h-5" />, 
          color: "text-yellow-500 bg-yellow-50",
          popular: true
        },
        { 
          id: 2, 
          name: "Wiring", 
          icon: <FiSettings className="w-5 h-5" />, 
          color: "text-blue-500 bg-blue-50",
          popular: false
        },
        { 
          id: 3, 
          name: "Appliance Service", 
          icon: <FiHome className="w-5 h-5" />, 
          color: "text-green-500 bg-green-50",
          popular: true
        },
        { 
          id: 4, 
          name: "Lighting Installation", 
          icon: <FiZap className="w-5 h-5" />, 
          color: "text-purple-500 bg-purple-50",
          popular: false
        },
      ]);
      setRecentCategories(["Electrical Repair", "Appliance Service"]);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="p-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded-lg mb-3"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Main Categories</h1>
        {recentCategories.length > 0 && (
          <div className="flex items-center text-sm text-gray-500">
            <FiClock className="mr-1" />
            Recently Used
          </div>
        )}
      </div>

      {/* Popular Categories */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <FiTrendingUp className="mr-2" />
          Popular Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {categories.filter(cat => cat.popular).map((category) => (
            <Link
              key={category.id}
              to={`/sub-category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className={`flex items-center p-4 rounded-xl ${category.color} hover:shadow-md transition-all`}
            >
              <div className={`p-2 mr-3 rounded-lg ${category.color.replace('text', 'bg').replace('bg', 'bg-opacity-20')}`}>
                {category.icon}
              </div>
              <span className="font-medium">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* All Categories */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">All Categories</h2>
        <div className="space-y-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/sub-category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center">
                <div className={`p-2 mr-3 rounded-lg ${category.color} ${category.color.replace('text', 'bg').replace('bg', 'bg-opacity-20')}`}>
                  {category.icon}
                </div>
                <span className="font-medium text-gray-800">{category.name}</span>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Recently Used */}
      {recentCategories.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Recently Used</h2>
          <div className="flex flex-wrap gap-2">
            {recentCategories.map((category, index) => (
              <Link
                key={index}
                to={`/sub-category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}