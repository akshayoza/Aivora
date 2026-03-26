import InputField from "../../components/Input/InputField";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { UserAuth } from "../../Context/AuthContext";
import RegisterBg from "../../assets/Signup/SignUpBg.png";

import HomeLogo from "../../assets/Logo/NavLogo3.png";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

function SignUp() {
  // const { session, signUpUser } = UserAuth();
  // console.log(session);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);
  // console.log(email);
  // console.log(password);
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:9000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, username }),
      });

      const data = await res.json();

      if (data.error) {
        toast.error(data.error);
      } else {
        toast.success("Account created successfully");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (err) {
      setError("Something went wrong ", err);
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
            Create Account
          </h1>

          <p className="text-gray-500 mb-6 text-lg">
            Sign up to get started with AIvora
          </p>

          {error && <p className="text-red-500 mb-3">{error}</p>}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              label="Username"
              type="text"
              id="userName"
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <InputField
              label="Email Address"
              type="email"
              id="userEmail"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputField
              label="Password"
              type="password"
              id="password"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <InputField
              label="Confirm Password"
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition disabled:bg-gray-400"
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>

            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Sign In
              </Link>
            </p>
          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hidden lg:block w-1/2 relative">
          <img
            src={RegisterBg}
            alt="signup visual"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Optional overlay for premium look */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/30"></div>
        </div>
      </div>
    </main>
  );
}

export default SignUp;
