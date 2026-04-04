import heroImg from "../../assets/home/HomeBg.png";
import HowItWorks from "./HowItWorks";
import WhyAIvora from "./WhyAIvora";
import Footer from "../../components/Footer/Footer";
import { useState } from "react";
import axios from "axios";
function Home() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "http://localhost:9000/api/upload",
        formData,
      );
      // console.log(res.data);
      setResult(res.data.analysis);
    } catch (err) {
      console.error(err);
    }
  };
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
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
                className="border p-2 rounded"
              />

              <button
                onClick={handleUpload}
                className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
              >
                Upload Resume
              </button>

              <button className="px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>
            <button className="px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              Learn More
            </button>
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

      <WhyAIvora />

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
      {result && (
        <section className="py-16 bg-gray-100">
          <div className="max-w-6xl mx-auto px-4 space-y-6">
            {/* SCORE */}
            <div className="p-6 bg-blue-50 rounded-xl text-center">
              <h2 className="text-2xl font-bold">
                Resume Score: {result.score}/100
              </h2>
            </div>

            {/* SKILLS */}
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="font-semibold mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {result.skills?.map((s, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-100 rounded-full text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* SUGGESTIONS */}
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="font-semibold mb-3">Suggestions</h3>
              <ul className="list-disc pl-5">
                {result.suggestions?.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* JOB ROLES */}
            <div className="p-6 bg-white shadow rounded-xl">
              <h3 className="font-semibold mb-3">Best Job Roles</h3>
              <ul>
                {result.job_roles?.map((j, i) => (
                  <li key={i}>🚀 {j}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}

export default Home;
