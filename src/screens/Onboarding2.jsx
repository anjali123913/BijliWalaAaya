import { Link } from "react-router-dom";

export default function Onboarding2() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-6 bg-green-50">
      <img src="/onboarding2.png" alt="Service" className="w-72 mb-6" />
      <h1 className="text-2xl font-bold">Multiple Services</h1>
      <p className="text-gray-600 mt-2">
        Electricians, plumbers, technicians and more in one app.
      </p>
      <div className="flex gap-4 mt-6">
        <Link to="/language" className="text-green-600">
          Skip
        </Link>
        <Link
          to="/onboarding3"
          className="bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          Next
        </Link>
      </div>
    </div>
  );
}
