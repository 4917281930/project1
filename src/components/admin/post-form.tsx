import { savePostAction, deletePostAction } from "@/app/studio/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";

type Translation = { locale: "vi" | "en"; title: string; excerpt: string | null; content: string; seo_title: string | null; seo_description: string | null };

export function PostForm({
  post,
  categories,
  tags
}: {
  post?: {
    id: string;
    slug: string;
    status: "draft" | "published";
    cover_image_url: string | null;
    category_id: string | null;
    post_translations: Translation[];
    post_tags: { tag_id: string }[];
  } | null;
  categories: { id: string; slug: string; category_translations?: { locale: string; name: string }[] }[];
  tags: { id: string; slug: string; tag_translations?: { locale: string; name: string }[] }[];
}) {
  const vi = post?.post_translations.find((item) => item.locale === "vi");
  const en = post?.post_translations.find((item) => item.locale === "en");
  const selectedTags = new Set(post?.post_tags.map((item) => item.tag_id) ?? []);

  return (
    <form action={savePostAction} className="grid gap-6">
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <section className="rounded-lg border border-line bg-panel p-5">
        <h2 className="text-lg font-semibold text-white">Publishing</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Slug">
            <Input name="slug" defaultValue={post?.slug} placeholder="wallet-security-checklist" required />
          </Field>
          <Field label="Status">
            <Select name="status" defaultValue={post?.status ?? "draft"}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </Select>
          </Field>
          <Field label="Cover image URL">
            <Input name="cover_image_url" defaultValue={post?.cover_image_url ?? ""} placeholder="https://..." />
          </Field>
          <Field label="Category">
            <Select name="category_id" defaultValue={post?.category_id ?? ""}>
              <option value="">No category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.category_translations?.find((item) => item.locale === "en")?.name ?? category.slug}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium text-slate-200">Tags</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <label key={tag.id} className="focus-within:outline-cyan rounded-full border border-line px-3 py-1.5 text-sm text-slate-300">
                <input className="mr-2" type="checkbox" name="tags" value={tag.id} defaultChecked={selectedTags.has(tag.id)} />
                {tag.tag_translations?.find((item) => item.locale === "en")?.name ?? tag.slug}
              </label>
            ))}
          </div>
        </div>
      </section>

      {(["vi", "en"] as const).map((locale) => {
        const data = locale === "vi" ? vi : en;
        return (
          <section key={locale} className="rounded-lg border border-line bg-panel p-5">
            <h2 className="text-lg font-semibold text-white">{locale.toUpperCase()} content</h2>
            <div className="mt-5 grid gap-4">
              <Field label="Title">
                <Input name={`${locale}_title`} defaultValue={data?.title ?? ""} required />
              </Field>
              <Field label="Excerpt">
                <Textarea name={`${locale}_excerpt`} defaultValue={data?.excerpt ?? ""} className="min-h-20" />
              </Field>
              <Field label="Content">
                <Textarea name={`${locale}_content`} defaultValue={data?.content ?? ""} className="min-h-72 font-mono" required />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="SEO title">
                  <Input name={`${locale}_seo_title`} defaultValue={data?.seo_title ?? ""} />
                </Field>
                <Field label="SEO description">
                  <Input name={`${locale}_seo_description`} defaultValue={data?.seo_description ?? ""} />
                </Field>
              </div>
            </div>
          </section>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-3">
          <Button>Save post</Button>
          <ButtonLink href="/studio/posts" variant="secondary">
            Cancel
          </ButtonLink>
        </div>
      </div>
    </form>
  );
}

export function DeletePostForm({ id }: { id: string }) {
  return (
    <form action={deletePostAction}>
      <input type="hidden" name="id" value={id} />
      <Button variant="danger">Delete post</Button>
    </form>
  );
}
