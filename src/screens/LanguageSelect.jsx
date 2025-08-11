import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiGlobe, FiArrowRight, FiCheck } from "react-icons/fi";

export default function LanguageSelect() {
  const [lang, setLang] = useState("en");
  const [isAnimating, setIsAnimating] = useState(false);
  const languages = [
    { code: "en", name: "English", native: "English" },
    { code: "hi", name: "Hindi", native: "हिन्दी" },
    { code: "mr", name: "Marathi", native: "मराठी" },
    { code: "ta", name: "Tamil", native: "தமிழ்" },
    { code: "te", name: "Telugu", native: "తెలుగు" },
    { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  ];

  useEffect(() => {
    // Check for previously selected language in localStorage
    const savedLang = localStorage.getItem("preferredLanguage");
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const handleLanguageChange = (languageCode) => {
    setIsAnimating(true);
    setLang(languageCode);
    localStorage.setItem("preferredLanguage", languageCode);
    
    // Reset animation after short delay
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FiGlobe className="text-blue-600 w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Select Your Language
          </h1>
          <p className="text-gray-600">
            Choose your preferred language for the app
          </p>
        </div>

        <div className="space-y-3 mb-8">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`flex items-center justify-between w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                lang === language.code
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <div className="text-left">
                <p className="font-medium text-gray-800">{language.name}</p>
                <p className="text-gray-600">{language.native}</p>
              </div>
              {lang === language.code && (
                <FiCheck className={`text-blue-600 ${isAnimating ? "animate-ping" : ""}`} />
              )}
            </button>
          ))}
        </div>

        <Link
          to="/mobile"
          className={`flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors ${
            isAnimating ? "opacity-80" : ""
          }`}
        >
          Continue <FiArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  );
}