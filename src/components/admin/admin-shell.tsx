import Link from "next/link";
import { signOutAction } from "@/app/studio/actions";
import { Button } from "@/components/ui/button";

const nav = [
  ["Overview", "/studio"],
  ["Posts", "/studio/posts"],
  ["Categories", "/studio/categories"],
  ["Tags", "/studio/tags"],
  ["Settings", "/studio/settings"]
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-panel p-5 lg:block">
        <Link href="/studio" className="text-lg font-semibold text-white">
          killerwhaleslabs
        </Link>
        <nav className="mt-8 grid gap-1">
          {nav.map(([label, href]) => (
            <Link key={href} className="focus-ring rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white" href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-ink/90 px-4 py-4 backdrop-blur sm:px-6">
          <Link href="/studio" className="font-semibold text-white lg:hidden">
            killerwhaleslabs
          </Link>
          <div className="hidden text-sm text-slate-400 lg:block">Studio</div>
          <form action={signOutAction}>
            <Button variant="secondary" className="min-h-9 px-3 py-1.5">
              Sign out
            </Button>
          </form>
        </header>
        <main className="px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
