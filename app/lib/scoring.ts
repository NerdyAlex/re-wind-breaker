import { characters, type Character, type CharacterId } from "../data/characters";
import { questions } from "../data/questions";

export function getResult(answers: (number | null)[]): Character {
  const totals: Record<string, number> = {};

  answers.forEach((choice, qIndex) => {
    if (choice === null) return;
    const scores = questions[qIndex].options[choice].scores;
    for (const [id, points] of Object.entries(scores)) {
      totals[id] = (totals[id] ?? 0) + (points ?? 0);
    }
  });

  // let winnerId = characters[0].id as CharacterId;
  // let best = -1;
  // for (const c of characters) {
  //   const score = totals[c.id] ?? 0;
  //   if (score > best) {
  //     best = score;
  //     winnerId = c.id;
  //   }
  // }
  const best = Math.max(...characters.map((c) => totals[c.id] ?? 0));
  const winners = characters.filter((c) => (totals[c.id] ?? 0) === best);
  return winners[Math.floor(Math.random() * winners.length)];
}