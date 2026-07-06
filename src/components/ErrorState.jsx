import { AlertTriangle } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-black/5">
      <AlertTriangle size={32} className="text-brick" />
      <h3 className="font-display text-lg font-semibold text-ink">
        Couldn't load hotels
      </h3>
      <p className="max-w-sm text-sm text-slate-muted">
        {message || "The hotel API didn't respond. Check your connection and try again."}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 rounded-full bg-brick px-4 py-2 text-sm font-medium text-white transition hover:bg-brick-light"
      >
        Retry
      </button>
    </div>
  );
}
