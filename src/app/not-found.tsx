import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-6 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-bitcoin">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Page not found</h1>
        <p className="mt-3 max-w-md text-slate-400">The page may have moved, stayed private, or never existed.</p>
        <Link className="focus-ring mt-8 inline-flex rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink" href="/vi">
          Back home
        </Link>
      </div>
    </main>
  );
}
