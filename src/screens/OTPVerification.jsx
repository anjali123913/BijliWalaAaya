import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function OTPVerification() {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  return (
    <div className="flex flex-col items-center justify-center h-screen px-6">
      <h1 className="text-2xl font-bold mb-4">Enter OTP</h1>
      <input
        type="text"
        placeholder="Enter 6-digit OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className="border p-3 w-full rounded-lg mb-4 text-center"
      />
      {timer > 0 ? (
        <p className="text-gray-600 mb-4">Resend in {timer}s</p>
      ) : (
        <button
          onClick={() => setTimer(30)}
          className="text-blue-600 underline mb-4"
        >
          Resend OTP
        </button>
      )}
      <Link
        to="/user-details"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Verify
      </Link>
    </div>
  );
}
