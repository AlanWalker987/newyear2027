import { useEffect, useRef, type CSSProperties } from "react";
import { landscape } from "./landscape";

export function Night() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    landscape(canvas);
    let timer: number;
    const resize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => landscape(canvas), 180);
    };
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <div aria-hidden="true" className="night fixed inset-0 overflow-hidden pointer-events-none">
      <canvas className="absolute inset-0 w-full h-full" ref={ref} />
      <svg viewBox="0 0 70 70" className="moon">
        <path d="M51 5A31 31 0 1 0 63 53A29 29 0 0 1 51 5Z" fill="#ffebc4" />
      </svg>
      <div className="dust absolute inset-0">
        {Array.from({ length: 58 }, (_, i) => (
          <i
            key={i}
            className={i % 4 === 0 ? "spark" : "mote"}
            style={{
              left: ((i * 37.785 + 8.5) % 100) + "%",
              top: ((i * 19.754 + 8) % 87) + "%",
              animationDelay: -i * 0.73 + "s",
              animationDuration: (i % 4 === 0 ? 3 : 8) + (i % 7) + "s",
              width: (i % 4 === 0 ? 6 + (i % 9) : 1 + (i % 3)) + "px",
            }}
          />
        ))}
      </div>
      <div className="shade absolute inset-0" />
    </div>
  );
}

export function Glow({ at }: { at: number }) {
  return (
    <div className="bloom" style={{ animationDelay: at + "ms" }} aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--angle": i * 137 + "deg",
              "--distance": 65 + ((i * 73) % 160) + "px",
              animationDelay: at + i * 21 + "ms",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let id = 0,
      last = 0,
      elapsed = 0;
    const bursts = [
      [0.17, 0.29, 0],
      [0.82, 0.19, 1150],
      [0.33, 0.12, 2850],
      [0.88, 0.53, 4220],
      [0.1, 0.55, 5900],
      [0.65, 0.1, 7400],
    ];
    function draw(now: number) {
      if (reduce.matches || document.hidden) return;
      id = requestAnimationFrame(draw);
      if (now - last < 32) return;
      elapsed += Math.min(60, now - last);
      last = now;
      const w = el.clientWidth,
        h = el.clientHeight,
        scale = Math.min(2, devicePixelRatio);
      if (el.width !== Math.floor(w * scale) || el.height !== Math.floor(h * scale)) {
        el.width = w * scale;
        el.height = h * scale;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      bursts.forEach(([x, y, delay], i) => {
        const t = ((elapsed - delay) % 9100) / 2800;
        if (t < 0 || t >= 1) return;
        const r = Math.min(w * 0.27, h * 0.23) * (1 - Math.exp(-4 * t));
        ctx.fillStyle = ["#ffcf88", "#ffadc4", "#ffe4b1"][i % 3];
        for (let j = 0; j < 78; j++) {
          const angle = j * 2.4,
            len = r * (0.34 + (0.66 * ((j * 31) % 71)) / 71);
          for (let k = 0; k < 6; k++) {
            const l = len * (1 - k * 0.024);
            ctx.globalAlpha = (1 - t) ** 1.6 * (1 - k / 6) * (0.72 + 0.28 * Math.sin(t * 30 + j));
            ctx.beginPath();
            ctx.arc(
              x * w + Math.cos(angle) * l,
              y * h + Math.sin(angle) * l + 52 * t * t,
              k === 0 ? 1.3 : 0.78,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }
        }
      });
    }
    const start = () => {
      cancelAnimationFrame(id);
      ctx.clearRect(0, 0, el.width, el.height);
      draw(performance.now());
    };
    start();
    reduce.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      reduce.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="fixed inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
