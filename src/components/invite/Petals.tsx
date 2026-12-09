import { useEffect, useRef } from "react";

type Petal = {
  x: number;
  t: number;
  duration: number;
  size: number;
  rotation: number;
  spin: number;
  drift: number;
  phase: number;
  flutter: number;
  alpha: number;
  color: string;
};

const FRAME_MS = 1000 / 60;
const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Falling petals on one fixed canvas: 25 on phones, 45 from tablet up.
 * Capped at 60fps, paused while the tab is hidden, and switched off entirely
 * for visitors who prefer reduced motion.
 */
export function Petals({ colors }: { colors: readonly string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsRef = useRef(colors);

  useEffect(() => {
    colorsRef.current = colors;
  }, [colors]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    let width = 0;
    let height = 0;
    let frameId = 0;
    let last = 0;
    let petals: Petal[] = [];

    const pickColor = () => {
      const list = colorsRef.current;
      return list[Math.floor(Math.random() * list.length)] ?? "#C98F86";
    };

    const reset = (petal: Petal, delay: number) => {
      petal.x = Math.random();
      petal.t = -delay;
      petal.duration = rand(9, 17);
      petal.size = rand(4, 9);
      petal.rotation = rand(0, Math.PI * 2);
      petal.spin = rand(-1.2, 1.2);
      petal.drift = rand(18, 70);
      petal.phase = rand(0, Math.PI * 2);
      petal.flutter = rand(1.2, 3);
      petal.alpha = rand(0.55, 0.9);
      petal.color = pickColor();
    };

    const build = () => {
      petals = Array.from({ length: desktop.matches ? 45 : 25 }, () => {
        const petal = {} as Petal;
        reset(petal, rand(0, 12));
        return petal;
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const frame = (now: number) => {
      frameId = requestAnimationFrame(frame);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 1) return;
      last = now;
      const step = Math.min(elapsed, 50) / 1000;

      ctx.clearRect(0, 0, width, height);
      for (const petal of petals) {
        petal.t += step;
        if (petal.t < 0) continue;
        const progress = petal.t / petal.duration;
        if (progress >= 1) {
          reset(petal, rand(0, 3));
          continue;
        }
        const s = petal.size;
        const x = petal.x * width + Math.sin(petal.phase + progress * Math.PI * 3) * petal.drift;
        const y = -20 + progress * (height + 40);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(petal.rotation + petal.spin * petal.t);
        ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(petal.t * petal.flutter)));
        ctx.globalAlpha = petal.alpha;
        ctx.fillStyle = petal.color;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.7, 0, s);
        ctx.bezierCurveTo(-s * 0.7, s * 0.7, -s * 0.9, -s * 0.6, 0, -s);
        ctx.fill();
        ctx.restore();
      }
    };

    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };
    const sync = () => {
      stop();
      if (reduce.matches) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      if (document.hidden) return;
      last = performance.now();
      frameId = requestAnimationFrame(frame);
    };
    const rebuild = () => {
      build();
      sync();
    };

    resize();
    build();
    sync();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    desktop.addEventListener("change", rebuild);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      desktop.removeEventListener("change", rebuild);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 size-full"
    />
  );
}
