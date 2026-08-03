import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/mockData';
import gsap from 'gsap';

export default function Hero({ onScrollDown }) {
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  const containerRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    // Animation of titles on mount
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-animate", 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out', delay: 0.5 }
      );
    }, containerRef);

    // Pause video when tab is hidden or element is out of viewport
    const handleVisibility = () => {
      if (document.hidden && videoRef.current) {
        videoRef.current.pause();
      } else if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play().catch(() => {});
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      ctx.revert();
    };
  }, []);

  const handleVideoError = () => {
    setUseFallback(true);
  };

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: '#0E0D0C',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Media */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      >
        {useFallback ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1920')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              animation: 'ken-burns 20s infinite alternate ease-in-out',
            }}
          />
        ) : (
          <video
            ref={videoRef}
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227735078d1997e3760337b51b3a50&profile_id=139&oauth2_token_id=57447761"
            autoPlay
            muted
            loop
            playsInline
            onError={handleVideoError}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        )}

        {/* Video Scrim overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, rgba(14, 13, 12, 0.4) 0%, rgba(14, 13, 12, 0.85) 100%)',
          }}
        />
      </div>

      {/* Content Container */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          marginTop: '60px',
        }}
      >
        <div style={{ maxWidth: '800px' }}>
          <h1
            ref={titleRef}
            className="hero-animate"
            style={{
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              color: '#EDE9E3',
              letterSpacing: '-0.02em',
              fontWeight: '300',
              marginBottom: '24px',
            }}
          >
            {personalInfo.name}
          </h1>
          <p
            className="hero-animate"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(1rem, 2vw, 1.35rem)',
              fontWeight: '300',
              letterSpacing: '0.08em',
              color: '#9A948C',
              textTransform: 'uppercase',
            }}
          >
            {personalInfo.tagline}
          </p>
        </div>
      </div>

      {/* Scroll Cue */}
      <button
        onClick={onScrollDown}
        data-cursor="arrow"
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.2em',
            color: '#9A948C',
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'rgba(237, 233, 227, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="scroll-line-indicator"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              backgroundColor: '#C9A876',
              animation: 'scroll-flow 2s infinite ease-in-out',
            }}
          />
        </div>
      </button>

      <style>{`
        @keyframes scroll-flow {
          0% { transform: translateY(-100%); }
          80% { transform: translateY(200%); }
          100% { transform: translateY(200%); }
        }
        @keyframes ken-burns {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
