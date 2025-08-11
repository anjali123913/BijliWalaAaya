import { Link } from "react-router-dom";

export default function Onboarding1() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-6 bg-blue-50">
      <img src="/onboarding1.png" alt="Welcome" className="w-72 mb-6" />
      <h1 className="text-2xl font-bold">Welcome to Bijli Wala</h1>
      <p className="text-gray-600 mt-2">Fast, reliable services at your doorstep.</p>
      <div className="flex gap-4 mt-6">
        <Link to="/language" className="text-blue-600">Skip</Link>
        <Link to="/onboarding2" className="bg-blue-600 text-white px-6 py-2 rounded-lg">Next</Link>
      </div>
    </div>
  );
}
