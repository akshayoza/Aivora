import React from "react";
import { Link } from "react-router-dom";

function Button({ text, to }) {
  return (
    <Link to={to}>
      <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
        {text}
      </button>
    </Link>
  );
}

export default Button;
