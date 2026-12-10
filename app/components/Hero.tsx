import { Sprites } from "./Sprites";

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex h-dvh flex-col items-center justify-between px-5 pt-[10vh] text-center">
      <div className="max-w-md">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#ffd23f]">
          Personality Test
        </p>
        <h1 className="mt-3 text-4xl font-black leading-none text-white sm:text-6xl">
          RE: <span className="text-[#2fbf71]">WIND BREAKER</span>
        </h1>
        <p className="mt-4 text-sm text-white/70 sm:text-base">
          Answer honestly and find out which Furin first-year you are.
        </p>
        <button
          onClick={onStart}
          className="mt-7 rounded-full bg-[#2fbf71] px-10 py-3 text-sm font-black uppercase tracking-widest text-black active:bg-[#ffd23f]"
        >
          Begin
        </button>
      </div>

      <Sprites />
    </section>
  );
}