import React from "react";
import heroImg from "../../assets/home/HomeBg.png";
import HowItWorks from "./HowItWorks";
import WhyAIvora from "./WhyAIvora";
import Footer from "../../components/Footer/Footer";
function Home() {
  return (
    <div className="font-poppins text-gray-800">
      {/* HERO */}
      <section className="bg-gray-50 pt-24 pb-16">
        <div className="max-w-[1400px] mx-auto  px-4 lg:px-12 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight">
              Get AI-Powered <br />
              <span className="text-blue-600">Job Suggestions</span>
            </h1>

            <p className="text-base sm:text-lg max-w-md mx-auto lg:mx-0 opacity-70">
              Upload your resume and get smart role suggestions and improvements
              instantly with AIvora.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                Upload Resume
              </button>

              <button className="px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-center">
            <img
              src={heroImg}
              alt="AIvora"
              className="w-full max-w-xl lg:max-w-2xl rounded-xl"
            />
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* FEATURES */}
      <WhyAIvora />
      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
            Ready to Improve Your Resume?
          </h2>

          <p className="text-gray-600 mb-6">
            Start using AIvora and get better job opportunities.
          </p>

          <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Home;
