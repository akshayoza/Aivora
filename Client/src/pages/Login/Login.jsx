import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../../components/Input/InputField";
import { Link } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:9000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        console.log("User:", data.user);
        console.log("Session:", data.session);

        // 👉 store session (important for future)
        localStorage.setItem("token", data.session.access_token);

        navigate("/");
      }
    } catch (err) {
      setError("Something went wrong", err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-5"
      >
        <h1 className="text-3xl font-bold text-center underline">Login</h1>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <InputField
          label="Email"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition disabled:bg-gray-400"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <p>
          Don't have an account?{" "}
          <Link to="/signup" className="hover:underline text-blue-900">
            Sign Up
          </Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
