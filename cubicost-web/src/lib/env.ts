import "server-only";
import { z } from "zod";

const dataSourceEnum = z.enum(["mock", "db"]);

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATA_SOURCE: dataSourceEnum.default("mock"),
  DATA_SOURCE_SETTINGS: dataSourceEnum.optional(),
  DATA_SOURCE_LEADS: dataSourceEnum.optional(),
  DATA_SOURCE_CONTENT: dataSourceEnum.optional(),
  NEXT_PUBLIC_SITE_URL: z.string().default("http://localhost:3032"),
  LEGACY_HTML_PATH: z.string().default("../Cubicost public.html"),
  SUPABASE_URL: z.string().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_DB_SCHEMA: z.string().default("cubicost_web"),
  SUPABASE_STORAGE_BUCKET: z.string().default("cubicost-media"),
  DATABASE_URL: z.string().optional(),
  ADMIN_SESSION_SECRET: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().optional(),
  SMTP_SECURE: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().optional(),
  SMTP_FROM_NAME: z.string().optional(),
  LEAD_NOTIFICATION_EMAIL: z.string().optional(),
  NEXT_PUBLIC_RECAPTCHA_SITE_KEY: z.string().optional(),
  RECAPTCHA_SECRET_KEY: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(raw: NodeJS.ProcessEnv = process.env): ServerEnv {
  const parsed = serverEnvSchema.parse(raw);

  if (parsed.NODE_ENV === "production" && parsed.DATA_SOURCE === "db") {
    const hasPgUrl = Boolean(parsed.DATABASE_URL && parsed.DATABASE_URL.trim().length > 0);
    const hasSupabase = Boolean(parsed.SUPABASE_URL && parsed.SUPABASE_SERVICE_ROLE_KEY);
    if (!hasPgUrl && !hasSupabase) {
      throw new Error(
        "[CIC Cubicost Env Guard] Missing DATABASE_URL or SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY when DATA_SOURCE=db in production.",
      );
    }
    if (!parsed.ADMIN_SESSION_SECRET || parsed.ADMIN_SESSION_SECRET.length < 32) {
      throw new Error(
        "[CIC Cubicost Env Guard] ADMIN_SESSION_SECRET must be >= 32 characters in production.",
      );
    }
  }

  return parsed;
}

export const env = parseServerEnv();
