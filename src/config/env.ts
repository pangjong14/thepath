/**
 * Centralised, typed access to environment variables.
 *
 * Never call `import.meta.env` directly from feature code — import `env`
 * from here instead, so a missing variable fails fast at startup with a
 * clear message rather than surfacing as a confusing runtime error deep
 * inside a service call.
 */

function readEnv(key: string, required = true): string {
  const value = import.meta.env[key] as string | undefined;
  if (required && (!value || value.length === 0)) {
    throw new Error(
      `Missing required environment variable "${key}". Copy .env.example to .env.local and fill it in.`
    );
  }
  return value ?? "";
}

export const env = {
  supabaseUrl: readEnv("VITE_SUPABASE_URL", false),
  supabaseAnonKey: readEnv("VITE_SUPABASE_ANON_KEY", false),
  appEnv: (import.meta.env.MODE ?? "development") as "development" | "production" | "test",
  siteUrl: readEnv("VITE_SITE_URL", false) || "http://localhost:5173",
} as const;
