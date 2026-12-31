"use client";

import { useReducedMotion } from "framer-motion";
import { type ReactNode, createContext, use, useCallback, useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface Particle extends Point {
  vx: number;
  vy: number;
  size: number;
  color: string;
  angle: number;
  spin: number;
  life: number;
}

const GRAVITY = 0.22;
const DRAG = 0.985;
const LIFETIME = 170;
const MAX_PARTICLES = 600;

const CelebrationContext = createContext<(origin?: Point) => void>(() => {});

/** Returns a function that throws confetti, from a point on screen or from both sides. */
export const useCelebrate = () => use(CelebrationContext);

export function CelebrationProvider({ colors, children }: { colors: string[]; children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const frame = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const celebrate = useCallback(
    (origin?: Point) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context || reducedMotion) return;

      const { innerWidth: width, innerHeight: height } = window;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);

      const launch = ({ x, y }: Point, direction: number, spread: number, count: number) => {
        for (let i = 0; i < count && particles.current.length < MAX_PARTICLES; i++) {
          const angle = direction + (Math.random() - 0.5) * spread;
          const speed = 6 + Math.random() * 11;
          particles.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 5 + Math.random() * 6,
            color: colors[Math.floor(Math.random() * colors.length)],
            angle: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.3,
            life: LIFETIME,
          });
        }
      };

      if (origin) {
        launch(origin, -Math.PI / 2, Math.PI * 1.1, 90);
      } else {
        launch({ x: 0, y: height * 0.75 }, -Math.PI / 3.2, 0.9, 90);
        launch({ x: width, y: height * 0.75 }, -Math.PI + Math.PI / 3.2, 0.9, 90);
      }

      const draw = () => {
        context.clearRect(0, 0, width, height);
        particles.current = particles.current.filter((p) => p.life > 0 && p.y < height + 20);

        for (const p of particles.current) {
          p.vx *= DRAG;
          p.vy = p.vy * DRAG + GRAVITY;
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
          p.life -= 1;

          context.save();
          context.globalAlpha = Math.min(1, p.life / 40);
          context.translate(p.x, p.y);
          context.rotate(p.angle);
          context.fillStyle = p.color;
          // The narrowing width reads as paper turning in the air.
          context.fillRect(-p.size / 2, -p.size / 4, p.size * Math.abs(Math.cos(p.angle * 2)), p.size / 2);
          context.restore();
        }

        frame.current = particles.current.length > 0 ? requestAnimationFrame(draw) : 0;
      };

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(draw);
    },
    [colors, reducedMotion],
  );

  return (
    <CelebrationContext value={celebrate}>
      {children}
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-50 size-full" />
    </CelebrationContext>
  );
}
