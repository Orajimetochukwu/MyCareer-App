/**
 * Environment variable validation.
 * Logs warnings on startup for missing optional config,
 * and throws hard errors for critically missing production config.
 */

interface EnvConfig {
    PORT: number;
    NODE_ENV: string;
    CLIENT_URL: string;
    SUPABASE_URL: string | undefined;
    SUPABASE_ANON_KEY: string | undefined;
    SUPABASE_SERVICE_ROLE_KEY: string | undefined;
    SMTP_HOST: string | undefined;
    SMTP_USER: string | undefined;
    SMTP_PASS: string | undefined;
    SMTP_PORT: number;
    SMTP_FROM: string;
}

export function validateEnv(): EnvConfig {
    const env = process.env;
    const isProduction = env.NODE_ENV === "production";

    // In production, Supabase keys are required
    if (isProduction) {
        if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
            throw new Error(
                "FATAL: SUPABASE_URL and SUPABASE_ANON_KEY are required in production. " +
                "Set them in server/.env"
            );
        }
        if (!env.SUPABASE_SERVICE_ROLE_KEY) {
            console.warn(
                "⚠️  SUPABASE_SERVICE_ROLE_KEY is missing. " +
                "Server-side admin operations (bypassing RLS) will fail."
            );
        }
    }

    // Warn about missing optional config in all modes
    if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
        console.warn(
            "⚠️  SUPABASE_URL or SUPABASE_ANON_KEY not set — running in demo mode."
        );
    }

    if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
        console.warn(
            "⚠️  SMTP credentials not configured — email notifications will be skipped."
        );
    }

    return {
        PORT: parseInt(env.PORT || "3000", 10),
        NODE_ENV: env.NODE_ENV || "development",
        CLIENT_URL: env.CLIENT_URL || "http://localhost:5173",
        SUPABASE_URL: env.SUPABASE_URL,
        SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY,
        SUPABASE_SERVICE_ROLE_KEY: env.SUPABASE_SERVICE_ROLE_KEY,
        SMTP_HOST: env.SMTP_HOST,
        SMTP_USER: env.SMTP_USER,
        SMTP_PASS: env.SMTP_PASS,
        SMTP_PORT: parseInt(env.SMTP_PORT || "587", 10),
        SMTP_FROM: env.SMTP_FROM || "MyCareer <noreply@mycareer.app>",
    };
}
