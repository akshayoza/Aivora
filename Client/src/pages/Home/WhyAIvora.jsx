import React from "react";
import { FaBullseye, FaFileAlt, FaChartBar } from "react-icons/fa";
import FeatureCard from "./FeatureCard";

function WhyAIvora() {
  const features = [
    {
      icon: FaBullseye,
      title: "Smart Role Matching",
      description: "AI suggests the best job roles based on your skills.",
    },
    {
      icon: FaFileAlt,
      title: "Resume Feedback",
      description: "Get instant suggestions to improve your resume.",
    },
    {
      icon: FaChartBar,
      title: "Skill Gap Analysis",
      description: "Identify missing skills to boost your career.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 font-poppins text-gray-800">
      <div className="max-w-[1400px] mx-auto  px-4 lg:px-12 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-12">
          Why AIvora?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <FeatureCard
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

export default WhyAIvora;
