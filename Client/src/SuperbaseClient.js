import { createClient } from "@supabase/supabase-js";

const superbaseURL = import.meta.env.VITE_SUPERBASE_URL;
const superbaseAnoneKey = import.meta.env.VITE_SUPERBASE_ANON_KEY;

export const supabase = createClient(superbaseURL, superbaseAnoneKey);
