import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

type CursorVariant = 'default' | 'pointer' | 'magnetic' | 'card';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);
  isLightRef.current = isLight;
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let isVisible = false;
    let currentVariant: CursorVariant = 'default';

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let trailX = -100;
    let trailY = -100;

    const applyVariantStyles = (variant: CursorVariant) => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      const trail = trailRef.current;
      if (!dot || !ring || !trail) return;

      const lightMode = isLightRef.current;

      if (variant === 'card') {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(1.35)`;
        ring.style.width = '58px';
        ring.style.height = '58px';
        ring.style.borderColor = lightMode ? 'rgba(109, 40, 217, 0.85)' : 'rgba(192, 132, 252, 0.85)';
        ring.style.backgroundColor = lightMode ? 'rgba(124, 58, 237, 0.1)' : 'rgba(139, 92, 246, 0.14)';
        ring.style.boxShadow = lightMode
          ? '0 0 24px rgba(124, 58, 237, 0.3), inset 0 0 10px rgba(14, 165, 233, 0.15)'
          : '0 0 30px rgba(139, 92, 246, 0.45), inset 0 0 14px rgba(56, 189, 248, 0.2)';
        trail.style.opacity = isVisible ? '0.6' : '0';
      } else if (variant === 'magnetic') {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(0.75)`;
        ring.style.width = '50px';
        ring.style.height = '50px';
        ring.style.borderColor = lightMode ? 'rgba(14, 165, 233, 0.85)' : 'rgba(56, 189, 248, 0.8)';
        ring.style.backgroundColor = lightMode ? 'rgba(124, 58, 237, 0.12)' : 'rgba(168, 85, 247, 0.16)';
        ring.style.boxShadow = lightMode ? '0 0 20px rgba(124, 58, 237, 0.32)' : '0 0 26px rgba(168, 85, 247, 0.5)';
        trail.style.opacity = isVisible ? '0.7' : '0';
      } else if (variant === 'pointer') {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(1.2)`;
        ring.style.width = '42px';
        ring.style.height = '42px';
        ring.style.borderColor = lightMode ? 'rgba(124, 58, 237, 0.85)' : 'rgba(168, 85, 247, 0.85)';
        ring.style.backgroundColor = lightMode ? 'rgba(124, 58, 237, 0.1)' : 'rgba(168, 85, 247, 0.12)';
        ring.style.boxShadow = lightMode ? '0 0 18px rgba(124, 58, 237, 0.28)' : '0 0 22px rgba(168, 85, 247, 0.4)';
        trail.style.opacity = isVisible ? '0.55' : '0';
      } else {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(1)`;
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = lightMode ? 'rgba(124, 58, 237, 0.65)' : 'rgba(139, 92, 246, 0.58)';
        ring.style.backgroundColor = lightMode ? 'rgba(124, 58, 237, 0.06)' : 'rgba(139, 92, 246, 0.04)';
        ring.style.boxShadow = lightMode ? '0 0 14px rgba(124, 58, 237, 0.2)' : '0 0 16px rgba(139, 92, 246, 0.25)';
        trail.style.opacity = isVisible ? '0.45' : '0';
      }
    };

    const detectVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="magnetic"]')) {
        return 'magnetic';
      }
      if (target.closest('a, button, [role="button"], [role="tab"], input, textarea, select')) {
        return 'pointer';
      }
      if (target.closest('[data-cursor="project-card"]')) {
        return 'card';
      }
      return 'default';
    };

    const setVisibility = (visible: boolean) => {
      isVisible = visible;
      if (dotRef.current) dotRef.current.style.opacity = visible ? '1' : '0';
      if (ringRef.current) ringRef.current.style.opacity = visible ? '1' : '0';
      if (trailRef.current) trailRef.current.style.opacity = visible ? '0.45' : '0';
      document.body.classList.toggle('custom-cursor-active', visible);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisibility(false);
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        ringX = targetX;
        ringY = targetY;
        trailX = targetX;
        trailY = targetY;
        setVisibility(true);
      }

      currentVariant = detectVariant(e.target);
      applyVariantStyles(currentVariant);
    };

    const onPointerLeave = () => setVisibility(false);
    const onTouchStart = () => {
      setVisibility(false);
      setEnabled(false);
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      trailX += (ringX - trailX) * 0.14;
      trailY += (ringY - trailY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('touchstart', onTouchStart);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [shouldReduceMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] overflow-hidden">
      {/* Subtle Glowing Trail */}
      <div
        ref={trailRef}
        style={{ opacity: 0, transition: 'opacity 0.25s ease-out' }}
        className="fixed left-0 top-0 h-14 w-14 rounded-full bg-violet-500/20 blur-md will-change-transform"
      />

      {/* Trailing Glowing Ring */}
      <div
        ref={ringRef}
        style={{
          opacity: 0,
          width: '32px',
          height: '32px',
          transition:
            'width 0.2s ease-out, height 0.2s ease-out, border-color 0.2s ease-out, background-color 0.2s ease-out, box-shadow 0.2s ease-out, opacity 0.2s ease-out',
        }}
        className="fixed left-0 top-0 rounded-full border border-violet-500/55 will-change-transform"
      />

      {/* Core Glowing Dot */}
      <div
        ref={dotRef}
        style={{
          opacity: 0,
          transition: 'opacity 0.18s ease-out',
        }}
        className="fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-violet-400 light:bg-violet-600 shadow-[0_0_12px_rgba(168,85,247,0.95)] light:shadow-[0_0_10px_rgba(109,40,217,0.7)] will-change-transform"
      />
    </div>
  );
}
