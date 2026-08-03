import React, { useEffect, useRef } from 'react';
import { featuredProjects } from '../data/mockData';
import gsap from 'gsap';

export default function WorkSection({ onSelectProject }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Fade-in titles and projects on scroll
    const items = containerRef.current.querySelectorAll('.work-item');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 1.0,
              ease: 'power3.out',
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    items.forEach((item) => {
      gsap.set(item, { opacity: 0, y: 50 });
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="work"
      className="section-padding"
      style={{
        backgroundColor: '#0E0D0C',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '80px' }}>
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
            SELECTED WORK
          </span>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: '#EDE9E3',
              maxWidth: '600px',
            }}
          >
            Stories captured in silence and shadow.
          </h2>
        </div>

        {/* Asymmetric Project Grid */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '160px',
          }}
        >
          {featuredProjects.map((project, idx) => {
            // Determine alignment and sizing styles based on index
            const isEven = idx % 2 === 0;
            const alignmentStyle = isEven
              ? { alignSelf: 'flex-start', width: '65%' }
              : { alignSelf: 'flex-end', width: '55%', marginTop: '-40px' };

            return (
              <div
                key={project.id}
                className="work-item"
                onClick={() => onSelectProject(project)}
                style={{
                  ...alignmentStyle,
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                {/* Poster container with custom cursor trigger */}
                <div
                  data-cursor="view"
                  className="poster-container"
                  style={{
                    width: '100%',
                    aspectRatio: isEven ? '16/10' : '4/5',
                    overflow: 'hidden',
                    position: 'relative',
                    backgroundColor: '#1B1A18',
                    border: '1px solid rgba(42, 40, 37, 0.3)',
                  }}
                >
                  <img
                    src={project.poster}
                    alt={project.title}
                    className="poster-img"
                    style={{
                      width: '100%',
                      height: '110%', // Sized larger to allow parallax movement
                      objectFit: 'cover',
                      filter: 'grayscale(35%) contrast(110%) brightness(85%)',
                      transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  {/* Subtle hover gradient/vignette */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(to top, rgba(14, 13, 12, 0.8) 0%, rgba(14, 13, 12, 0) 50%)',
                      opacity: 0.9,
                    }}
                  />
                  
                  {/* Floating Tag */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '24px',
                      right: '24px',
                      backgroundColor: 'rgba(14, 13, 12, 0.6)',
                      border: '1px solid rgba(237, 233, 227, 0.1)',
                      padding: '6px 12px',
                      borderRadius: '100px',
                      backdropFilter: 'blur(5px)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '9px',
                        letterSpacing: '0.15em',
                        color: '#EDE9E3',
                      }}
                    >
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Meta details */}
                <div style={{ marginTop: '24px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '16px',
                      marginBottom: '8px',
                    }}
                  >
                    <h3 style={{ fontSize: '1.75rem', color: '#EDE9E3' }}>
                      {project.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '11px',
                        color: '#9A948C',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: '14px',
                      color: '#9A948C',
                      maxWidth: '500px',
                      lineHeight: '1.5',
                    }}
                  >
                    {project.tagline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        .poster-container:hover .poster-img {
          transform: scale(1.05) translateY(-2%);
          filter: grayscale(0%) contrast(105%) brightness(95%);
        }
        @media (max-width: 768px) {
          .work-item {
            width: 100% !important;
            margin-top: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
