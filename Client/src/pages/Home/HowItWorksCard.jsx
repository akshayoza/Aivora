import React from "react";

function HowItWorksCard({ icon: Icon, title, description }) {
  return (
    <div className="p-6 border rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-300 bg-white">
      <Icon className="text-3xl text-blue-600 mx-auto mb-3" />

      <h3 className="font-medium text-lg lg:text-xl">{title}</h3>

      <p className="text-sm lg:text-base opacity-70 mt-2">{description}</p>
    </div>
  );
}

export default HowItWorksCard;
