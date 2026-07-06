export default function Loader() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex h-56 animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-black/5"
        >
          <div className="flex-1">
            <div className="h-32 bg-black/5" />
            <div className="space-y-2 px-4 py-3.5">
              <div className="h-4 w-3/4 rounded bg-black/10" />
              <div className="h-3 w-1/2 rounded bg-black/10" />
            </div>
          </div>
          <div className="w-28 bg-ink/10 sm:w-32" />
        </div>
      ))}
    </div>
  );
}
