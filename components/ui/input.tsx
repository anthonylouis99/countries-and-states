import React from "react";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export default function Input({
  label,
  error,
  className = "",
  containerClassName = "",
  ...props
}: InputProps) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {/* Label */}
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Input */}
      <input
        className={`
          w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm
          outline-none transition
          focus:border-black focus:ring-1 focus:ring-black
          disabled:cursor-not-allowed disabled:opacity-50
          ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
          ${className}
        `}
        {...props}
      />

      {/* Error */}
      {error && (
        <p className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}