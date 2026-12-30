'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { IoArrowDown, IoArrowUpOutline } from 'react-icons/io5';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  alpha: number;
  gold: boolean;
}

const MountainHero3D = () => {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.12]);

  // Smooth spring-driven 3D pointer parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.8 });

  const photoRotateY = useTransform(smoothX, [-1, 1], [-2.2, 2.2]);
  const photoRotateX = useTransform(smoothY, [-1, 1], [1.6, -1.6]);
  const photoShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const photoShiftY = useTransform(smoothY, [-1, 1], [-9, 9]);

  const textShiftX = useTransform(smoothX, [-1, 1], [8, -8]);
  const textShiftY = useTransform(smoothY, [-1, 1], [5, -5]);

  // Interactive 3D projected particle field (alpenglow motes floating in depth)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const COUNT = 175;
    const DEPTH = 900;
    const FOCAL = 460;

    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: (Math.random() - 0.5) * 1800,
          y: (Math.random() - 0.5) * 1100,
          z: Math.random() * DEPTH,
          vx: (Math.random() - 0.35) * 0.24,
          vy: (Math.random() - 0.55) * 0.16,
          vz: -0.25 - Math.random() * 0.45,
          size: 0.9 + Math.random() * 2.1,
          alpha: 0.18 + Math.random() * 0.52,
          gold: Math.random() > 0.38,
        });
      }
    };

    resize();
    seed();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const px = (pointerRef.current.x - 0.5) * width;
      const py = (pointerRef.current.y - 0.5) * height;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Recycle particles smoothly in 3D volume
        if (p.z <= 20) {
          p.z = DEPTH;
          p.x = (Math.random() - 0.5) * 1800;
          p.y = (Math.random() - 0.5) * 1100;
        }
        if (p.x > 1000) p.x = -1000;
        if (p.x < -1000) p.x = 1000;
        if (p.y > 650) p.y = -650;
        if (p.y < -650) p.y = 650;

        // 3D perspective projection shifted gently by pointer parallax
        const scale = FOCAL / (FOCAL + p.z);
        const sx = cx + (p.x - px * 0.18) * scale;
        const sy = cy + (p.y - py * 0.14) * scale;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          continue;
        }

        // Subtle interactive breeze repulsion near pointer
        if (pointerRef.current.active) {
          const mx = pointerRef.current.x * width;
          const my = pointerRef.current.y * height;
          const dx = sx - mx;
          const dy = sy - my;
          const distSq = dx * dx + dy * dy;
          if (distSq < 22000 && distSq > 1) {
            const force = (1 - Math.sqrt(distSq) / 148) * 1.4;
            p.x += (dx / Math.sqrt(distSq)) * force;
            p.y += (dy / Math.sqrt(distSq)) * force;
          }
        }

        const radius = Math.max(0.5, p.size * scale * 1.35);
        const depthFade = Math.min(1, (DEPTH - p.z) / 240) * Math.min(1, p.z / 120);
        const finalAlpha = p.alpha * depthFade;

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(231, 196, 133, ${finalAlpha})`
          : `rgba(243, 239, 230, ${finalAlpha * 0.85})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, active: true };
    rawX.set(nx * 2 - 1);
    rawY.set(ny * 2 - 1);
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden perspective-1400"
    >
      {/* 3D Mouse-Tilt Mountain Stage */}
      <motion.div
        style={{
          y: bgScrollY,
          x: photoShiftX,
          rotateX: photoRotateX,
          rotateY: photoRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="absolute -inset-4 will-change-transform"
      >
        <motion.div style={{ y: photoShiftY }} className="relative w-full h-full">
          <div className="absolute inset-x-0 -top-[22%] bottom-0 md:inset-0">
            <Image
              src="/oscar-mountains.jpg"
              alt="Oscar Leal standing in front of sunlit mountain peaks"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-[32%_26%] md:object-[center_24%]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Interactive 3D Alpenglow Particle Atmosphere */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-[4]"
      />

      {/* Top subtle sky scrim for navigation contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 md:h-36 z-[5] bg-gradient-to-b from-alpine-obsidian/65 via-alpine-obsidian/20 to-transparent"
      />

      {/* Bottom meadow gradient so Oscar and the golden peaks stay unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] md:h-[62%] z-[5] bg-gradient-to-t from-alpine-obsidian via-alpine-obsidian/85 md:via-alpine-obsidian/80 to-transparent"
      />

      {/* Subtle 35mm film texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] alpine-grain opacity-[0.05] mix-blend-overlay"
      />

      {/* Foreground 3D-Offset Editorial Lockup */}
      <motion.div
        style={{ opacity: textOpacity, x: textShiftX, y: textShiftY }}
        className="relative z-10 max-w-[1380px] w-full mx-auto px-6 md:px-10 pb-9 md:pb-16 pt-40 md:pt-48 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-3 md:space-y-4"
          >
            <div className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-alpine-gold shrink-0" />
              <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.22em] text-alpine-goldLight">
                Dallas, TX · Email, Customer Data &amp; Web Integrations
              </p>
            </div>

            <h1 className="text-[30px] sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.04] text-alpine-cream">
              Oscar Leal{' '}
              <span className="font-normal text-alpine-goldLight">|</span>{' '}
              Marketing Technology Developer
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 lg:pl-6 space-y-4 md:space-y-6"
          >
            <p className="text-sm sm:text-base text-alpine-cream/90 leading-relaxed max-w-md">
              I connect email, customer data and web tools so marketing teams
              can launch faster and reach the right customers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-alpine-cream text-alpine-obsidian text-[13px] sm:text-sm font-semibold hover:bg-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
              >
                <span>View case studies</span>
                <IoArrowDown aria-hidden="true" className="text-sm sm:text-base" />
              </a>
              <a
                href="/OscarLealResume2026V2.pdf"
                download="OscarLealResume2026V2.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full border border-white/30 bg-alpine-obsidian/55 backdrop-blur-md text-alpine-cream text-[13px] sm:text-sm font-medium hover:border-alpine-gold hover:text-alpine-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpine-gold focus-visible:ring-offset-2 focus-visible:ring-offset-alpine-obsidian"
              >
                <span>Download resume</span>
                <IoArrowUpOutline aria-hidden="true" className="rotate-45 text-sm" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default MountainHero3D;
