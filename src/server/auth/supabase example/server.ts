import { createServerClient as createSSRClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { Database } from "./types";
import { getCookies, setCookie } from "@tanstack/react-start/server";

const url = process.env.VITE_SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;

function assertConfig(): { url: string; anonKey: string } {
  if (!url || !anonKey) {
    throw new Error(
      "Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. " +
        "Copy web/.env.example to web/.env.local and start Supabase (supabase start).",
    );
  }
  return { url, anonKey };
}

/**
 * Server-side Supabase client for use in Server Components, Route Handlers and
 * Server Actions. Reads/writes the auth session cookie via @supabase/ssr so
 * RLS is enforced against the authenticated user.
 */
export async function createServerClient() {
  const { url, anonKey } = assertConfig();

  return createSSRClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return Object.entries(getCookies()).map(([name, value]) => ({
          name,
          value,
        }));
      },
      setAll(cookies) {
        cookies.forEach((cookie) => {
          setCookie(cookie.name, cookie.value);
        });
      },
    },
  });
}