import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks } from '../../data/portfolioData';

/**
 * ScrollProgress
 * --------------
 * Provides a top glowing scroll progress bar, a compact side section rail
 * on wide viewports, and a floating "Back to Top" button.
 */
export default function ScrollProgress({ activeSection }) {
  const barRef = useRef(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
      setShowTopBtn(scrollTop > 360);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={barRef} className="scroll-progress-bar" />
      </div>

      <nav className="scroll-section-rail" aria-label="Section Scroll Progress">
        {navLinks.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`scroll-rail-dot ${isActive ? 'is-active' : ''}`}
              aria-label={`Scroll to ${item.label}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="scroll-rail-label">{item.label}</span>
              <span className="scroll-rail-pip" aria-hidden="true" />
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        className={`scroll-top-btn ${showTopBtn ? 'is-visible' : ''}`}
        onClick={handleScrollToTop}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
