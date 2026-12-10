"use client";

import { useState } from "react";
import { questions } from "../data/questions";
import { QuestionCard } from "./QuestionCard";

type Props = { onFinish: (answers: (number | null)[]) => void };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Assessment({ onFinish }: Props) {
  const [current, setCurrent] = useState(0);
  const [order] = useState(() =>
  questions.map((q) => shuffle(q.options.map((_, i) => i)))
);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );

  const question = questions[current];
  const selected = answers[current];
  const isLast = current === questions.length - 1;
  const percent = Math.round((current / questions.length) * 100);

  function choose(optionIndex: number) {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[current] = optionIndex;
      return copy;
    });
  }

  function next() {
    if (isLast) onFinish(answers);
    else setCurrent((c) => c + 1);
  }

   return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-4">
      <QuestionCard
        index={current}
        total={questions.length}
        question={question.text}
        options={order[current].map((i) => ({
          id: i,
          text: question.options[i].text,
        }))}
        selected={selected}
        onChoose={choose}
        onPrev={() => setCurrent((c) => c - 1)}
        onNext={next}
        isLast={isLast}
      />
    </section>
  );
}