import React from "react";
import AboutBg from "../../assets/About/AboutBg.png";
function Hero() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-[1400px] mx-auto  px-4 lg:px-12 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* LEFT CONTENT */}
        <div className="md:w-1/2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Building the Future of{" "}
            <span className="text-indigo-600">Career Growth</span> with AI
          </h1>

          <p className="mt-6 text-lg opacity-70 leading-relaxed">
            AIvora helps individuals understand their potential, improve their
            resumes, and discover the right career path using intelligent
            AI-driven insights.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-700 transition">
              Get Started
            </button>

            <button
              onClick={() => {
                document
                  .getElementById("our-story")
                  .scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-gray-300 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2">
          <div className="relative">
            <img
              src={AboutBg}
              alt="AI Career Platform"
              className="w-full rounded-2xl shadow-lg"
            />

            {/* subtle glow effect */}
            <div className="absolute -z-10 top-10 left-10 w-72 h-72 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
