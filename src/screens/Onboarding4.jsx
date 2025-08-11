import { Link } from "react-router-dom";

export default function Onboarding4() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-6 bg-purple-50">
      <img src="/onboarding4.png" alt="Book" className="w-72 mb-6" />
      <h1 className="text-2xl font-bold">Book Easily</h1>
      <p className="text-gray-600 mt-2">
        Just a few taps to book your service.
      </p>
      <div className="flex gap-4 mt-6">
        <Link to="/language" className="bg-purple-600 text-white px-6 py-2 rounded-lg">
          Get Started
        </Link>
      </div>
    </div>
  );
}
