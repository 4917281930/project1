export default function BlogLoading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-8 w-40 animate-pulse rounded bg-white/10" />
      <div className="mt-8 grid gap-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-44 animate-pulse rounded-lg border border-line bg-panel" />
        ))}
      </div>
    </main>
  );
}
