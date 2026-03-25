import { supabase } from "../config/supabaseClient.js";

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

  res.json({
    message: "Login successful",
    user: data.user,
    session: data.session,
  });
};
