import { useMemo, useState } from "react";
import { useHotels } from "./hooks/useHotels.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FilterBar from "./components/FilterBar.jsx";
import HotelGrid from "./components/HotelGrid.jsx";
import HotelModal from "./components/HotelModal.jsx";
import Loader from "./components/Loader.jsx";
import EmptyState from "./components/EmptyState.jsx";
import ErrorState from "./components/ErrorState.jsx";

export default function App() {
  const { hotels, status, error, refetch } = useHotels();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const locations = useMemo(() => {
    const set = new Set(hotels.map((h) => h.location));
    return Array.from(set).sort();
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    let result = hotels;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.location.toLowerCase().includes(q)
      );
    }

    if (location !== "all") {
      result = result.filter((h) => h.location === location);
    }

    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price-desc":
        sorted.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case "rating-desc":
        sorted.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      default:
        break;
    }

    return sorted;
  }, [hotels, query, location, sort]);

  function resetFilters() {
    setQuery("");
    setLocation("all");
    setSort("relevance");
  }

  return (
    <div className="min-h-screen bg-page">
      <Navbar />
      <Hero
        query={query}
        onQueryChange={setQuery}
        resultCount={status === "success" ? filteredHotels.length : 0}
      />

      {status === "success" && hotels.length > 0 && (
        <FilterBar
          locations={locations}
          location={location}
          onLocationChange={setLocation}
          sort={sort}
          onSortChange={setSort}
        />
      )}

      <main className="mx-auto max-w-6xl px-5 py-8">
        {status === "loading" && <Loader />}

        {status === "error" && <ErrorState message={error} onRetry={refetch} />}

        {status === "success" && filteredHotels.length === 0 && (
          <EmptyState onReset={resetFilters} />
        )}

        {status === "success" && filteredHotels.length > 0 && (
          <HotelGrid hotels={filteredHotels} onOpen={setSelectedHotel} />
        )}
      </main>

      <footer className="border-t border-black/5 py-6 text-center font-mono text-xs text-slate-muted">
        Data via Demo Hotels API · Built with React &amp; Tailwind
      </footer>

      {selectedHotel && (
        <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
      )}
    </div>
  );
}
