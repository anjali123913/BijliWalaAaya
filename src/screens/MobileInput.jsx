import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiSmartphone, FiArrowRight, FiCheck } from "react-icons/fi";
import { CountryDropdown } from "react-country-region-selector";

export default function MobileInput() {
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState("India");
  const [isValid, setIsValid] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Validate mobile number (10 digits for India)
    const valid = country === "India" 
      ? mobile.length === 10 && /^[6-9]\d{9}$/.test(mobile)
      : mobile.length >= 8;
    setIsValid(valid);
  }, [mobile, country]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      setIsSubmitted(true);
      // In a real app, you would call your OTP API here
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FiSmartphone className="text-blue-600 w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Enter Your Mobile Number
          </h1>
          <p className="text-gray-600">
            We'll send you a verification code
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country/Region
            </label>
            <CountryDropdown
              value={country}
              onChange={(val) => setCountry(val)}
              classes="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              defaultOptionLabel="Select country"
              priorityOptions={['India', 'United States', 'United Kingdom']}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number
            </label>
            <div className="flex">
              <div className="flex items-center justify-center px-3 border border-r-0 border-gray-300 rounded-l-lg bg-gray-100 text-gray-600">
                {country === "India" ? "+91" : country === "United States" ? "+1" : "+44"}
              </div>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  setMobile(value);
                }}
                placeholder={country === "India" ? "9876543210" : "Enter mobile number"}
                className="flex-1 border border-gray-300 p-3 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                maxLength={country === "India" ? 10 : 15}
              />
            </div>
            {mobile && !isValid && (
              <p className="mt-2 text-sm text-red-600">
                {country === "India" 
                  ? "Please enter a valid 10-digit Indian mobile number"
                  : "Please enter a valid mobile number"}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid || isSubmitted}
            className={`flex items-center justify-center w-full p-3 rounded-lg font-medium transition-colors ${
              isValid && !isSubmitted
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isSubmitted ? (
              <>
                <FiCheck className="mr-2" />
                OTP Sent!
              </>
            ) : (
              <>
                Get OTP <FiArrowRight className="ml-2" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          By continuing, you agree to our{" "}
          <Link to="/terms" className="text-blue-600 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  );
}