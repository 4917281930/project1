import { unstable_noStore as noStore } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminUser() {
  noStore();
  if (!hasSupabaseEnv()) return null;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase.from("admin_profiles").select("id, display_name, role").eq("id", user.id).maybeSingle();
  return profile ? { user, profile } : null;
}

export async function requireAdmin() {
  const admin = await getAdminUser();
  if (!admin) redirect("/studio/login");
  return admin;
}
