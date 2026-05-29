"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { postFormSchema, taxonomySchema } from "@/lib/admin/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function values(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/studio/login?error=1");
  redirect("/studio");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/studio/login");
}

export async function savePostAction(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = postFormSchema.safeParse({
    ...values(formData),
    tags: formData.getAll("tags").map(String)
  });
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid post data.");

  const input = parsed.data;
  const supabase = await createSupabaseServerClient();
  const now = new Date().toISOString();
  const payload = {
    slug: input.slug,
    status: input.status,
    cover_image_url: input.cover_image_url || null,
    category_id: input.category_id || null,
    author_id: admin.user.id,
    updated_at: now,
    published_at: input.status === "published" ? now : null
  };

  const { data: post, error: postError } = input.id
    ? await supabase.from("posts").update(payload).eq("id", input.id).select("id").single()
    : await supabase.from("posts").insert(payload).select("id").single();

  if (postError) throw new Error(postError.message);

  const translations = [
    {
      post_id: post.id,
      locale: "vi" as const,
      title: input.vi_title,
      excerpt: input.vi_excerpt || null,
      content: input.vi_content,
      seo_title: input.vi_seo_title || null,
      seo_description: input.vi_seo_description || null
    },
    {
      post_id: post.id,
      locale: "en" as const,
      title: input.en_title,
      excerpt: input.en_excerpt || null,
      content: input.en_content,
      seo_title: input.en_seo_title || null,
      seo_description: input.en_seo_description || null
    }
  ];

  const { error: translationError } = await supabase.from("post_translations").upsert(translations, { onConflict: "post_id,locale" });
  if (translationError) throw new Error(translationError.message);

  await supabase.from("post_tags").delete().eq("post_id", post.id);
  if (input.tags.length) {
    const { error: tagError } = await supabase.from("post_tags").insert(input.tags.map((tag_id) => ({ post_id: post.id, tag_id })));
    if (tagError) throw new Error(tagError.message);
  }

  revalidatePath("/");
  redirect(`/studio/posts/${post.id}`);
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  redirect("/studio/posts");
}

export async function saveCategoryAction(formData: FormData) {
  await requireAdmin();
  const parsed = taxonomySchema.safeParse(values(formData));
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid category.");
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("categories").insert({ slug: parsed.data.slug }).select("id").single();
  if (error) throw new Error(error.message);
  const { error: tError } = await supabase.from("category_translations").insert([
    { category_id: data.id, locale: "vi", name: parsed.data.vi_name, description: parsed.data.vi_description || null },
    { category_id: data.id, locale: "en", name: parsed.data.en_name, description: parsed.data.en_description || null }
  ]);
  if (tError) throw new Error(tError.message);
  revalidatePath("/");
}

export async function saveTagAction(formData: FormData) {
  await requireAdmin();
  const parsed = taxonomySchema.pick({ slug: true, vi_name: true, en_name: true }).safeParse(values(formData));
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid tag.");
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("tags").insert({ slug: parsed.data.slug }).select("id").single();
  if (error) throw new Error(error.message);
  const { error: tError } = await supabase.from("tag_translations").insert([
    { tag_id: data.id, locale: "vi", name: parsed.data.vi_name },
    { tag_id: data.id, locale: "en", name: parsed.data.en_name }
  ]);
  if (tError) throw new Error(tError.message);
  revalidatePath("/");
}
