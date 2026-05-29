import { saveCategoryAction } from "@/app/studio/actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategories } from "@/lib/admin/data";

export default async function CategoriesPage() {
  await requireAdmin();
  const categories = await getAdminCategories();

  return (
    <AdminShell>
      <h1 className="text-3xl font-semibold text-white">Categories</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="overflow-hidden rounded-lg border border-line bg-panel">
          {categories.map((category) => (
            <div key={category.id} className="border-b border-line p-4">
              <p className="font-medium text-white">{category.slug}</p>
              <p className="mt-1 text-sm text-slate-400">
                {category.category_translations?.map((item: { locale: string; name: string }) => `${item.locale}: ${item.name}`).join(" / ") || "Seed placeholder"}
              </p>
            </div>
          ))}
          {!categories.length ? <p className="p-6 text-sm text-slate-400">No categories yet.</p> : null}
        </div>
        <form action={saveCategoryAction} className="rounded-lg border border-line bg-panel p-5">
          <h2 className="text-lg font-semibold text-white">Add category</h2>
          <div className="mt-5 grid gap-4">
            <Field label="Slug">
              <Input name="slug" required placeholder="security" />
            </Field>
            <Field label="Vietnamese name">
              <Input name="vi_name" required />
            </Field>
            <Field label="English name">
              <Input name="en_name" required />
            </Field>
            <Field label="Vietnamese description">
              <Textarea name="vi_description" className="min-h-20" />
            </Field>
            <Field label="English description">
              <Textarea name="en_description" className="min-h-20" />
            </Field>
            <Button>Add category</Button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
