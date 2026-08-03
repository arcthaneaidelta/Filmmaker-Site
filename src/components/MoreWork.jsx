import React, { useEffect, useRef } from 'react';
import { moreWorkProjects } from '../data/mockData';
import gsap from 'gsap';

export default function MoreWork() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.grid-card');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Find all visible cards in this entry sweep and stagger them
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out'
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    );

    cards.forEach((card) => {
      gsap.set(card, { opacity: 0, y: 30 });
      observer.observe(card);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="more-work"
      className="section-padding"
      style={{
        backgroundColor: '#1B1A18', // Section break darker graphite background
        borderTop: '1px solid rgba(42, 40, 37, 0.4)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        {/* Section Title */}
        <div style={{ marginBottom: '60px' }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: '#C9A876',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            ARCHIVE & LABS
          </span>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#EDE9E3',
            }}
          >
            Additional Projects
          </h2>
        </div>

        {/* Poster Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '40px',
          }}
        >
          {moreWorkProjects.map((project) => (
            <div
              key={project.id}
              className="grid-card"
              data-cursor="view"
              style={{
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              {/* Thumbnail Container */}
              <div
                className="grid-thumb-container"
                style={{
                  width: '100%',
                  aspectRatio: '16/10',
                  overflow: 'hidden',
                  backgroundColor: '#0E0D0C',
                  border: '1px solid rgba(42, 40, 37, 0.3)',
                  position: 'relative',
                }}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(60%) brightness(80%)',
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="grid-thumb-img"
                />
                
                {/* Hover overlay with year/category */}
                <div
                  className="grid-card-overlay"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(14, 13, 12, 0.45)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#C9A876',
                      letterSpacing: '0.15em',
                      border: '1px solid #C9A876',
                      padding: '8px 16px',
                    }}
                  >
                    DEMO ONLY
                  </span>
                </div>
              </div>

              {/* Text Description */}
              <div
                style={{
                  marginTop: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <h3 style={{ fontSize: '1.25rem', color: '#EDE9E3' }}>{project.title}</h3>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    color: '#9A948C',
                    letterSpacing: '0.05em',
                  }}
                >
                  {project.category} · {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .grid-card:hover .grid-thumb-img {
          transform: scale(1.03);
          filter: grayscale(0%) brightness(95%);
        }
        .grid-card:hover .grid-card-overlay {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
