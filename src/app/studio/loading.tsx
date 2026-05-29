export default function StudioLoading() {
  return (
    <main className="min-h-screen bg-ink p-8 text-slate-300">
      <div className="h-8 w-48 animate-pulse rounded bg-white/10" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-32 animate-pulse rounded-lg border border-line bg-panel" />
        ))}
      </div>
    </main>
  );
}
