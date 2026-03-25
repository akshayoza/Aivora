import InputField from "../../components/Input/InputField";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { UserAuth } from "../../Context/AuthContext";

function SignUp() {
  // const { session, signUpUser } = UserAuth();
  // console.log(session);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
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
        setError(data.error);
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Something went wrong ", err);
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
        <h1 className="text-3xl font-bold text-center underline">SignUp</h1>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <InputField
          label="Username"
          type="text"
          id="userName"
          placeholder="Enter your username"
          onChange={(e) => setUsername(e.target.value)}
        />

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

        <InputField
          label="Confirm Password"
          type="password"
          id="confirmPassword"
          placeholder="Confirm your password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition disabled:bg-gray-400"
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <p>
          Already Have An Account!!!{" "}
          <Link to="/login" className="hover:underline text-blue-900">
            Sign In
          </Link>
        </p>
      </form>
    </main>
  );
}

export default SignUp;
