
import { useEffect, useRef } from "react";

export default function AsciiPortrait() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const image = new Image();

    image.src = `${import.meta.env.BASE_URL}photos/aasvi-bw.jpeg`;

    let particles = [];
    let animationId;
    let width = 0;
    let height = 0;
    let startTime = null;

    const pointer = { x: -1000, y: -1000, active: false };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const source = document.createElement("canvas");
      const sourceCtx = source.getContext("2d");

      const sourceWidth = 320;
      const sourceHeight = Math.round(
        sourceWidth * image.height / image.width
      );

      source.width = sourceWidth;
      source.height = sourceHeight;

      sourceCtx.drawImage(
        image, 0, 0, sourceWidth, sourceHeight
      );

      const pixels = sourceCtx.getImageData(
        0, 0, sourceWidth, sourceHeight
      ).data;

      const scale = Math.min(
        width * 0.90 / sourceWidth,
        height * 0.90 / sourceHeight
      );

      const offsetX = (width - sourceWidth * scale) / 2;
      const offsetY = (height - sourceHeight * scale) / 2;

      particles = [];

      for (let y = 0; y < sourceHeight; y += 2) {
        for (let x = 0; x < sourceWidth; x += 2) {
          const i = (y * sourceWidth + x) * 4;

          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const a = pixels[i + 3];

          const brightness = (r + g + b) / 3;

          // Remove the pure black background
          if (a < 80 || brightness < 13) continue;

          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,

            targetX: offsetX + x * scale,
            targetY: offsetY + y * scale,

            vx: 0,
            vy: 0,

            size: 0.75 + Math.random() * 0.65,

            color: `rgb(${r},${g},${b})`,
            alpha: 0.85 + Math.random() * 0.15
          });
        }
      }

      startTime = null;
    };

    const draw = (time) => {
      if (startTime === null) startTime = time;

      const elapsed = time - startTime;
      const formation = Math.min(elapsed / 3500, 1);

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Gradually form the portrait
        const ease = formation * formation * (3 - 2 * formation);

        const targetX =
          p.x + (p.targetX - p.x) * ease;
        const targetY =
          p.y + (p.targetY - p.y) * ease;

        // Repel particles around the finger
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 85 && distance > 0) {
            const force = (85 - distance) / 85;

            p.vx += (dx / distance) * force * 2.8;
            p.vy += (dy / distance) * force * 2.8;
          }
        }

        p.vx += (p.targetX - p.x) * 0.035;
        p.vy += (p.targetY - p.y) * 0.035;

        p.vx *= 0.88;
        p.vy *= 0.88;

        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };

    const movePointer = (event) => {
      const rect = canvas.getBoundingClientRect();

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const leavePointer = () => {
      pointer.active = false;
    };

    image.onload = () => {
      setup();
      cancelAnimationFrame(animationId);
      animationId = requestAnimationFrame(draw);
    };

    image.onerror = () => {
      console.error("Image not found:", image.src);
    };

    canvas.addEventListener("pointermove", movePointer);
    canvas.addEventListener("pointerleave", leavePointer);
    canvas.addEventListener("pointercancel", leavePointer);

    const observer = new ResizeObserver(() => {
      if (image.complete && image.naturalWidth) {
        setup();
      }
    });

    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();

      canvas.removeEventListener("pointermove", movePointer);
      canvas.removeEventListener("pointerleave", leavePointer);
      canvas.removeEventListener("pointercancel", leavePointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-label="Aasvi particle portrait"
    />
  );
}
