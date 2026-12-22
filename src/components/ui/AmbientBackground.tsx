import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'purple' | 'blue' | 'pink';
  alpha: number;
}

export function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);
  isLightRef.current = isLight;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 28, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 28, mass: 0.45 });

  // Scroll-linked subtle parallax depth for ambient gradient orbs
  const { scrollYProgress } = useScroll();
  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [0, -110]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mouseX.set(e.clientX - 300);
      mouseY.set(e.clientY - 300);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  // Lightweight interactive particle canvas (same physics & layout in both themes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isSmallScreen = width < 768;
    const particleCount = isSmallScreen ? 22 : 44;

    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const hues: ParticleNode['hue'][] = ['purple', 'blue', 'purple', 'pink'];
    const particles: ParticleNode[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: 1.2 + Math.random() * 1.8,
      hue: hues[i % hues.length],
      alpha: 0.28 + Math.random() * 0.45,
    }));

    const darkColorMap: Record<ParticleNode['hue'], string> = {
      purple: '168, 85, 247',
      blue: '56, 189, 248',
      pink: '236, 72, 153',
    };

    const lightColorMap: Record<ParticleNode['hue'], string> = {
      purple: '124, 58, 237',
      blue: '14, 165, 233',
      pink: '219, 39, 119',
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const lightMode = isLightRef.current;
      const colorMap = lightMode ? lightColorMap : darkColorMap;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle interactive attraction/repulsion near pointer
        if (pointer.active && !isSmallScreen) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          const maxDist = 155;
          if (distSq < maxDist * maxDist && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxDist) * 0.025;
            p.vx -= (dx / dist) * force;
            p.vy -= (dy / dist) * force;
          }
        }

        // Clamp velocity so motion stays calm
        p.vx = Math.max(-0.65, Math.min(0.65, p.vx * 0.995));
        p.vy = Math.max(-0.65, Math.min(0.65, p.vy * 0.995));

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const particleAlpha = lightMode ? Math.min(0.75, p.alpha * 1.15) : p.alpha;

        // Draw glowing particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorMap[p.hue]}, ${particleAlpha})`;
        ctx.fill();

        // Subtle constellation lines on desktop
        if (!isSmallScreen) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 115 * 115) {
              const factor = lightMode ? 0.16 : 0.11;
              const lineAlpha = (1 - Math.sqrt(d2) / 115) * factor;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = lightMode
                ? `rgba(124, 58, 237, ${lineAlpha})`
                : `rgba(139, 92, 246, ${lineAlpha})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-65 light:opacity-80" />

      {/* Radial vignette fade (matches theme base color) */}
      <div
        className={`absolute inset-0 ${
          isLight
            ? 'bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,transparent_20%,#F8FAFC_96%)]'
            : 'bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,transparent_20%,#050816_96%)]'
        }`}
      />

      {/* Scroll-parallax ambient gradient orbs (Purple, Violet, Electric Blue, Subtle Pink) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb1Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 28, -18, 0], scale: [1, 1.06, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -left-32 h-[540px] w-[540px] rounded-full bg-violet-600/18 light:bg-violet-400/20 blur-[135px]"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb2Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -32, 22, 0], scale: [1, 0.95, 1.08, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[24%] -right-40 h-[520px] w-[520px] rounded-full bg-sky-500/12 light:bg-sky-400/18 blur-[145px]"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { y: orb3Y }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 22, -24, 0] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-44 left-[26%] h-[500px] w-[500px] rounded-full bg-purple-600/15 light:bg-purple-400/18 blur-[140px]"
      />

      {/* Subtle pink edge accent glow */}
      <div className="absolute top-[55%] -left-36 h-[380px] w-[380px] rounded-full bg-pink-500/10 light:bg-pink-400/14 blur-[140px]" />

      {/* Interactive floating particle canvas */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-90"
        />
      )}

      {/* Mouse-following dual-tone ambient spotlight */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className={`hidden lg:block fixed top-0 left-0 h-[600px] w-[600px] rounded-full ${
            isLight
              ? 'bg-[radial-gradient(circle,rgba(124,58,237,0.09)_0%,rgba(14,165,233,0.05)_35%,transparent_70%)]'
              : 'bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,rgba(56,189,248,0.05)_35%,transparent_70%)]'
          }`}
        />
      )}
    </div>
  );
}
