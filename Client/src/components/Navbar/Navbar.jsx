import React, { useState } from "react";
import NavLogo from "../../assets/Logo/NavLogo3.png";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 font-poppins">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-12 flex items-center justify-start gap-20 h-16">
        {/* LOGO */}
        <div className="flex items-center">
          <img src={NavLogo} className="h-12 w-auto object-contain" />
        </div>

        {/* CENTER */}
        <div className="hidden lg:flex items-center gap-6 w-[55%]">
          {/* LINKS */}
          <div className="flex gap-6 text-gray-700 font-medium xl:text-xl sm:text-lg text-sm">
            {navItems.map((item) => (
              <Link
                to={item.path}
                key={item.name}
                className="relative group cursor-pointer transition"
              >
                <span className="group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-500 group-hover:bg-clip-text group-hover:text-transparent">
                  {item.name}
                </span>

                {/* underline */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:flex items-center gap-3 ml-auto">
          {!user ? (
            <>
              <Link
                to="/login"
                className="px-4 py-1.5 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-50 transition-all duration-200 hover:scale-105"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:opacity-90 transition-all duration-200 hover:scale-105 shadow-md"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-700 font-medium text-xl">
                Hello, <span className="text-blue-600">{user.username}</span>
              </span>

              <button
                onClick={logout}
                className="px-4 py-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all duration-200 hover:scale-105"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* MOBILE BUTTON */}
        <div className="lg:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
