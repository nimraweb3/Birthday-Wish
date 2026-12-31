import { useEffect, useRef } from "react";

const gold = "#ffb957",
  rose = "#ff849d",
  ice = "#93b8ff";
// x, y, radius, delay in seconds, color
type Burst = [number, number, number, number, string];
const display: Burst[] = [
  [0.12, 0.29, 0.19, 0, gold],
  [0.88, 0.25, 0.175, 0.24, rose],
  [0.945, 0.53, 0.09, 1.65, gold],
  [0.07, 0.53, 0.09, 1.48, ice],
  [0.23, 0.13, 0.082, 2.4, rose],
  [0.77, 0.12, 0.09, 2.7, gold],
  [0.125, 0.31, 0.175, 3.35, rose],
  [0.88, 0.32, 0.19, 3.6, gold],
  [0.925, 0.15, 0.095, 5.2, ice],
  [0.06, 0.16, 0.095, 5, gold],
  [0.14, 0.56, 0.09, 5.8, gold],
  [0.86, 0.56, 0.09, 6, rose],
];

function paint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
) {
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  const mobile = w < h * 0.92;
  for (const [x, y, size, delay, color] of display) {
    const t = (time - delay + 7) % 7;
    if (t > 3.15 && t < 6.35) continue;
    const cx = x * w,
      cy = h * (mobile ? (y > 0.45 ? 0.74 : y * 0.64) : y);
    const radius =
      size *
      (mobile ? Math.min(w * 1.45, h * 0.72) : Math.min(w * 0.77, h * 1.32));
    if (t > 6.35) {
      const progress = (t - 6.35) / 0.65;
      const head = cy + (h * 0.85 - cy) * (1 - progress) ** 2;
      for (let k = 0; k < 36; k++) {
        ctx.globalAlpha = (1 - k / 36) * 0.7;
        ctx.fillStyle = k % 3 ? color : "#fff6dd";
        ctx.fillRect(cx + Math.sin(k * 22) * k * 0.08, head + k * 2, 1.6, 2);
      }
      continue;
    }
    const fade = Math.min(1, (3.15 - t) * 0.62);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    glow.addColorStop(0, color + "48");
    glow.addColorStop(1, color + "00");
    ctx.globalAlpha = fade;
    ctx.fillStyle = glow;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    const n = size > 0.12 ? 136 : 66;
    for (let i = 0; i < n; i++) {
      const angle = i * 2.39996,
        length = radius * (0.38 + 0.64 * Math.abs(Math.sin(i * 37.61)));
      const dx = Math.cos(angle) * length,
        dy = Math.sin(angle) * length;
      const life = Math.min(1, Math.max(0, fade * 1.6 - (i % 9) * 0.09));
      if (!life) continue;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = 0; k < 20; k++) {
        const age = Math.max(0, t * (1 - k * 0.043));
        const distance = 1 - Math.exp(-age * 1.85);
        const px = cx + dx * distance,
          py = cy + dy * distance + radius * 0.068 * age * age;
        if (k < 8) ctx.lineTo(px, py);
        const sparkle = 0.5 + 0.5 * Math.cos(i * 728 + k * 629 + t * 12);
        ctx.globalAlpha = life * (1 - k / 20) * (0.22 + 0.78 * sparkle);
        ctx.fillStyle = (i + k) % 3 ? color : "#fff3c4";
        const dot = k === 0 ? 2.2 : 1.25;
        ctx.fillRect(px, py, dot, dot);
      }
      ctx.globalAlpha = life * 0.45;
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

export default function Fireworks({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(1.12);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0,
      last = performance.now();
    function resize() {
      const scale = Math.min(devicePixelRatio, 1.6);
      canvas.width = innerWidth * scale;
      canvas.height = innerHeight * scale;
      ctx!.scale(scale, scale);
      paint(ctx!, innerWidth, innerHeight, elapsed.current);
    }
    function tick(now: number) {
      if (now - last >= 32) {
        elapsed.current += Math.min(60, now - last) / 1000;
        last = now;
        paint(ctx!, innerWidth, innerHeight, elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    }
    resize();
    if (!paused) frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [paused]);
  return <canvas ref={ref} aria-hidden="true" />;
}
