import { supabase } from "../config/supabaseClient.js";
import jwt from "jsonwebtoken";
export const signup = async (req, res) => {
  const { email, password, username } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  const { error: dbError } = await supabase.from("profiles").insert([
    {
      id: data.user.id,
      email,
      username,
      password,
    },
  ]);

  if (dbError) return res.status(400).json({ error: dbError.message });

  res.json({ message: "User created successfully" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return res.status(400).json({
      error: "Invalid email or password",
    });
  }
  const token = jwt.sign(
    {
      id: data.user.id,
      email: data.user.email,
      username: data.user.user_metadata?.username || "User",
    },
    "SECRET_KEY",
    { expiresIn: "1d" },
  );
  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.json({
    message: "Login successful",
    user: data.user,
  });
};

export const getMe = async (req, res) => {
  const token = req.cookies?.token;

  // ❌ No token
  if (!token) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    // ✅ Verify token
    const decoded = jwt.verify(token, "SECRET_KEY");

    // ✅ Fetch latest user data from DB
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("id, email, username")
      .eq("id", decoded.id)
      .single();

    if (error || !profile) {
      return res.status(404).json({ error: "User not found" });
    }

    // ✅ Send clean user data
    res.json({
      user: profile,
    });
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};
export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  res.json({ message: "Logged out successfully" });
};
