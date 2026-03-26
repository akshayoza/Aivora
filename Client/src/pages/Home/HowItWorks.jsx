import React from "react";
import { FaUpload, FaRobot, FaChartLine } from "react-icons/fa";
import HowItWorksCard from "./HowItWorksCard";

function HowItWorks() {
  const data = [
    {
      icon: FaUpload,
      title: "Upload Resume",
      description: "Upload your resume quickly and easily.",
    },
    {
      icon: FaRobot,
      title: "AI Analysis",
      description: "AI scans your skills and experience.",
    },
    {
      icon: FaChartLine,
      title: "Get Results",
      description: "Receive job suggestions and improvements.",
    },
  ];

  return (
    <section className="py-16 font-poppins text-gray-800">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-10">
          How It Works
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((item, index) => (
            <HowItWorksCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
