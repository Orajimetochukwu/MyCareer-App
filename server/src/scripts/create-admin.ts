import * as readline from "readline";
import * as dotenv from "dotenv";
import * as path from "path";

// Load environment variables (fallback logic to ensure we find .env)
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
dotenv.config();

import { supabaseAdmin, isSupabaseConfigured } from "../lib/supabase.client";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const question = (query: string): Promise<string> =>
    new Promise((resolve) => rl.question(query, resolve));

async function main() {
    console.log("=====================================");
    console.log("    MyCareer Admin Creation Tool     ");
    console.log("=====================================\n");

    if (!isSupabaseConfigured()) {
        console.warn("⚠️  WARNING: Supabase is not configured.");
        console.warn("   In Demo Mode, you can log in as admin simply by including 'admin' in your email.");
        console.warn("   This script creates REAL accounts in the Supabase database.\n");
    }

    const email = await question("Admin Email (e.g., admin@aun.edu.ng): ");
    if (!email) {
        console.error("Email is required!");
        process.exit(1);
    }

    const password = await question("Admin Password (min 6 chars): ");
    if (!password || password.length < 6) {
        console.error("Password must be at least 6 characters.");
        process.exit(1);
    }

    const fullName = await question("Admin Full Name (e.g., System Admin): ");

    console.log("\nCreating administrative user in Supabase auth...");

    // 1. Create auth user
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
    });

    if (authError || !authData.user) {
        console.error("❌ Failed to create auth user:", authError?.message);
        process.exit(1);
    }

    console.log("✅ Auth user created. Creating user profile...");

    // 2. Create users table record
    const { error: profileError } = await supabaseAdmin
        .from("users")
        .insert({
            id: authData.user.id,
            email,
            full_name: fullName || "System Admin",
            role: "admin",
        });

    if (profileError) {
        console.error("❌ Failed to create user profile:", profileError.message);
        console.log("Rolling back auth user creation...");
        await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
        process.exit(1);
    }

    console.log(`\n🎉 Success! Admin user '${email}' created successfully.`);
    console.log("You can now log into the MyCareer admin portal.");
    process.exit(0);
}

main().catch((err) => {
    console.error("Unexpected error:", err);
    process.exit(1);
});
