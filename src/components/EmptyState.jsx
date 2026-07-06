import { SearchX } from "lucide-react";

export default function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-black/5">
      <SearchX size={32} className="text-slate-muted" />
      <h3 className="font-display text-lg font-semibold text-ink">
        No stays match that search
      </h3>
      <p className="max-w-sm text-sm text-slate-muted">
        Try a different city, clear the search box, or reset your filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-ink-light"
      >
        Reset filters
      </button>
    </div>
  );
}
