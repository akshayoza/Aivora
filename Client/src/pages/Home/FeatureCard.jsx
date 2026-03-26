import React from "react";

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="group relative p-6 bg-white border rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
        <Icon size={22} />
      </div>

      <h3 className="font-semibold text-lg">{title}</h3>

      <p className="text-sm text-gray-500 mt-2">{description}</p>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-500/10 to-purple-500/10 transition pointer-events-none"></div>
    </div>
  );
}

export default FeatureCard;
