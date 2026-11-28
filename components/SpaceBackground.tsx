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

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  thickness: number;
}

export function SpaceBackground() {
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
    const shootingStars: ShootingStar[] = [];
    let nextShootTime = 1000 + Math.random() * 1600;

    const initStars = () => {
      stars.length = 0;
      // Rich, densely populated white starfield matching zickrian.dev
      const count = Math.min(1450, Math.max(550, Math.floor((width * height) / 1350)));

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const isBright = roll < 0.24;
        const isMid = roll < 0.62;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: isBright ? 2.0 : isMid ? 1.4 : 1.0,
          baseAlpha: isBright
            ? 0.82 + Math.random() * 0.18
            : isMid
              ? 0.48 + Math.random() * 0.34
              : 0.26 + Math.random() * 0.26,
          speed: 0.0008 + Math.random() * 0.002,
          phase: Math.random() * Math.PI * 2,
          isCross: roll < 0.035,
        });
      }
    };

    const spawnShootingStar = () => {
      // Diagonal asteroid/meteor streaking from upper-left to lower-right
      const startFromTop = Math.random() < 0.7;
      const startX = startFromTop
        ? Math.random() * width * 0.88
        : -24;
      const startY = startFromTop
        ? Math.random() * height * 0.55
        : Math.random() * height * 0.65;

      const speed = 8.5 + Math.random() * 5.5;
      // Down-right diagonal angle (~28° to 40°)
      const angle = (28 + Math.random() * 12) * (Math.PI / 180);

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 85,
        life: 0,
        maxLife: 34 + Math.random() * 24,
        thickness: 1.2 + Math.random() * 0.6,
      });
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
      initStars();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Dense crisp white/gray starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(time * s.speed + s.phase);
        const alpha = (s.baseAlpha * twinkle).toFixed(3);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;

        if (s.isCross) {
          const px = Math.round(s.x);
          const py = Math.round(s.y);
          ctx.fillRect(px - 2, py, 5, 1);
          ctx.fillRect(px, py - 2, 1, 5);
        } else {
          ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
        }
      }

      // 2. Frequent diagonal shooting stars / asteroids (upper-left -> lower-right)
      if (!prefersReducedMotion) {
        if (time >= nextShootTime) {
          spawnShootingStar();
          nextShootTime = time + 2000 + Math.random() * 2400;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;

          const progress = st.life / st.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.9;

          const mag = Math.hypot(st.vx, st.vy) || 1;
          const tailX = st.x - (st.vx / mag) * st.length;
          const tailY = st.y - (st.vy / mag) * st.length;

          const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.3, `rgba(226, 238, 255, ${(alpha * 0.65).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = st.thickness;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Bright head glint
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.2).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.thickness * 0.95, 0, Math.PI * 2);
          ctx.fill();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#09090b]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
