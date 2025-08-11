import { useState } from "react";
import { Link } from "react-router-dom";

export default function UserDetails() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      setAddress(`Lat: ${latitude}, Lng: ${longitude}`);
    });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen px-6">
      <h1 className="text-2xl font-bold mb-4">User Details</h1>
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-3 w-full rounded-lg mb-4"
      />
      <textarea
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="border p-3 w-full rounded-lg mb-4"
      />
      <button
        onClick={fetchLocation}
        className="bg-green-600 text-white px-6 py-2 rounded-lg mb-4"
      >
        Use Current Location
      </button>
      <Link
        to="/home"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Continue
      </Link>
    </div>
  );
}
