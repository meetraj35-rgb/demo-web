import { createClient } from "@supabase/supabase-js";

const url = process.env.REACT_APP_SUPABASE_URL;

const key =
  process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  throw new Error("Set Supabase URL and Key in .env file");
}

// Main Authentication Client

export const supabase = createClient(url, key, {
  auth: {
    flowType: "pkce",
    detectSessionInUrl: true,
    persistSession: true,
    autoRefreshToken: true
  }
});

// Temporary Authentication Client
// Register and Forgot Password

export function createTemporaryAuth() {
  return createClient(url, key, {
    auth: {
      storageKey: "wealthify-temporary-auth",
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });
}