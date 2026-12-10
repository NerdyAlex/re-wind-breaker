export type CharacterId = "nirei" | "suo" | "kiryu" | "tsugeura" | "sugishita";

export type Character = {
  id: CharacterId;
  name: string;
  description: string;
};

export const characters: Character[] = [
  { id: "nirei", name: "NIREI", description: "Write your Nirei analysis here." },
  { id: "suo", name: "SUO", description: "Write your Suo analysis here." },
  { id: "kiryu", name: "KIRYU", description: "Write your Kiryu analysis here." },
  { id: "tsugeura", name: "TSUGEURA", description: "Write your Tsugeura analysis here." },
  { id: "sugishita", name: "SUGISHITA", description: "Write your Sugishita analysis here." },
];


