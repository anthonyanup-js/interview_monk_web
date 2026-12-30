"use client";

import { useEffect, useRef } from "react";

// A family of phase-shifted curves. The ring is decorative and never accesses audio.
export function VoiceRing() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const tau = Math.PI * 2;
    const points = Array.from({ length: 224 }, (_, i) => {
      const theta = (i / 224) * tau;
      return {
        theta,
        x: Math.cos(theta),
        y: Math.sin(theta),
        base: 0,
        rc: 0,
        rs: 0,
        zc: 0,
        zs: 0,
      };
    });
    let frame = 0,
      last = 0,
      time = 0,
      visible = false;
    let tilt = 0,
      target = 0;
    let resumeTimer: number | undefined;
    function paint() {
      const size = canvas.width;
      const unit = size * 0.485;
      ctx.setTransform(unit, 0, 0, unit, size / 2, size / 2);
      ctx.clearRect(-1.1, -1.1, 2.2, 2.2);
      ctx.rotate(-0.42 + Math.sin(time * 0.3) * 0.14 + tilt * 0.28);
      ctx.lineWidth = Math.max(0.002, 0.85 / unit);
      ctx.strokeStyle = "#ffffff";
      // Expand the phase shifts once per point. Each of the 112 curves
      // can then reuse the same sine and cosine coefficients.
      const drift = time * 0.55;
      for (const p of points) {
        const a = p.theta;
        const first = a * 3 + drift;
        const second = a * 5 + drift;
        const third = a * 7 + drift - time;
        const depth = a * 2 + drift + tilt;
        const twist = a * 3 - time * 0.47;
        p.base = 0.65 + 0.082 * Math.cos(a * 2 - time * 0.4);
        p.rc =
          0.115 * Math.sin(first) +
          0.074 * Math.cos(second) +
          0.045 * Math.sin(third);
        p.rs =
          0.115 * Math.cos(first) +
          0.074 * Math.sin(second) +
          0.045 * Math.cos(third);
        p.zc = 0.19 * Math.sin(depth) + 0.14 * Math.cos(twist);
        p.zs = 0.19 * Math.cos(depth) - 0.14 * Math.sin(twist);
      }
      const count = 112;
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const phase = u * tau;
        const offset = 0.072 * Math.sin(phase + drift);
        const c = Math.cos(phase);
        const s = Math.sin(phase);
        ctx.globalAlpha =
          0.16 + 0.55 * Math.pow(Math.cos(phase * 0.5 + 0.35), 4);
        ctx.beginPath();
        for (const p of points) {
          const r = p.base + p.rc * c + p.rs * s;
          const z = p.zc * c + p.zs * s;
          ctx.lineTo(r * p.x + offset, r * p.y * 0.78 + z * 0.64);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    function draw(now: number) {
      if (now - last >= 1000 / 32) {
        time += Math.min(65, now - last) * 0.001;
        last = now;
        tilt += (target - tilt) * 0.055;
        paint();
      }
      frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || resumeTimer !== undefined) return;
      if (motion.matches) paint();
      else {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }
    // Keep the last frame on screen while native scrolling is in progress.
    function onScroll() {
      if (motion.matches) return;
      if (resumeTimer === undefined) cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        resumeTimer = undefined;
        sync();
      }, 140);
    }
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(() => {
      const size = Math.min(
        1440,
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
      );
      if (size !== canvas.width) {
        canvas.width = canvas.height = size;
        paint();
      }
    });
    function move(e: PointerEvent) {
      target = (e.offsetX / canvas.clientWidth) * 2 - 1;
    }
    function reset() {
      target = 0;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    watch.observe(canvas);
    resize.observe(canvas);
    motion.addEventListener("change", sync);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(resumeTimer);
      watch.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", sync);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <canvas
      className="voice-ring"
      ref={ref}
      width={720}
      height={720}
      aria-hidden="true"
    />
  );
}
