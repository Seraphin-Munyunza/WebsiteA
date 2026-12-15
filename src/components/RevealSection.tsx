import React, { useEffect, useRef, useState } from 'react';

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const RevealSection: React.FC<RevealSectionProps> = ({
  id,
  className = '',
  children,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight || 800;
    // Trigger at 50% of the section, capped gently if the section is taller than the viewport
    const effectiveThreshold = Math.min(
      0.5,
      Math.max(0.15, (viewportH * 0.45) / Math.max(rect.height, 1))
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= effectiveThreshold) {
            setIsVisible(true);
            observer.disconnect();
          }
        }
      },
      {
        threshold: [effectiveThreshold, 0.5],
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0,0,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </section>
  );
};
