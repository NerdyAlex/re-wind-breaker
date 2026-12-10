import { Sprites } from "./Sprites";

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex flex-1 flex-col items-center px-5 text-center mt-12">
      <div className="my-auto max-w-md py-6">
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
          className="mt-7 rounded-full text-black bg-[#2fbf71] px-10 py-3 text-sm font-black uppercase tracking-widest active:bg-[#ffd23f]"
        >
          Begin
        </button>
      </div>

      <Sprites />
    </section>
  );
}