import React from "react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import InputField from "../../components/Input/InputField";
import { Link } from "react-router-dom";
import LoginBg from "../../assets/Login/LoginBg.png";
import HomeLogo from "../../assets/Logo/NavLogo3.png";
import { useAuth } from "../../context/AuthContext";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { checkAuth, user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const toastId = toast.loading("Logging in...");

    try {
      const res = await fetch("http://localhost:9000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.error) {
        toast.error(data.error, { id: toastId });
      } else {
        toast.success("Login successful ", { id: toastId });
        await checkAuth();
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (err) {
      toast.error("Something went wrong", { id: toastId });
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="h-[calc(100vh-4.1rem)] flex items-center justify-center bg-gray-100 font-poppins px-4">
      {/* MAIN CARD */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          {/* LOGO */}
          <div className="mb-6">
            <img src={HomeLogo} alt="logo" className="h-14" />
          </div>

          {/* TITLE */}
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Welcome Back!
          </h1>

          <p className="text-gray-500 mb-6 text-lg">Sign in to your account</p>

          {error && <p className="text-red-500 mb-3">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <InputField
              label="Email Address"
              type="email"
              id="userEmail"
              placeholder="Email Address"
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Password"
              type="password"
              id="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* FORGOT */}
            <div className="text-right text-sm">
              <span className="text-blue-600 cursor-pointer hover:underline">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition"
            >
              {loading ? "Logging in..." : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-600">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-blue-600 hover:underline">
                Sign Up
              </Link>
            </p>
          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hidden lg:block w-1/2 relative">
          <img
            src={LoginBg}
            alt="login visual"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}

export default Login;
