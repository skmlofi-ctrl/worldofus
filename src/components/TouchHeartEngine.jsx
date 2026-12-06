
import { useEffect, useRef, useState } from "react";
import "./TouchHeartEngine.css";

function TouchHeartEngine() {
  const [hearts, setHearts] = useState([]);
  const lastMove = useRef(0);
  const nextId = useRef(0);

  useEffect(() => {
    const createHearts = (x, y, count = 4) => {
      const id = nextId.current++;

      const newHearts = Array.from({ length: count }, (_, i) => ({
        id: `${id}-${i}`,
        x: x + (Math.random() - 0.5) * 45,
        y: y + (Math.random() - 0.5) * 35,
        size: 13 + Math.random() * 15,
        drift: (Math.random() - 0.5) * 100,
        delay: Math.random() * 0.15,
        symbol: Math.random() > 0.3 ? "♥" : "♡",
      }));

      setHearts((previous) => [...previous, ...newHearts]);

      window.setTimeout(() => {
        setHearts((previous) =>
          previous.filter((heart) => !newHearts.some((h) => h.id === heart.id))
        );
      }, 1500);
    };

    const handlePointerDown = (event) => {
      createHearts(event.clientX, event.clientY, 5);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "touch") return;

      const now = Date.now();

      if (now - lastMove.current < 100) return;

      lastMove.current = now;
      createHearts(event.clientX, event.clientY, 2);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="touch-heart-engine" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="touch-heart"
          style={{
            left: heart.x,
            top: heart.y,
            fontSize: heart.size,
            "--heart-drift": `${heart.drift}px`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          {heart.symbol}
        </span>
      ))}
    </div>
  );
}

export default TouchHeartEngine;
