"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  isCross: boolean;
}

interface Raindrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
  width: number;
}

interface NeonOrb {
  x: number;
  y: number;
  radius: number;
  maxAlpha: number;
  group: 0 | 1; // 0 and 1 alternate on/off
  phaseJitter: number;
  baseHue: number;
  hueSpeed: number;
}

export function LofiNightBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const stars: Star[] = [];
    const raindrops: Raindrop[] = [];
    const neonOrbs: NeonOrb[] = [];

    // Curated soft pastel starting hues: lavender, rose, peach, butter, mint, sky
    const PASTEL_HUES = [265, 330, 20, 48, 165, 205];

    const initParticles = () => {
      stars.length = 0;
      raindrops.length = 0;
      neonOrbs.length = 0;

      // 1. Crisp visible night stars across the viewport
      const starCount = Math.min(220, Math.max(100, Math.floor((width * height) / 8500)));
      for (let i = 0; i < starCount; i++) {
        const isBright = Math.random() < 0.22;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.92,
          size: isBright ? 1.8 : 1.1,
          baseAlpha: isBright ? 0.55 + Math.random() * 0.35 : 0.25 + Math.random() * 0.35,
          speed: 0.001 + Math.random() * 0.0022,
          phase: Math.random() * Math.PI * 2,
          isCross: Math.random() < 0.1,
        });
      }

      // 2. Pastel neon orbs spread evenly from top to bottom, split into 2 alternating groups
      const orbCount = Math.min(18, Math.max(10, Math.floor(width / 95) * 2));
      const columnWidth = Math.min(680, width);
      const marginWidth = Math.max(0, (width - columnWidth) / 2);

      for (let i = 0; i < orbCount; i++) {
        const isLeft = i % 2 === 0;
        const group: 0 | 1 = i < orbCount / 2 ? 0 : 1;
        // Spread vertically from 6% to 94% evenly with a touch of randomness
        const band = (i + 0.5) / orbCount;
        const y = Math.min(
          height * 0.94,
          Math.max(height * 0.06, band * height + (Math.random() - 0.5) * (height / orbCount) * 0.8)
        );

        let x: number;
        if (marginWidth > 40) {
          // Place inside left or right outer margin so all orbs stay clearly visible
          x = isLeft
            ? Math.random() * (marginWidth - 20) + 10
            : width - marginWidth + Math.random() * (marginWidth - 20) + 10;
        } else {
          x = Math.random() * width;
        }

        neonOrbs.push({
          x,
          y,
          radius: 36 + Math.random() * 52,
          maxAlpha: 0.16 + Math.random() * 0.1,
          group,
          phaseJitter: (Math.random() - 0.5) * 0.45,
          baseHue: PASTEL_HUES[i % PASTEL_HUES.length] + (Math.random() * 18 - 9),
          hueSpeed: 0.007 + Math.random() * 0.005,
        });
      }

      // 3. Slow, dreamy diagonal lo-fi rain
      if (!prefersReducedMotion) {
        const dropCount = Math.min(130, Math.max(65, Math.floor(width / 12)));
        for (let i = 0; i < dropCount; i++) {
          const isForeground = Math.random() < 0.3;
          raindrops.push({
            x: Math.random() * (width + 180),
            y: Math.random() * height,
            length: isForeground ? 16 + Math.random() * 12 : 10 + Math.random() * 9,
            speed: isForeground ? 1.5 + Math.random() * 1.0 : 0.85 + Math.random() * 0.65,
            alpha: isForeground ? 0.24 + Math.random() * 0.14 : 0.13 + Math.random() * 0.12,
            width: isForeground ? 1.2 : 0.85,
          });
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Shared slow breathing cycle (~7s full cycle): Group 0 & Group 1 alternate on/off
      const breathSpeed = 0.00085;

      // 1. Alternating breathing pastel neon orbs (spread top-to-bottom)
      for (let i = 0; i < neonOrbs.length; i++) {
        const orb = neonOrbs[i];
        let breath = 1;

        if (!prefersReducedMotion) {
          const phaseOffset = orb.group === 0 ? 0 : Math.PI;
          const wave = Math.sin(time * breathSpeed + phaseOffset + orb.phaseJitter);
          // Clamp negative half to 0 so half are genuinely off while the other half breathe on
          breath = Math.pow(Math.max(0, wave), 1.35);
        } else {
          breath = orb.group === 0 ? 0.8 : 0.25;
        }

        if (breath <= 0.005) continue;

        const alpha = orb.maxAlpha * breath;
        const hue = prefersReducedMotion
          ? orb.baseHue
          : (orb.baseHue + time * orb.hueSpeed) % 360;

        const grad = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        grad.addColorStop(0, `hsla(${hue.toFixed(1)}, 70%, 78%, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `hsla(${hue.toFixed(1)}, 68%, 76%, ${(alpha * 0.4).toFixed(3)})`);
        grad.addColorStop(1, `hsla(${hue.toFixed(1)}, 68%, 76%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Crisp twinkling pixel stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
        const alpha = (s.baseAlpha * twinkle).toFixed(3);
        ctx.fillStyle = `rgba(241, 245, 249, ${alpha})`;

        if (s.isCross) {
          const px = Math.round(s.x);
          const py = Math.round(s.y);
          ctx.fillRect(px - 2, py, 5, 1);
          ctx.fillRect(px, py - 2, 1, 5);
        } else {
          ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
        }
      }

      // 3. Slow, cozy diagonal lo-fi rain streaks
      if (!prefersReducedMotion) {
        ctx.lineCap = "round";
        for (let i = 0; i < raindrops.length; i++) {
          const r = raindrops[i];
          const dx = -r.length * 0.16;
          const dy = r.length;

          ctx.lineWidth = r.width;
          ctx.strokeStyle = `rgba(214, 228, 252, ${r.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x + dx, r.y + dy);
          ctx.stroke();

          r.x -= r.speed * 0.16;
          r.y += r.speed;

          if (r.y > height + 30 || r.x < -30) {
            r.y = -30 - Math.random() * 80;
            r.x = Math.random() * (width + 180);
          }
        }
      }
    };

    resize();

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      const loop = (time: number) => {
        if (!document.hidden) {
          drawFrame(time);
        }
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Slowly shifting pastel ambient glow layer, alternating Group A & Group B from top to bottom */}
      <div className="absolute inset-0 animate-pastel-shift">
        {/* Group A: Top-Left, Mid-Right, Bottom-Left */}
        <div className="absolute -top-16 -left-16 w-[380px] h-[340px] rounded-full bg-[#c4b5fd]/[0.14] blur-[120px] animate-neon-breath-a" />
        <div className="absolute top-[42%] -right-16 w-[380px] h-[340px] rounded-full bg-[#bae6fd]/[0.14] blur-[120px] animate-neon-breath-a" />
        <div className="absolute -bottom-20 left-[4%] w-[400px] h-[340px] rounded-full bg-[#fbcfe8]/[0.14] blur-[120px] animate-neon-breath-a" />

        {/* Group B (opposite phase): Top-Right, Mid-Left, Bottom-Right */}
        <div className="absolute -top-16 -right-16 w-[380px] h-[340px] rounded-full bg-[#a7f3d0]/[0.14] blur-[120px] animate-neon-breath-b" />
        <div className="absolute top-[42%] -left-16 w-[380px] h-[340px] rounded-full bg-[#fde68a]/[0.13] blur-[120px] animate-neon-breath-b" />
        <div className="absolute -bottom-20 right-[4%] w-[400px] h-[340px] rounded-full bg-[#ddd6fe]/[0.14] blur-[120px] animate-neon-breath-b" />
      </div>

      {/* Stars + alternating pastel neon orbs + slow lo-fi rain canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
