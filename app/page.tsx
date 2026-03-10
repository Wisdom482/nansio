import Link from "next/link";

const sections = [
  { title: "Movies", description: "Feature films coming soon." },
  { title: "Series", description: "Serialized stories coming soon." },
  { title: "Comics", description: "Digital comics coming soon." },
  { title: "Animation", description: "Original animation coming soon." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold tracking-wide text-red-600">
          Nansio
        </Link>

        <nav className="flex gap-6 text-sm text-white/80">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/browse">Browse</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-red-500">
            Streaming Platform
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Welcome to Nansio
          </h1>

          <p className="mt-6 max-w-2xl text-base text-white/70 md:text-lg">
            A home for stories, animation, comics, and original worlds.
            The platform is being built right now. This is the beginning.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/browse"
              className="rounded-md bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Enter App
            </Link>

            <Link
              href="/about"
              className="rounded-md border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="px-6 pb-16 md:px-12 lg:px-20">
        <h2 className="mb-6 text-2xl font-semibold">Platform Sections</h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="mb-2 text-xl font-semibold">{section.title}</h3>
              <p className="text-sm text-white/70">{section.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-6 text-sm text-white/50 md:px-12 lg:px-20">
        © 2026 Nansio. All rights reserved.
      </footer>
    </main>
  );
}