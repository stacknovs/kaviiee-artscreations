const DOTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: (i * 37 + 8) % 100,
  size: 3 + (i % 4) * 2,
  dur: 14 + (i % 5) * 4,
  delay: -(i * 1.9),
}));

export default function AnimatedBackground() {
  return (
    <div className="bg-anim" aria-hidden="true">
      <span className="blob blob--1" />
      <span className="blob blob--2" />
      <span className="blob blob--3" />
      <span className="sweep" />
      {DOTS.map((d) => (
        <span
          key={d.id}
          className="dot"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}