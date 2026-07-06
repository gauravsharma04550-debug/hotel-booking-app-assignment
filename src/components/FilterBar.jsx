import { SlidersHorizontal } from "lucide-react";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating-desc", label: "Rating: high to low" },
];

export default function FilterBar({
  locations,
  location,
  onLocationChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="sticky top-0 z-20 border-b border-black/5 bg-page/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-slate-muted">
          <SlidersHorizontal size={15} />
          <span className="font-mono text-xs uppercase tracking-widest">
            Filter
          </span>
        </div>

        <select
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm focus:outline-none"
          aria-label="Filter by city"
        >
          <option value="all">All cities</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm focus:outline-none"
          aria-label="Sort hotels"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
