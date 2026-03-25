import React from "react";

function InputField({ label, type, id, placeholder, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="block text-lg mb-1">
        {label}
      </label>

      <input
        type={type}
        id={id}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full p-2 border-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
      />
    </div>
  );
}

export default InputField;
