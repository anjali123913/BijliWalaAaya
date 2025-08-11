import { useState, useEffect } from "react";

export default function Slider({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  onChange,
  label = "",
  showInput = true,
  showTicks = false,
  disabled = false,
  className = "",
}) {
  const [value, setValue] = useState(defaultValue);
  const [isDragging, setIsDragging] = useState(false);

  // Update internal state if defaultValue changes
  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (e) => {
    const val = parseFloat(e.target.value);
    setValue(val);
    if (onChange) onChange(val);
  };

  const handleInputChange = (e) => {
    let val = parseFloat(e.target.value);
    // Ensure value stays within min/max bounds
    if (isNaN(val)) val = defaultValue;
    val = Math.min(max, Math.max(min, val));
    setValue(val);
    if (onChange) onChange(val);
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={`w-full space-y-3 ${className}`}>
      {label && (
        <div className="flex justify-between items-center">
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
          {showInput && (
            <input
              type="number"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={handleInputChange}
              className="w-20 px-2 py-1 border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              disabled={disabled}
            />
          )}
        </div>
      )}

      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`,
          }}
          disabled={disabled}
        />
        {showTicks && (
          <div className="flex justify-between px-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className="text-xs text-gray-500"
                style={{
                  left: `${(i * 25)}%`,
                  position: "absolute",
                  transform: "translateX(-50%)",
                }}
              >
                {Math.round(min + (max - min) * (i / 4))}
              </span>
            ))}
          </div>
        )}
      </div>

      {(!label || !showInput) && (
        <div
          className={`text-center text-sm font-medium ${
            isDragging ? "text-blue-600 scale-110" : "text-gray-700"
          } transition-all duration-150`}
        >
          {value}
        </div>
      )}
    </div>
  );
}