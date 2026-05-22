import { useEffect, useRef } from 'react';

// Spotlight colour per section id (R, G, B)
const SECTION_COLORS: Record<string, [number, number, number]> = {
  skills:   [12,  12,  12],   // dark on white bg
  projects: [118, 33,  176],  // brand purple
  blog:     [118, 33,  176],  // brand purple
  contact:  [190, 76,  0],    // ember orange
};
const DEFAULT_COLOR: [number, number, number] = [118, 33, 176]; // brand purple

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function SpotlightCursor() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only activate on pointer (mouse/trackpad) devices
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    let targetX = -1000, targetY = -1000;
    let curX    = -1000, curY    = -1000;

    let [tR, tG, tB] = DEFAULT_COLOR;
    let [cR, cG, cB] = DEFAULT_COLOR;

    let frameId: number;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY);

      // Actionable element → yellow
      if (el?.closest('a, button, [role="button"]')) {
        [tR, tG, tB] = [255, 220, 0];
        return;
      }

      // Otherwise use section colour
      const section = el?.closest('section[id]') as HTMLElement | null;
      const id = section?.id ?? '';
      [tR, tG, tB] = SECTION_COLORS[id] ?? DEFAULT_COLOR;
    };

    const onMouseLeave = () => {
      targetX = -1000;
      targetY = -1000;
    };

    const tick = () => {
      frameId = requestAnimationFrame(tick);

      const dx = targetX - curX;
      const dy = targetY - curY;
      const dR = tR - cR, dG = tG - cG, dB = tB - cB;

      // Skip DOM write if nothing has meaningfully changed
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15 &&
          Math.abs(dR) < 0.5  && Math.abs(dG) < 0.5  && Math.abs(dB) < 0.5) return;

      curX = lerp(curX, targetX, 0.09);
      curY = lerp(curY, targetY, 0.09);

      // Smoothly lerp colour between sections
      cR = lerp(cR, tR, 0.04);
      cG = lerp(cG, tG, 0.04);
      cB = lerp(cB, tB, 0.04);

      const r = Math.round(cR);
      const g = Math.round(cG);
      const b = Math.round(cB);

      overlay.style.background = [
        `radial-gradient(circle 70px at ${curX}px ${curY}px,`,
        `  rgba(${r},${g},${b},0.85)  0%,`,
        `  rgba(${r},${g},${b},0.40) 30%,`,
        `  rgba(${r},${g},${b},0.10) 60%,`,
        `  transparent              100%)`,
      ].join(' ');
    };

    frameId = requestAnimationFrame(tick);
    window.addEventListener('mousemove',  onMouseMove,  { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove',    onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{
        position:      'fixed',
        inset:         0,
        pointerEvents: 'none',
        zIndex:        9999,
      }}
    />
  );
}
