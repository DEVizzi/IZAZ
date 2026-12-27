import { useEffect, useRef } from 'react';
import type { PortfolioMode } from '../data/portfolioData';

interface HeroCanvasProps {
  mode: PortfolioMode;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  useSecondary: boolean;
}

interface Palette {
  primary: [number, number, number];
  secondary: [number, number, number];
}

const MODE_PALETTES: Record<PortfolioMode, Palette> = {
  security: {
    primary: [34, 211, 238], // Electric Cyan
    secondary: [16, 185, 129], // Emerald
  },
  creative: {
    primary: [245, 158, 11], // Warm Amber
    secondary: [139, 92, 246], // Violet
  },
  all: {
    primary: [34, 211, 238], // Cyan
    secondary: [245, 158, 11], // Amber
  },
};

/**
 * Lightweight, GPU-friendly HTML5 Canvas geometric node/mesh backdrop.
 * - Subtly reacts to pointer movement on fine-pointer devices
 * - Smoothly interpolates palette when switching Security / Creative / All mode
 * - Pauses automatically when off-screen (IntersectionObserver) or tab hidden
 * - Degrades gracefully on mobile (lower node density) and respects prefers-reduced-motion
 */
export function HeroCanvas({ mode }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<PortfolioMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: NodePoint[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const pointer = { x: -9999, y: -9999, active: false };
    const currentPrimary: [number, number, number] = [...MODE_PALETTES[modeRef.current].primary];
    const currentSecondary: [number, number, number] = [...MODE_PALETTES[modeRef.current].secondary];

    const seedNodes = () => {
      const isCompact = width < 640;
      const count = isCompact ? 22 : width < 1024 ? 36 : 52;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isCompact ? 0.25 : 0.36),
        vy: (Math.random() - 0.5) * (isCompact ? 0.25 : 0.36),
        radius: 1.4 + (idx % 3) * 0.75,
        phase: Math.random() * Math.PI * 2,
        useSecondary: idx % 3 === 0,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 320);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
      if (prefersReducedMotion) {
        drawFrame(0, false);
      }
    };

    const lerpChannel = (curr: [number, number, number], target: [number, number, number], factor: number) => {
      curr[0] += (target[0] - curr[0]) * factor;
      curr[1] += (target[1] - curr[1]) * factor;
      curr[2] += (target[2] - curr[2]) * factor;
    };

    const drawFrame = (time: number, advance: boolean) => {
      const target = MODE_PALETTES[modeRef.current];
      const blend = advance ? 0.06 : 1;
      lerpChannel(currentPrimary, target.primary, blend);
      lerpChannel(currentSecondary, target.secondary, blend);

      ctx.clearRect(0, 0, width, height);

      // Ambient radial aura softly anchored in upper-right and lower-left
      const pStr = `${Math.round(currentPrimary[0])}, ${Math.round(currentPrimary[1])}, ${Math.round(currentPrimary[2])}`;
      const sStr = `${Math.round(currentSecondary[0])}, ${Math.round(currentSecondary[1])}, ${Math.round(currentSecondary[2])}`;

      const grad1 = ctx.createRadialGradient(width * 0.78, height * 0.22, 10, width * 0.78, height * 0.22, width * 0.48);
      grad1.addColorStop(0, `rgba(${pStr}, 0.14)`);
      grad1.addColorStop(1, 'rgba(7, 9, 15, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(width * 0.16, height * 0.78, 10, width * 0.16, height * 0.78, width * 0.42);
      grad2.addColorStop(0, `rgba(${sStr}, 0.10)`);
      grad2.addColorStop(1, 'rgba(7, 9, 15, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const maxDist = width < 640 ? 115 : 152;
      const pointerDist = 175;

      // Advance node positions
      if (advance) {
        for (const node of nodes) {
          if (pointer.active && !isCoarsePointer) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 900 && distSq < pointerDist * pointerDist) {
              const pull = 0.00009;
              node.vx += dx * pull;
              node.vy += dy * pull;
            }
          }

          // Gentle velocity damping
          node.vx *= 0.996;
          node.vy *= 0.996;

          // Maintain slight drift so constellation stays alive
          const speed = Math.hypot(node.vx, node.vy);
          if (speed < 0.12) {
            node.vx += Math.cos(time * 0.0005 + node.phase) * 0.006;
            node.vy += Math.sin(time * 0.0005 + node.phase) * 0.006;
          } else if (speed > 0.75) {
            node.vx = (node.vx / speed) * 0.75;
            node.vy = (node.vy / speed) * 0.75;
          }

          node.x += node.vx;
          node.y += node.vy;

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      // Draw edges between nearby nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            const color = a.useSecondary && b.useSecondary ? sStr : pStr;
            ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Pointer proximity filaments
        if (pointer.active && !isCoarsePointer) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < pointerDist) {
            const alpha = (1 - pDist / pointerDist) * 0.34;
            ctx.strokeStyle = `rgba(${a.useSecondary ? sStr : pStr}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp nodes
      for (const node of nodes) {
        const pulse = advance ? 0.78 + 0.22 * Math.sin(time * 0.0018 + node.phase) : 0.9;
        const color = node.useSecondary ? sStr : pStr;
        ctx.fillStyle = `rgba(${color}, ${(0.72 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (!isVisible || !isTabVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }
      drawFrame(time, true);
      rafId = window.requestAnimationFrame(loop);
    };

    const startIfReady = () => {
      if (!prefersReducedMotion && isVisible && isTabVisible && rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startIfReady();
      } else {
        stopLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startIfReady();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    if (prefersReducedMotion) {
      drawFrame(0, false);
    } else {
      startIfReady();
    }

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Re-render static frame immediately on mode change if reduced motion is enabled
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      window.dispatchEvent(new Event('resize'));
    }
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
