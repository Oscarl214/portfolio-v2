'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

interface Dot {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

const FOCAL_X = 0.46;

const StipplePortrait = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({
    x: -999,
    y: -999,
    rx: -999,
    ry: -999,
    revealRadius: 0,
    inside: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;

    const img = new window.Image();
    img.src = '/oscar-mountains.jpg';

    const buildDots = () => {
      const rect = container.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width * 0.44));
      h = Math.max(1, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample the exact right 44% of the full-bleed photo behind the canvas
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(rect.width));
      off.height = h;
      const offCtx = off.getContext('2d');
      if (!offCtx || !img.naturalWidth) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = off.width / off.height;
      let drawW = off.width;
      let drawH = off.height;
      let dx = 0;
      let dy = 0;

      if (imgAspect > boxAspect) {
        drawH = off.height;
        drawW = drawH * imgAspect;
        dx = -(drawW - off.width) * FOCAL_X;
      } else {
        drawW = off.width;
        drawH = drawW / imgAspect;
        dy = -(drawH - off.height) * 0.5;
      }

      offCtx.drawImage(img, dx, dy, drawW, drawH);

      const startX = Math.floor(off.width * 0.56);
      const data = offCtx.getImageData(startX, 0, w, h).data;

      const step = 4;
      const sampled: Dot[] = [];

      for (let y = 2; y < h; y += step) {
        for (let x = 2; x < w; x += step) {
          const idx = (y * w + x) * 4;
          const lum =
            (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) /
            255;

          const darkness = 1 - lum;
          if (darkness < 0.09 && Math.random() > 0.18) continue;

          const jx = x + (Math.random() - 0.5) * 2.2;
          const jy = y + (Math.random() - 0.5) * 2.2;
          sampled.push({
            hx: jx,
            hy: jy,
            x: jx,
            y: jy,
            vx: 0,
            vy: 0,
            r: 0.55 + darkness * 1.15,
            alpha: 0.18 + darkness * 0.68,
          });
        }
      }

      dots = sampled;
    };

    const onLoad = () => {
      buildDots();
    };

    if (img.complete && img.naturalWidth) {
      buildDots();
    } else {
      img.addEventListener('load', onLoad);
    }

    window.addEventListener('resize', buildDots);

    const animate = () => {
      const p = pointer.current;

      // Smoothly expand/contract the photo-reveal aperture and glide its center
      const targetRadius = p.inside ? Math.min(130, Math.max(88, w * 0.54)) : 0;
      p.revealRadius += (targetRadius - p.revealRadius) * 0.14;

      if (p.inside) {
        if (p.rx < -500) {
          p.rx = p.x;
          p.ry = p.y;
        } else {
          p.rx += (p.x - p.rx) * 0.22;
          p.ry += (p.y - p.ry) * 0.22;
        }
      }

      ctx.clearRect(0, 0, w, h);

      // 1. Cream paper veil covering the right 44% of the underlying photo
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#F3EFE6';
      ctx.fillRect(0, 0, w, h);

      // 2. Cut a soft feathered lens out of the veil to reveal the real Teton peaks behind
      if (p.revealRadius > 0.8 && p.rx > -500) {
        ctx.globalCompositeOperation = 'destination-out';
        const grad = ctx.createRadialGradient(
          p.rx,
          p.ry,
          p.revealRadius * 0.35,
          p.rx,
          p.ry,
          p.revealRadius
        );
        grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
        grad.addColorStop(0.68, 'rgba(0, 0, 0, 0.92)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.rx, p.ry, p.revealRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }

      // 3. Draw reactive stipple ink dots that scatter around the revealed photo aperture
      const repelRadius = Math.max(96, p.revealRadius * 1.12);
      const clearInner = p.revealRadius * 0.72;
      const clearOuter = p.revealRadius * 1.05;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (p.inside) {
          const dx = d.x - p.x;
          const dy = d.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 4.4;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        // Spring cleanly back to home pixel when cursor moves away
        d.vx += (d.hx - d.x) * 0.085;
        d.vy += (d.hy - d.y) * 0.085;
        d.vx *= 0.82;
        d.vy *= 0.82;

        d.x += d.vx;
        d.y += d.vy;

        // Fade dots cleanly inside the transparent photo aperture so the underlying image stays sharp
        let alphaFactor = 1;
        if (p.revealRadius > 0.8 && p.rx > -500) {
          const rdx = d.x - p.rx;
          const rdy = d.y - p.ry;
          const rDist = Math.sqrt(rdx * rdx + rdy * rdy);
          if (rDist < clearOuter) {
            alphaFactor = Math.max(
              0,
              (rDist - clearInner) / Math.max(1, clearOuter - clearInner)
            );
          }
        }

        if (alphaFactor <= 0.02) continue;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(22, 25, 22, ${d.alpha * alphaFactor})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildDots);
      img.removeEventListener('load', onLoad);
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointer.current.x = clientX - rect.left;
    pointer.current.y = clientY - rect.top;
    pointer.current.inside = true;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    updatePointer(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    pointer.current.inside = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length > 0) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    pointer.current.inside = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-alpine-cream shadow-2xl shadow-alpine-ink/10 border border-alpine-ink/10"
    >
      {/* Full-bleed underlying photograph: left 56% stays crisp, right 44% reveals through the stipple lens */}
      <Image
        src="/oscar-mountains.jpg"
        alt="Oscar Leal standing in front of the Grand Teton mountains at golden hour"
        fill
        unoptimized
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover object-[46%_center]"
      />

      {/* Right 44%: interactive stipple veil that scatters & reveals the photograph underneath on hover */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchMove}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="absolute inset-y-0 right-0 w-[44%] h-full border-l border-alpine-ink/10 cursor-crosshair touch-none"
      />

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <span className="px-3 py-1.5 rounded-full bg-alpine-obsidian/80 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.16em] text-alpine-cream">
          Grand Teton · WY
        </span>
        <span className="px-3 py-1.5 rounded-full bg-alpine-cream/90 border border-alpine-ink/10 font-mono text-[10px] uppercase tracking-[0.16em] text-alpine-ink">
          Hover to reveal ↗
        </span>
      </div>
    </div>
  );
};

export default StipplePortrait;
