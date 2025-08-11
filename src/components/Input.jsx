import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      type = "text",
      placeholder = "",
      value,
      onChange,
      className = "",
      label = "",
      error = "",
      disabled = false,
      required = false,
      icon = null,
      onBlur,
      onFocus,
      autoComplete = "off",
      wrapperClassName = "",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "border rounded-lg p-3 w-full focus:outline-none transition duration-200";
    const stateStyles = disabled
      ? "bg-gray-100 cursor-not-allowed border-gray-200 text-gray-500"
      : error
      ? "border-red-500 focus:ring-2 focus:ring-red-200 bg-red-50"
      : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

    return (
      <div className={`space-y-1 ${wrapperClassName}`}>
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            disabled={disabled}
            autoComplete={autoComplete}
            className={`${baseStyles} ${stateStyles} ${
              icon ? "pl-10" : ""
            } ${className}`}
            {...props}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;