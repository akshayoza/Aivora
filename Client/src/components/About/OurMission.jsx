import React from "react";
import MissionImg from "../../assets/About/OurMission.png";

const OurMission = () => {
  return (
    <section className="w-full bg-gray-50 py-28 px-6 md:px-16">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12 grid md:grid-cols-2 gap-20 items-center">
        {/* LEFT SIDE - TEXT */}
        <div className="max-w-xl">
          {/* BADGE */}
          <span className="inline-block px-4 py-1 text-lg font-medium bg-indigo-100 text-indigo-600 rounded-full">
            Our Mission
          </span>

          {/* HEADING */}
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
            Empowering Careers with{" "}
            <span className="text-indigo-600">AI Intelligence</span>
          </h2>

          {/* TEXT */}
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Our mission is to simplify career decisions using intelligent AI. We
            aim to help individuals understand their true potential and guide
            them toward opportunities that match their skills.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            By combining technology with insights, we make career growth more
            accessible, data-driven, and effective for everyone.
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="relative">
          <img
            src={MissionImg}
            alt="Our Mission"
            className="w-full rounded-3xl shadow-xl object-cover"
          />

          {/* Glow effect */}
          <div className="absolute -z-10 -top-10 -right-10 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-30"></div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
