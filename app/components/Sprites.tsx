const chars = [
  { id: "nirei", glow: "#ffd23f" },     // yellow
  { id: "suo", glow: "#ff3b3b" },       // red
  { id: "sugishita", glow: "#3b82f6" }, // blue
  { id: "kiryu", glow: "#ff6fb5" },     // pink
  { id: "tsugeura", glow: "#ff8a1f" },  // orange
];

export function Sprites() {
  return (
    <div className="pointer-events-none flex w-full items-end justify-center">
      {chars.map((c) => (
        <img
          key={c.id}
          src={`/chars/${c.id}.png`}
          alt=""
          className="h-[34vh] w-[20vw] max-w-[190px] object-contain object-bottom"
          style={{
            filter: `brightness(0) drop-shadow(0 0 3px ${c.glow}) drop-shadow(0 0 9px ${c.glow})`,
          }}
        />
      ))}
    </div>
  );
}