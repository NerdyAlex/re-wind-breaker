export default function Header() {
  return (
    <header className="border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#" className="text-xl font-black tracking-widest">
          RE:<span className="text-[#2fbf71]">WB</span>
        </a>

        <span className="text-[11px] uppercase tracking-widest  text-[#ffd23f]">
          WBK Project
        </span>
      </nav>
    </header>
  );
}