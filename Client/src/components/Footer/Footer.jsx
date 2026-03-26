import React from "react";
import NavLogo from "../../assets/Logo/NavLogo3.png";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className=" border-t font-poppins text-gray-700">
      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-20 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        {/* LOGO */}
        <div className="space-y-4 text-center sm:text-left">
          <img src={NavLogo} alt="AIvora" className="h-14 mx-auto sm:mx-0" />
          <p className="text-sm sm:text-base opacity-70 max-w-xs mx-auto sm:mx-0">
            AI-powered platform to analyze resumes and suggest the best career
            paths.
          </p>
        </div>

        {/* LINKS */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold mb-4 text-lg sm:text-xl lg:text-2xl">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm sm:text-base lg:text-lg">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <li key={item} className="cursor-pointer">
                <span className="relative inline-block group">
                  <span className="group-hover:text-blue-600 transition">
                    {item}
                  </span>

                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* FEATURES */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold mb-4 text-lg sm:text-xl lg:text-2xl">
            Features
          </h3>
          <ul className="space-y-2 text-sm sm:text-base lg:text-lg">
            {["Resume Analysis", "Job Suggestions", "Skill Insights"].map(
              (item) => (
                <li key={item} className="cursor-pointer">
                  <span className="relative inline-block group">
                    <span className="group-hover:text-blue-600 transition">
                      {item}
                    </span>

                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold mb-4 text-lg sm:text-xl lg:text-2xl">
            Connect
          </h3>

          <div className="flex justify-center sm:justify-start gap-4">
            <a
              href="#"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border hover:bg-gray-100 hover:scale-110 transition"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="#"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border hover:bg-blue-50 hover:text-blue-600 hover:scale-110 transition"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="#"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white border hover:bg-pink-50 hover:text-pink-500 hover:scale-110 transition"
            >
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="max-w-7xl mx-auto border-t"></div>

      {/* BOTTOM */}
      <div className="text-center text-sm sm:text-base lg:text-lg text-gray-500 py-4 sm:py-6">
        © {new Date().getFullYear()} AIvora. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
