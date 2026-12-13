import { createClient } from "@supabase/supabase-js";
import { env } from "../config/env.js";
import { prisma } from "../db/prisma.js";

async function main() {
  const [, , email, password, name = "CargoMax Admin", username = "admin"] =
    process.argv;

  if (!email || !password) {
    console.error(
      "Usage: npm run seed:admin -- <email> <password> [name] [username]"
    );
    process.exit(1);
  }

  if (!env.SUPABASE_SECRET_KEY) {
    console.error("SUPABASE_SECRET_KEY is required in .env");
    process.exit(1);
  }

  const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name, username },
  });

  if (error || !created.user) {
    console.error("Failed to create Supabase auth user:", error?.message);
    process.exit(1);
  }

  try {
    const user = await prisma.public_users.create({
      data: {
        id: created.user.id,
        name,
        username,
        role: "ADMIN",
        is_active: true,
      },
    });
    console.log("Created ADMIN user:", user);
  } catch (err) {
    await supabaseAdmin.auth.admin.deleteUser(created.user.id);
    console.error("Failed to insert public.users row:", err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
