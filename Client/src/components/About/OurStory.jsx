import React from "react";
import OurStoryBg from "../../assets/About/OurStory.png";

const OurStory = () => {
  return (
    <section id="our-story" className="w-full bg-white py-28 px-6 md:px-16">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12  grid md:grid-cols-2 gap-20 items-center">
        {/* IMAGE FIRST (LEFT SIDE) */}
        <div className="relative order-1 md:order-1">
          <div className="relative">
            <img
              src={OurStoryBg}
              alt="Our Story"
              className="w-full rounded-3xl shadow-xl object-cover"
            />

            {/* Glow effect */}
            <div className="absolute -z-10 -bottom-10 -left-10 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>

        {/* TEXT SIDE (RIGHT SIDE) */}
        <div className="max-w-xl order-2 md:order-2">
          {/* SMALL BADGE */}
          <span className="inline-block px-4 py-1 text-lg font-medium bg-indigo-100 text-indigo-600 rounded-full">
            Our Story
          </span>

          {/* HEADING */}
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
            Why We Built <span className="text-indigo-600">AIvora</span>
          </h2>

          {/* PARAGRAPHS */}
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Choosing the right career path is still one of the most confusing
            challenges for students and professionals. Many people apply for
            jobs without truly understanding their strengths or where they fit
            best.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            We saw this problem and built AIvora a platform that uses AI to
            analyze resumes, identify strengths, and guide users toward better
            career opportunities.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Our mission is simple: make career decisions smarter, faster, and
            more data-driven for everyone.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
