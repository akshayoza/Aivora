import React from "react";
import { FiUploadCloud } from "react-icons/fi";

function Home() {
  return (
    <div className="font-poppins">
      {/* 🔥 HERO SECTION */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-blue-50 via-white to-purple-50">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          From Resume to Right Role 🚀
        </h1>

        <p className="text-gray-600 text-lg mb-6">
          Upload your resume and get AI-powered job suggestions and improvements
          instantly.
        </p>

        <div className="flex justify-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full shadow-md hover:scale-105 transition">
            <FiUploadCloud />
            Upload Resume
          </button>

          <button className="px-6 py-3 border rounded-full hover:bg-gray-100 transition">
            Try Demo
          </button>
        </div>
      </section>

      {/* 🔥 HOW IT WORKS */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-10">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {["Upload Your Resume", "AI Analyzes Skills", "Get Job Matches"].map(
            (step, i) => (
              <div
                key={i}
                className="p-6 border rounded-xl shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-xl font-medium mb-2">Step {i + 1}</h3>
                <p className="text-gray-600">{step}</p>
              </div>
            ),
          )}
        </div>
      </section>

      {/* 🔥 FEATURES */}
      <section className="py-16 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl font-semibold mb-10">Features</h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            "Smart Job Matching",
            "Resume Improvement",
            "AI Skill Analysis",
            "Instant Results",
          ].map((feature, i) => (
            <div
              key={i}
              className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <p className="font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔥 CTA */}
      <section className="py-20 text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to find your perfect job?
        </h2>

        <button className="mt-4 px-8 py-3 bg-white text-blue-600 rounded-full font-medium hover:scale-105 transition">
          Upload Resume 🚀
        </button>
      </section>
    </div>
  );
}

export default Home;
