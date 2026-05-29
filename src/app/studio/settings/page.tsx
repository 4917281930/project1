import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/admin/auth";

export default async function SettingsPage() {
  const admin = await requireAdmin();
  return (
    <AdminShell>
      <h1 className="text-3xl font-semibold text-white">Settings</h1>
      <div className="mt-8 rounded-lg border border-line bg-panel p-5">
        <dl className="grid gap-4 text-sm">
          <div>
            <dt className="text-slate-400">Admin email</dt>
            <dd className="mt-1 text-white">{admin.user.email}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Role</dt>
            <dd className="mt-1 text-white">{admin.profile.role}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Storage bucket</dt>
            <dd className="mt-1 text-white">covers</dd>
          </div>
        </dl>
      </div>
    </AdminShell>
  );
}
