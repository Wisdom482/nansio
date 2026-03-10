import Link from "next/link";

type RowItem = {
  id: string;
  title: string;
  badge?: string;
};

export default function Row({
  title,
  items,
}: {
  title: string;
  items: RowItem[];
}) {
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white/90">{title}</h2>
        <span className="text-xs text-white/50">Scroll →</span>
      </div>

      <div className="mt-3 flex gap-4 overflow-x-auto pb-2">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/title/${item.id}`}
            className="group relative block w-40 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5"
          >
            {/* Fake poster */}
            <div className="h-56 w-full bg-gradient-to-br from-white/10 to-white/0" />

            <div className="p-3">
              <div className="text-sm font-semibold text-white group-hover:underline line-clamp-1">
                {item.title}
              </div>

              {item.badge && (
                <div className="mt-1 text-xs text-white/60">
                  {item.badge}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}