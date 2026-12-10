"use client";

type Option = { id: number; text: string };

type Props = {
  index: number;
  total: number;
  question: string;
  options: Option[];
  selected: number | null;
  onChoose: (id: number) => void;
  onPrev: () => void;
  onNext: () => void;
  isLast: boolean;
};

export function QuestionCard({
  index,
  total,
  question,
  options,
  selected,
  onChoose,
  onPrev,
  onNext,
  isLast,
}: Props) {
  const percent = Math.round((index / total) * 100);

  return (
    <div className="flex max-h-full min-h-0 flex-col rounded-2xl border border-[#2fbf71]/60 bg-black/75 p-4 sm:p-6">
      <div className="mb-3 flex shrink-0 items-center justify-between text-[11px] font-bold tracking-widest text-[#ffd23f]">
        <span>
          QUESTION {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <span>{percent}%</span>
      </div>

      <div className="mb-4 h-1 shrink-0 bg-white/15">
        <div className="h-full bg-[#2fbf71]" style={{ width: `${percent}%` }} />
      </div>

      <h3 className="shrink-0 text-lg font-bold leading-snug text-white sm:text-2xl">
        {question}
      </h3>

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChoose(opt.id)}
            className={`w-full shrink-0 rounded-lg border px-3 py-2.5 text-left text-sm ${
              selected === opt.id
                ? "border-[#ffd23f] bg-[#ffd23f]/15 text-white"
                : "border-white/15 bg-white/5 text-white/90 active:border-[#2fbf71]"
            }`}
          >
            {opt.text}
          </button>
        ))}
      </div>

      <div className="mt-4 flex shrink-0 items-center justify-between gap-3">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="rounded-full border border-white/30 px-5 py-2 text-sm font-bold text-white disabled:opacity-30"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={selected === null}
          className="rounded-full bg-[#2fbf71] px-7 py-2 text-sm font-black text-black disabled:opacity-30"
        >
          {isLast ? "See Result" : "Next"}
        </button>
      </div>
    </div>
  );
}