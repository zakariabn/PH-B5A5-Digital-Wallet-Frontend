import { z } from "zod";

const EnvSchema = z.object({
  VITE_API_URL: z.string(),
  VITE_NODE_ENV: z.enum(["development", "production", "test"]),

  // optional environment variable
  VITE_APP_NAME: z.string().default("Digital Wallet").optional(),
  MODE: z.string().optional(), // vite always sets this
});

const parsed = EnvSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error(
    "❌ Invalid or missing environment variables:",
    parsed.error.flatten().fieldErrors
  );
  throw new Error("Environment validation failed. Check your .env file.");
}

export const envVar = parsed.data;
