const chars = ["nirei", "suo", "sugishita", "kiryu", "tsugeura"];

export function Sprites() {
  return (
    <div className="pointer-events-none flex w-full items-end justify-center">
      {chars.map((c) => (
        <img
          key={c}
          src={`/chars/${c}.png`}
          alt=""
          className="h-[30vh] w-[20vw] max-w-[190px] object-contain object-bottom [filter:brightness(0)_drop-shadow(0_0_5px_#2fbf71)]"
        />
      ))}
    </div>
  );
}