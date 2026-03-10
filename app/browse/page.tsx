const items = [
  "Coming Soon: Featured Stories",
  "Coming Soon: Originals",
  "Coming Soon: Comics",
  "Coming Soon: Animation",
];

export default function BrowsePage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white md:px-12 lg:px-20">
      <h1 className="text-4xl font-bold">Browse</h1>
      <p className="mt-4 text-white/70">
        Content sections will appear here as Nansio grows.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-xl font-semibold">{item}</h2>
          </div>
        ))}
      </div>
    </main>
  );
}