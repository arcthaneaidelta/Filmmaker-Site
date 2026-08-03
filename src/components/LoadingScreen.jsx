import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('CALIBRATING');
  const [canSkip, setCanSkip] = useState(false);
  const containerRef = useRef(null);
  const nameRef = useRef(null);

  const statuses = ['ROLLING', 'FOCUSING', 'FRAMING', 'CALIBRATING', 'READY'];

  useEffect(() => {
    // Check if already loader completed in this session
    const isCompleted = sessionStorage.getItem('loader-completed');
    if (isCompleted) {
      onComplete();
      return;
    }

    // Set can skip after 1.5 seconds
    const skipTimer = setTimeout(() => {
      setCanSkip(true);
    }, 1500);

    // Staggered letters focus-rack effect
    const letters = nameRef.current.querySelectorAll('.letter');
    gsap.fromTo(letters, 
      { filter: 'blur(15px)', opacity: 0, y: 15 },
      { filter: 'blur(0px)', opacity: 1, y: 0, stagger: 0.15, duration: 1.5, ease: 'power3.out' }
    );

    // Progress counter animation
    const progressObj = { value: 0 };
    const timeline = gsap.timeline({
      onComplete: () => {
        handleExit();
      }
    });

    timeline.to(progressObj, {
      value: 100,
      duration: 3.0,
      ease: 'power1.inOut',
      onUpdate: () => {
        const val = Math.floor(progressObj.value);
        setProgress(val);
        // Swap status texts dynamically
        const index = Math.floor((val / 100) * (statuses.length - 1));
        setStatusText(statuses[index]);
      }
    });

    return () => {
      clearTimeout(skipTimer);
    };
  }, []);

  const handleExit = () => {
    sessionStorage.setItem('loader-completed', 'true');
    gsap.to(containerRef.current, {
      yPercent: -100,
      duration: 1.0,
      ease: 'power4.inOut',
      onComplete: onComplete
    });
  };

  const handleSkip = () => {
    if (canSkip) {
      handleExit();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleSkip}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: '#0E0D0C',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: canSkip ? 'pointer' : 'default',
        userSelect: 'none',
      }}
    >
      {/* Filmmaker Name */}
      <h1
        ref={nameRef}
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: '300',
          letterSpacing: '-0.02em',
          color: '#EDE9E3',
          marginBottom: '20px',
          display: 'flex',
        }}
      >
        {"ELENA VANCE".split("").map((char, index) => (
          <span
            key={index}
            className="letter"
            style={{ display: 'inline-block', minWidth: char === ' ' ? '1rem' : 'auto' }}
          >
            {char}
          </span>
        ))}
      </h1>

      {/* Progress & Divider */}
      <div style={{ width: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', height: '1px', backgroundColor: '#2A2825', position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: `${progress}%`,
              backgroundColor: '#C9A876',
              transition: 'width 0.1s linear',
            }}
          />
        </div>

        {/* Loading details */}
        <div
          style={{
            marginTop: '12px',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: "'Inter', sans-serif",
            fontSize: '10px',
            color: '#9A948C',
            letterSpacing: '0.15em',
          }}
        >
          <span>{statusText}</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Skip Button */}
      {canSkip && (
        <span
          style={{
            position: 'absolute',
            bottom: '40px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            letterSpacing: '0.2em',
            color: '#9A948C',
            opacity: 0.7,
            transition: 'opacity 0.2s',
          }}
        >
          CLICK ANYWHERE TO SKIP
        </span>
      )}
    </div>
  );
}
