import React from "react";
import Hero from "../../components/About/Hero";
import OurStory from "../../components/About/OurStory";
import OurMission from "../../components/About/OurMission";
const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* HERO */}
      <Hero />

      <OurStory />

      {/* MISSION */}
      <OurMission />

      {/* VISION */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          To become the go-to platform for career guidance powered by AI across
          the world.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center py-16 px-6 bg-indigo-600 text-white">
        <h2 className="text-2xl font-bold mb-4">Be a part of AIvora 🚀</h2>
        <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default About;
