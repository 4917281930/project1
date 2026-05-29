import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { demoCategories, demoTags } from "@/lib/demo-content";

export async function getAdminPosts() {
  if (!hasSupabaseEnv()) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, slug, status, updated_at, published_at, post_translations(title, locale)")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getAdminPost(id: string) {
  if (!hasSupabaseEnv()) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, post_translations(*), post_tags(tag_id)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function getAdminCategories() {
  if (!hasSupabaseEnv()) return demoCategories.map((item) => ({ ...item, category_translations: [] }));
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("categories").select("*, category_translations(*)").order("slug");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getAdminTags() {
  if (!hasSupabaseEnv()) return demoTags.map((item) => ({ ...item, tag_translations: [] }));
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("tags").select("*, tag_translations(*)").order("slug");
  if (error) throw new Error(error.message);
  return data ?? [];
}
