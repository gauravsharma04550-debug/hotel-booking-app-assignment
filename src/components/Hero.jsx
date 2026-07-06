import { Search } from "lucide-react";

export default function Hero({ query, onQueryChange, resultCount }) {
  return (
    <section className="bg-ink pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
          Gate open · 500 stays across India
        </p>
        <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
          Your next stay, boarded.
        </h1>
        <p className="mt-3 max-w-md text-sm text-white/60 sm:text-base">
          Search by hotel name or city, then narrow it down by price and
          rating. Every result comes with its full itinerary of photos.
        </p>

        <div className="mt-7 flex max-w-lg items-center gap-3 rounded-full bg-white px-5 py-3.5 shadow-lg">
          <Search size={18} className="text-slate-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search hotels or cities — e.g. Jaipur, Ember, Goa"
            className="w-full bg-transparent font-body text-sm text-ink placeholder:text-slate-muted/70 focus:outline-none"
            aria-label="Search hotels by name or city"
          />
        </div>

        <p className="mt-3 font-mono text-xs text-white/40">
          {resultCount} {resultCount === 1 ? "stay" : "stays"} match your
          search
        </p>
      </div>
    </section>
  );
}
