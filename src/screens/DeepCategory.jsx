import { useState, useEffect } from "react";
import { FiStar, FiClock, FiShoppingCart, FiHeart, FiShare2 } from "react-icons/fi";

export default function DeepCategory({ categoryName = "Ceiling Fan" }) {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState("popular");
  const [favorites, setFavorites] = useState([]);

  // Simulate data fetching
  useEffect(() => {
    setIsLoading(true);
    
    // This would typically come from an API
    const mockData = {
      "Ceiling Fan": [
        { id: 1, name: "Ceiling Fan Repair", price: 500, duration: "30-60 mins", rating: 4.5, reviews: 124, popular: true },
        { id: 2, name: "Fan Installation", price: 300, duration: "45-90 mins", rating: 4.2, reviews: 87 },
        { id: 3, name: "Fan Speed Controller Fix", price: 350, duration: "30-45 mins", rating: 4.7, reviews: 56 },
        { id: 4, name: "Fan Capacitor Replacement", price: 250, duration: "15-30 mins", rating: 4.3, reviews: 112 },
      ],
      "Table Fan": [
        { id: 5, name: "Table Fan Repair", price: 400, duration: "30-45 mins", rating: 4.4, reviews: 92 },
        { id: 6, name: "Fan Blade Replacement", price: 200, duration: "15-30 mins", rating: 4.1, reviews: 45 },
      ]
    };

    setTimeout(() => {
      setServices(mockData[categoryName] || []);
      setIsLoading(false);
    }, 800);
  }, [categoryName]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const sortedServices = [...services].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "popular") return b.popular ? 1 : -1;
    return 0;
  });

  if (isLoading) {
    return (
      <div className="p-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-100 rounded-lg mb-4"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">
          {categoryName} Services
        </h1>
        
        <div className="flex items-center">
          <span className="text-sm text-gray-600 mr-2">Sort by:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="popular">Most Popular</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {sortedServices.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No services available for this category</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {sortedServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col sm:flex-row justify-between border border-gray-200 p-4 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-1 mb-3 sm:mb-0">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-gray-800">{service.name}</h3>
                  <button 
                    onClick={() => toggleFavorite(service.id)}
                    className={`p-1 rounded-full ${favorites.includes(service.id) ? 'text-red-500' : 'text-gray-400'}`}
                  >
                    <FiHeart className={favorites.includes(service.id) ? 'fill-current' : ''} />
                  </button>
                </div>
                
                <div className="flex items-center mt-1 text-sm text-gray-600">
                  <FiStar className="text-yellow-500 mr-1" />
                  <span>{service.rating} ({service.reviews} reviews)</span>
                  <span className="mx-2">•</span>
                  <FiClock className="mr-1" />
                  <span>{service.duration}</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:items-end">
                <span className="text-lg font-bold text-gray-800">₹{service.price}</span>
                <div className="flex mt-2 space-x-2">
                  <button className="p-2 text-gray-500 hover:text-blue-500 rounded-full hover:bg-gray-100">
                    <FiShare2 size={18} />
                  </button>
                  <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-colors">
                    <FiShoppingCart className="mr-2" />
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}