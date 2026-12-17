import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], .glass-card-interactive, label';
const TEXT_INPUT_SELECTOR = 'input, textarea';

/**
 * Custom AI-inspired dual-layer cursor (precision core + smooth trailing ring)
 * enabled only on desktop fine-pointer devices when reduced-motion is off.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const pos = {
      targetX: -100,
      targetY: -100,
      ringX: -100,
      ringY: -100,
      visible: false,
    };

    let rafId = 0;

    const updateClasses = (target) => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring || !(target instanceof Element)) return;

      const isText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
      const isInteractive = !isText && Boolean(target.closest(INTERACTIVE_SELECTOR));

      ring.classList.toggle('is-text', isText);
      dot.classList.toggle('is-text', isText);
      ring.classList.toggle('is-hovering', isInteractive);
      dot.classList.toggle('is-hovering', isInteractive);
    };

    const onMouseMove = (event) => {
      pos.targetX = event.clientX;
      pos.targetY = event.clientY;

      if (!pos.visible) {
        pos.ringX = event.clientX;
        pos.ringY = event.clientY;
        pos.visible = true;
        dotRef.current?.classList.add('is-visible');
        ringRef.current?.classList.add('is-visible');
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.targetX}px, ${pos.targetY}px, 0)`;
      }

      updateClasses(event.target);
    };

    const onMouseDown = () => {
      dotRef.current?.classList.add('is-clicking');
      ringRef.current?.classList.add('is-clicking');
    };

    const onMouseUp = () => {
      dotRef.current?.classList.remove('is-clicking');
      ringRef.current?.classList.remove('is-clicking');
    };

    const onMouseLeave = () => {
      pos.visible = false;
      dotRef.current?.classList.remove('is-visible');
      ringRef.current?.classList.remove('is-visible');
    };

    const renderRing = () => {
      pos.ringX += (pos.targetX - pos.ringX) * 0.18;
      pos.ringY += (pos.targetY - pos.ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(renderRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(renderRing);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
