import { Link } from "react-router-dom";

export default function Onboarding3() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-6 bg-yellow-50">
      <img src="/onboarding3.png" alt="Location" className="w-72 mb-6" />
      <h1 className="text-2xl font-bold">Location Based</h1>
      <p className="text-gray-600 mt-2">
        Find nearby service providers instantly.
      </p>
      <div className="flex gap-4 mt-6">
        <Link to="/language" className="text-yellow-600">
          Skip
        </Link>
        <Link
          to="/onboarding4"
          className="bg-yellow-600 text-white px-6 py-2 rounded-lg"
        >
          Next
        </Link>
      </div>
    </div>
  );
}
