export function Backdrop() {
  return (
    <div className="fixed inset-0 z-0">
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: "url(/bg/furin.jpg)",
          backgroundPosition: "60% center",
        }}
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50" />
    </div>
  );
}