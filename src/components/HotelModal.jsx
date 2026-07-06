import { useEffect } from "react";
import { X, MapPin, Star } from "lucide-react";
import { formatPrice, formatRating } from "../utils/format.js";

export default function HotelModal({ hotel, onClose }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!hotel) return null;

  const { name, location, price, rating, description, photos = [] } = hotel;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${name} details`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 rounded-full bg-ink/80 p-2 text-white transition hover:bg-ink"
        >
          <X size={16} />
        </button>

        <div className="flex gap-3 overflow-x-auto p-3 photo-scroll">
          {(photos.length ? photos : [hotel.thumbnail]).map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${name} photo ${i + 1}`}
              loading="lazy"
              className="h-44 w-64 shrink-0 rounded-xl object-cover sm:h-56 sm:w-80"
            />
          ))}
        </div>

        <div className="px-6 pb-6 pt-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {name}
              </h2>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-muted">
                <MapPin size={14} className="text-teal" />
                <span>{location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-ink px-4 py-2.5">
              <div className="flex items-center gap-1">
                <Star size={14} className="fill-brass text-brass" />
                <span className="font-mono text-sm text-white">
                  {formatRating(rating)}
                </span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <span className="font-mono text-sm font-semibold text-white">
                {formatPrice(price)}
                <span className="text-white/50">/night</span>
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-muted">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
