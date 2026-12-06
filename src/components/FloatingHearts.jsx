
import "./FloatingHearts.css";

const hearts = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 47 + 13) % 100}%`,
  size: `${14 + (i % 5) * 5}px`,
  duration: `${7 + (i % 6) * 2}s`,
  delay: `${(i % 10) * 0.5}s`,
}));

function FloatingHearts() {
  return (
    <div className="floating-hearts-layer" aria-hidden="true">
      <div className="gradient-circle pink-circle" />
      <div className="gradient-circle purple-circle" />

      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
          }}
        >
          {heart.id % 4 === 0 ? "♡" : "♥"}
        </span>
      ))}
    </div>
  );
}

export default FloatingHearts;
