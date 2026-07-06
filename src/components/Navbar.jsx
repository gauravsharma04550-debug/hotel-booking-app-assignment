import { Compass } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b border-black/5 bg-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <Compass size={22} className="text-brass" />
          <span className="font-display text-xl font-semibold tracking-tight text-white">
            Wanderstay
          </span>
        </div>
        <span className="hidden font-mono text-xs uppercase tracking-widest text-white/50 sm:inline">
          Hotel search
        </span>
      </div>
    </header>
  );
}
