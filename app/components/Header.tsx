export default function Header() {
  return (
    <header className="border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#" className="text-xl font-black tracking-widest">
          RE:<span className="text-accent">WB</span>
        </a>

        <div className="hidden sm:flex items-center gap-8 text-sm text-muted">
          <a href="#characters" className="hover:text-white transition">Characters</a>
        </div>

        <span className="text-xs uppercase tracking-widest text-accent">
          Personality Project
        </span>
      </nav>
    </header>
  );
}