import Link from "next/link";
export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="text-xl font-extrabold tracking-tight">
            <span className="text-white">Nan</span>
            <span className="text-white/60">sio</span>
          </div>

          <nav className="hidden items-center gap-4 text-sm text-white/70 md:flex">
            <Link className="hover:text-white" href="/">
              home
            </Link>
            <Link className="hover:text-white" href="/browse">
              series
            </Link>
            <Link className="hover:text-white" href="/movies">
              movies
            </Link>
            <Link className="hover:text-white" href="/browse">
              New & Popular
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
          </div>
          <button className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/80 hover:border-white/30 hover:text-white">
            Sign in
          </button>
          <div className="h-9 w-9 rounded-full bg-white/10 ring-1 ring-white/15" />
        </div>
      </div>
    </header>
  );
}
