import { characters } from "../data/characters";

export default function CharacterGrid() {
  return (
    <section id="characters" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-accent uppercase tracking-[0.3em] text-xs mb-3">
          Your Possible Destinations
        </p>
        <h2 className="text-3xl sm:text-4xl font-black">FIVE POSSIBLE LIVES</h2>
        <p className="text-gray-500 mt-3 text-sm">
          Which of these personalities mirrors yours?
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {characters.map((c) => (
          <div
            key={c.id}
            className="bg-panel border border-white/10 p-5 text-center hover:border-accent transition"
          >
            <div className="aspect-[3/4] bg-gray-800 mb-4 flex items-center justify-center">
              <span className="text-gray-500 text-xs">{c.name} artwork</span>
            </div>
            <h3 className="font-bold">{c.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}