import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CurtainWipeProps {
  children: React.ReactNode;
}

export default function CurtainWipe({ children }: CurtainWipeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [displayChildren, setDisplayChildren] = useState(children);

  useEffect(() => {
    // Show initial content without animation
    setDisplayChildren(children);
  }, []);

  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"], button[data-nav]');

    const handleNavClick = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const href = target.getAttribute('href') || target.getAttribute('data-target');
      if (!href || !href.startsWith('#')) return;

      e.preventDefault();
      const sectionId = href.slice(1);

      // Animate curtain in
      const tl = gsap.timeline();
      tl.to(panelRef.current, {
        duration: 1.2,
        ease: 'power3.inOut',
        y: '0%',
        onStart: () => {
          if (containerRef.current) {
            containerRef.current.style.pointerEvents = 'auto';
          }
        },
      })
        .to(
          textRef.current,
          {
            duration: 0.8,
            ease: 'power2.out',
            opacity: 1,
            scale: 1,
          },
          '-=0.8'
        )
        .add(() => {
          // Scroll to section
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'auto' });
          }
        })
        .to(textRef.current, {
          duration: 0.4,
          opacity: 0,
          scale: 0.8,
          delay: 0.3,
        })
        .to(panelRef.current, {
          duration: 1.0,
          ease: 'power3.inOut',
          y: '-100%',
          onComplete: () => {
            if (containerRef.current) {
              containerRef.current.style.pointerEvents = 'none';
            }
            gsap.set(panelRef.current, { y: '100%' });
            gsap.set(textRef.current, { opacity: 0, scale: 0.8 });
          },
        });
    };

    links.forEach((link) => {
      link.addEventListener('click', handleNavClick);
    });

    return () => {
      links.forEach((link) => {
        link.removeEventListener('click', handleNavClick);
      });
    };
  }, [displayChildren]);

  // Update children without triggering curtain
  useEffect(() => {
    setDisplayChildren(children);
  }, [children]);

  return (
    <>
      {displayChildren}

      {/* Curtain Overlay */}
      <div
        ref={containerRef}
        className="curtain-container"
        style={{ pointerEvents: 'none' }}
      >
        <div ref={panelRef} className="curtain-panel">
          <div ref={textRef} className="curtain-text">
            A
          </div>
        </div>
      </div>
    </>
  );
}
