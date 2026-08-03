import React, { useState, useEffect, useRef } from 'react';
import { Play, X, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';

export default function ProjectDetail({ project, onClose, onNextProject }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    // Elegant entry slide-up animation
    gsap.fromTo(modalRef.current,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power4.out' }
    );

    // Lock body scroll when modal is open
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          handleClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxIndex]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      yPercent: 100,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: onClose
    });
  };

  const navigateLightbox = (direction) => {
    if (lightboxIndex === null) return;
    const total = project.stills.length;
    if (direction === 'next') {
      setLightboxIndex((lightboxIndex + 1) % total);
    } else {
      setLightboxIndex((lightboxIndex - 1 + total) % total);
    }
  };

  return (
    <div
      ref={modalRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#0E0D0C',
        zIndex: 1000,
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {/* Floating Close Button */}
      <button
        onClick={handleClose}
        data-cursor="close"
        style={{
          position: 'fixed',
          top: '30px',
          right: '30px',
          zIndex: 1100,
          backgroundColor: 'rgba(14, 13, 12, 0.7)',
          border: '1px solid rgba(237, 233, 227, 0.15)',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#EDE9E3',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
        }}
        className="floating-close"
      >
        <X size={20} />
      </button>

      {/* Hero Banner */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '70vh',
          backgroundColor: '#1B1A18',
          overflow: 'hidden',
        }}
      >
        <img
          src={project.poster}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(60%) contrast(105%) grayscale(20%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '50%',
            background: 'linear-gradient(to top, #0E0D0C 0%, rgba(14, 13, 12, 0) 100%)',
          }}
        />
        <div
          className="container"
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: '#C9A876',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '12px',
            }}
          >
            {project.category} · {project.year}
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              color: '#EDE9E3',
              marginBottom: '16px',
            }}
          >
            {project.title}
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              color: '#9A948C',
              letterSpacing: '0.05em',
            }}
          >
            Role: {project.role}
          </p>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="container" style={{ paddingBottom: '100px', marginTop: '60px' }}>
        {/* Info Column & Video Trailer Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '60px' }}>
          
          {/* Custom Video Trailer Embed */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '1.75rem', color: '#EDE9E3' }}>TRAILER</h2>
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                backgroundColor: '#1B1A18',
                border: '1px solid rgba(42, 40, 37, 0.3)',
                overflow: 'hidden',
              }}
            >
              {!isPlaying ? (
                <div
                  style={{ width: '100%', height: '100%', cursor: 'pointer', position: 'relative' }}
                  onClick={() => setIsPlaying(true)}
                  data-cursor="play"
                >
                  <img
                    src={project.stills[0]}
                    alt="Trailer Thumbnail"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(50%)' }}
                  />
                  {/* Glowing custom play circle */}
                  <div
                    className="play-pulse-btn"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(201, 168, 118, 0.1)',
                      border: '1px solid #C9A876',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#C9A876',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Play fill="#C9A876" size={24} style={{ marginLeft: '4px' }} />
                  </div>
                </div>
              ) : (
                <iframe
                  src={`${project.trailerUrl}?autoplay=1&mute=1`}
                  title={`${project.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                  }}
                />
              )}
            </div>
          </div>

          {/* Description & Credits Columns */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '80px', marginTop: '20px' }} className="credits-desc-grid">
            {/* Description */}
            <div>
              <h2 style={{ fontSize: '1.75rem', color: '#EDE9E3', marginBottom: '24px' }}>THE PROJECT</h2>
              <p style={{ fontSize: '1.1rem', color: '#EDE9E3', lineHeight: '1.7', marginBottom: '24px' }}>
                {project.description}
              </p>
            </div>

            {/* Credits list */}
            <div>
              <h2 style={{ fontSize: '1.75rem', color: '#EDE9E3', marginBottom: '24px' }}>CREDITS</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {Object.entries(project.credits).map(([key, val]) => (
                    <tr key={key} style={{ borderBottom: '1px solid rgba(42, 40, 37, 0.4)' }}>
                      <td
                        style={{
                          padding: '12px 0',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '11px',
                          letterSpacing: '0.1em',
                          color: '#9A948C',
                          textTransform: 'uppercase',
                        }}
                      >
                        {key}
                      </td>
                      <td
                        style={{
                          padding: '12px 0',
                          fontSize: '14px',
                          color: '#EDE9E3',
                          textAlign: 'right',
                        }}
                      >
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div style={{ marginTop: '100px' }}>
          <h2 style={{ fontSize: '1.75rem', color: '#EDE9E3', marginBottom: '32px' }}>STILLS</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {project.stills.map((still, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                data-cursor="view"
                style={{
                  aspectRatio: '3/2',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '1px solid rgba(42, 40, 37, 0.2)',
                  backgroundColor: '#1B1A18',
                }}
                className="gallery-thumb"
              >
                <img
                  src={still}
                  alt={`Still ${idx + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(15%) brightness(85%) contrast(105%)',
                    transition: 'transform 0.5s ease',
                  }}
                  className="gallery-thumb-img"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Footer Nav */}
        <div
          style={{
            marginTop: '120px',
            borderTop: '1px solid rgba(42, 40, 37, 0.4)',
            paddingTop: '60px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button
            onClick={handleClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              letterSpacing: '0.1em',
              color: '#9A948C',
            }}
            className="hover-gold"
          >
            <ArrowLeft size={16} /> BACK TO WORK
          </button>
          
          <button
            onClick={onNextProject}
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: '1.5rem',
              color: '#EDE9E3',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
            className="hover-gold"
          >
            NEXT PROJECT <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(14, 13, 12, 0.97)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Close Lightbox */}
          <button
            onClick={() => setLightboxIndex(null)}
            style={{ position: 'absolute', top: '30px', right: '30px', color: '#EDE9E3' }}
          >
            <X size={28} />
          </button>

          {/* Left Arrow */}
          <button
            onClick={() => navigateLightbox('prev')}
            style={{ position: 'absolute', left: '30px', color: '#EDE9E3' }}
          >
            <ChevronLeft size={36} />
          </button>

          {/* Main Image */}
          <img
            src={project.stills[lightboxIndex]}
            alt="Lightbox view"
            style={{
              maxWidth: '90%',
              maxHeight: '80%',
              objectFit: 'contain',
              border: '1px solid rgba(237, 233, 227, 0.1)',
            }}
          />

          {/* Right Arrow */}
          <button
            onClick={() => navigateLightbox('next')}
            style={{ position: 'absolute', right: '30px', color: '#EDE9E3' }}
          >
            <ChevronRight size={36} />
          </button>

          {/* Caption */}
          <div
            style={{
              position: 'absolute',
              bottom: '40px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              letterSpacing: '0.1em',
              color: '#9A948C',
            }}
          >
            STILL {lightboxIndex + 1} OF {project.stills.length}
          </div>
        </div>
      )}

      <style>{`
        .floating-close:hover {
          background-color: #EDE9E3 !important;
          color: #0E0D0C !important;
          transform: scale(1.05);
        }
        .play-pulse-btn:hover {
          transform: translate(-50%, -50%) scale(1.1);
          background-color: rgba(201, 168, 118, 0.25) !important;
        }
        .gallery-thumb:hover .gallery-thumb-img {
          transform: scale(1.04);
          filter: grayscale(0%) brightness(95%);
        }
        .hover-gold:hover {
          color: #C9A876 !important;
        }
        @media (max-width: 900px) {
          .credits-desc-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
