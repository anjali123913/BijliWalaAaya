import { Link } from "react-router-dom";
import { FiHome, FiWifi, FiDroplet, FiTool, FiTruck, FiLayers, FiMapPin, FiSearch } from "react-icons/fi";
import { useState, useEffect } from "react";

export default function HomeScreen() {
  const [location, setLocation] = useState("Detecting your location...");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "Electrician", path: "/electrician", icon: <FiHome className="w-6 h-6" />, color: "bg-blue-100 text-blue-600" },
    { name: "Plumber", path: "/plumber", icon: <FiDroplet className="w-6 h-6" />, color: "bg-green-100 text-green-600" },
    { name: "Carpenter", path: "/carpenter", icon: <FiTool className="w-6 h-6" />, color: "bg-amber-100 text-amber-600" },
    { name: "Internet", path: "/internet", icon: <FiWifi className="w-6 h-6" />, color: "bg-purple-100 text-purple-600" },
    { name: "Movers", path: "/movers", icon: <FiTruck className="w-6 h-6" />, color: "bg-red-100 text-red-600" },
    { name: "Appliances", path: "/appliances", icon: <FiLayers className="w-6 h-6" />, color: "bg-indigo-100 text-indigo-600" },
  ];

  // Simulate location detection
  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("Mumbai, Maharashtra");
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Welcome to Bijli Wala</h1>
        <p className="text-gray-600 flex items-center">
          <FiMapPin className="mr-2" />
          {location}
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FiSearch className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search for services..."
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Popular Services */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Popular Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredCategories.map((cat, i) => (
            <Link
              key={i}
              to={cat.path}
              className={`flex flex-col items-center p-4 rounded-xl ${cat.color} hover:shadow-md transition-all`}
            >
              <div className="p-2 mb-2 rounded-full bg-white">
                {cat.icon}
              </div>
              <span className="font-medium text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Bookings (would be dynamic in real app) */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Access</h2>
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-blue-800 mb-2">Your recent booking:</p>
          <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-blue-100">
            <div>
              <p className="font-medium">Ceiling Fan Repair</p>
              <p className="text-sm text-gray-600">Completed on 15 June</p>
            </div>
            <Link 
              to="/book-again" 
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Book Again
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}