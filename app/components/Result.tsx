import type { Character } from "../data/characters";
import { descriptions } from "../data/descriptions";

type Props = { character: Character; onRestart: () => void };

export default function Result({ character, onRestart }: Props) {
  const info = descriptions[character.id];

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-8 text-center sm:py-14">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffd23f]">
        Your Reincarnation Has Been Determined
      </p>
      <h2 className="mb-6 text-4xl font-black text-white sm:text-6xl">
        YOU ARE...
      </h2>

      <div className="grid gap-5 rounded-2xl border border-[#2fbf71]/60 bg-black/75 p-4 text-left sm:p-6 md:grid-cols-2 md:items-center">
        <div className="flex h-72 items-end justify-center rounded-xl bg-gradient-to-t from-[#2fbf71]/25 to-transparent md:h-96">
          <img
            src={`/chars/${character.id}.png`}
            alt={character.name}
            className="h-full w-full object-contain object-bottom"
          />
        </div>

        <div>
          <h3 className="text-4xl font-black text-[#2fbf71]">
            {character.name}
          </h3>
          <p className="mt-1 text-sm font-bold uppercase tracking-widest text-[#ffd23f]">
            {info.title}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {info.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {info.traits.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#ffd23f]/60 px-3 py-1 text-xs font-bold text-[#ffd23f]"
              >
                {t}
              </span>
            ))}
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#2fbf71]">
                Strength
              </dt>
              <dd className="mt-0.5 text-white/80">{info.strength}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#ffd23f]">
                Watch out for
              </dt>
              <dd className="mt-0.5 text-white/80">{info.watchOut}</dd>
            </div>
          </dl>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="mt-8 rounded-full bg-[#2fbf71] px-10 py-3 text-sm font-black uppercase tracking-widest text-black active:bg-[#ffd23f]"
      >
        Reincarnate Again
      </button>
    </section>
  );
}