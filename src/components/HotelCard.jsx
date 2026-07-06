import { MapPin, Star } from "lucide-react";
import { formatPrice, formatRating } from "../utils/format.js";

/**
 * Hotel card styled like a boarding pass: main info on the left,
 * a perforated divider, and a ticket "stub" on the right holding
 * the price and rating like flight details.
 */
export default function HotelCard({ hotel, onOpen }) {
  const { name, location, price, rating, thumbnail } = hotel;

  return (
    <button
      type="button"
      onClick={() => onOpen(hotel)}
      className="group relative flex w-full overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      {/* Main panel */}
      <div className="flex flex-1 flex-col">
        <div className="relative h-40 w-full overflow-hidden sm:h-48">
          <img
            src={thumbnail}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
            #{String(hotel.id).padStart(4, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 px-4 py-3.5">
          <h3 className="font-display text-lg font-semibold leading-tight text-ink line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-slate-muted">
            <MapPin size={14} className="text-teal" />
            <span>{location}</span>
          </div>
        </div>
      </div>

      {/* Perforated divider + stub */}
      <div className="relative flex w-28 shrink-0 flex-col items-center justify-between bg-ink px-2 py-4 sm:w-32">
        <span className="stub-notch-left" aria-hidden="true" />
        <span className="stub-notch-right" aria-hidden="true" />
        <div className="perforated-line-vertical" />

        <div className="flex flex-col items-center gap-1 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brass/80">
            Rate/night
          </span>
          <span className="font-mono text-sm font-semibold text-white">
            {formatPrice(price)}
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1">
            <Star size={12} className="fill-brass text-brass" />
            <span className="font-mono text-xs font-medium text-white">
              {formatRating(rating)}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            Rating
          </span>
        </div>

        <div className="barcode h-6 w-full rounded-sm" aria-hidden="true" />
      </div>
    </button>
  );
}
