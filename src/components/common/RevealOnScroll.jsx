import { useEffect, useRef, useState } from 'react';

/**
 * RevealOnScroll
 * --------------
 * Triggers 3D perspective & blur-to-sharp entrance animations when scrolled into view.
 * Supports directional variants: "rise" | "left" | "right" | "scale".
 */
export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  variant = 'rise',
  once = false,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          const rect = entry.boundingClientRect;
          if (rect.top > window.innerHeight + 24 || rect.bottom < -40) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once]);

  const variantClass = variant && variant !== 'rise' ? `reveal-${variant}` : '';

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${variantClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
