import { redirect } from "next/navigation";
import { signInAction } from "@/app/studio/actions";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { getAdminUser } from "@/lib/admin/auth";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const admin = await getAdminUser();
  if (admin) redirect("/studio");

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="w-full max-w-md rounded-lg border border-line bg-panel p-6 shadow-soft">
        <h1 className="text-2xl font-semibold text-white">Studio login</h1>
        <p className="mt-2 text-sm text-slate-400">Sign in with a Supabase Auth user that exists in `admin_profiles`.</p>
        {!hasSupabaseEnv() ? (
          <div className="mt-5 rounded-md border border-bitcoin/40 bg-bitcoin/10 p-4 text-sm text-orange-100">
            Add Supabase environment variables before using auth.
          </div>
        ) : null}
        {params.error ? <p className="mt-4 text-sm text-red-300">Invalid email or password.</p> : null}
        <form action={signInAction} className="mt-6 grid gap-4">
          <Field label="Email">
            <Input name="email" type="email" autoComplete="email" required />
          </Field>
          <Field label="Password">
            <Input name="password" type="password" autoComplete="current-password" required />
          </Field>
          <Button disabled={!hasSupabaseEnv()}>Sign in</Button>
        </form>
      </div>
    </main>
  );
}
