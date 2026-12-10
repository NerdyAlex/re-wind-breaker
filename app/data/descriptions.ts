import type { CharacterId } from "./characters";

export type ResultInfo = {
  title: string;
  description: string;
  traits: [string, string, string];
  strength: string;
  watchOut: string;
};

export const descriptions: Record<CharacterId, ResultInfo> = {
  nirei: {
    title: "The Heart of the Group",
    description:
      "You're warm, observant, and quick to notice what others miss, whether it's the mood in a room or a friend who's quietly struggling. You might not be the loudest or the strongest, but you show up, you remember the little things, and you stick with the people you believe in. Underneath the cheerfulness, you're harder on yourself than anyone else is.",
    traits: ["Observant", "Loyal", "Encouraging"],
    strength: "Reading people and remembering what matters to them",
    watchOut: "Doubting your own worth",
  },
  suo: {
    title: "The Calm Strategist",
    description:
      "You stay composed when everything's going sideways. You read people and situations fast, and you'd rather pick the right moment than the loudest one. You show care through actions and a little teasing, not speeches. Few people see all of you, and you like it that way, though it can get lonely.",
    traits: ["Composed", "Perceptive", "Principled"],
    strength: "Staying calm and choosing the right response",
    watchOut: "Carrying everything alone",
  },
  sugishita: {
    title: "The Loyal Powerhouse",
    description:
      "You don't say much, but you feel a lot. When you commit to someone, it's all the way. You're steady, tough, and blunt, with a soft side you don't show easily. You'd rather prove yourself through action than words, and you'll defend your people without hesitation.",
    traits: ["Loyal", "Determined", "Blunt"],
    strength: "Unshakable loyalty and resilience",
    watchOut: "Struggling to put feelings into words",
  },
  kiryu: {
    title: "The Gentle Rebel",
    description:
      "You're easygoing, kind, and unbothered on the surface, but you have firm lines you don't cross. You do things your own way, stand up for people who get underestimated, and keep the peace whenever you can. You can look completely relaxed while carrying a lot underneath.",
    traits: ["Easygoing", "Principled", "Protective"],
    strength: "Talking things through and staying calm under pressure",
    watchOut: "Hiding how you really feel behind a smile",
  },
  tsugeura: {
    title: "The Open Book",
    description:
      "You're loud, upbeat, and impossible to ignore, and you mean every bit of it. You jump into friendships, push yourself harder every day, and bring energy everywhere you go. Reading the room isn't always your thing, but nobody ever wonders where they stand with you.",
    traits: ["Energetic", "Honest", "Driven"],
    strength: "Lifting everyone's mood and showing up for the team",
    watchOut: "Coming on too strong before people know you",
  },
};