"use client";

import { useState } from "react";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import Hero from "../app/components/Hero";
import CharacterGrid from "../app/components/CharacterGrid";
import Assessment from "../app/components/Assessment";
import Result from "../app/components/Result";
import { getResult } from "../app/lib/scoring";
import type { Character } from "../app/data/characters";

type Stage = "intro" | "assessment" | "result";

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [result, setResult] = useState<Character | null>(null);

  function handleFinish(answers: (number | null)[]) {
    setResult(getResult(answers));
    setStage("result");
  }

  function handleRestart() {
    setResult(null);
    setStage("intro");
  }

  return (
    <>
      <Header />
      <main>
        {stage === "intro" && (
          <>
            <Hero onStart={() => setStage("assessment")} />
            {/* <CharacterGrid /> */}
          </>
        )}
        {stage === "assessment" && <Assessment onFinish={handleFinish} />}
        {stage === "result" && result && (
          <Result character={result} onRestart={handleRestart} />
        )}
      </main>
      <Footer />
    </>
  );
}