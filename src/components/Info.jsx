import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../data/mockData';
import gsap from 'gsap';

export default function Info() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(el.querySelectorAll('.info-fade'),
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 1.0, stagger: 0.15, ease: 'power3.out' }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (el) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      id="info"
      className="section-padding"
      style={{
        backgroundColor: '#0E0D0C',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '80px',
            alignItems: 'center',
          }}
          className="info-layout"
        >
          {/* Portrait Image */}
          <div
            className="info-fade"
            style={{
              width: '100%',
              aspectRatio: '3/4',
              overflow: 'hidden',
              backgroundColor: '#1B1A18',
              border: '1px solid rgba(42, 40, 37, 0.3)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200"
              alt="Elena Vance Portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(100%) contrast(110%) brightness(85%)',
              }}
            />
          </div>

          {/* Biography Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <span
              className="info-fade"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.2em',
                color: '#C9A876',
              }}
            >
              ABOUT THE ARTIST
            </span>
            
            <h2
              className="info-fade"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#EDE9E3',
                lineHeight: '1.2',
              }}
            >
              Making the invisible seen, and the silent heard.
            </h2>

            <p
              className="info-fade"
              style={{
                fontSize: '1.1rem',
                lineHeight: '1.7',
                color: '#EDE9E3',
              }}
            >
              {personalInfo.bio}
            </p>

            <p
              className="info-fade"
              style={{
                fontSize: '0.95rem',
                lineHeight: '1.6',
                color: '#9A948C',
              }}
            >
              She believes that the best stories are found not in loud declarations, but in the quiet margins. Her films are characterized by long-take visuals, minimal camera movement, and natural ambient soundscapes that invite the viewer to fully inhabit the environment.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .info-layout {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
