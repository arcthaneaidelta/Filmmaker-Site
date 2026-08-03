import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const textRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [labelText, setLabelText] = useState('');

  useEffect(() => {
    // Disable cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    setVisible(true);

    const cursor = cursorRef.current;
    
    // Set initial quick setter
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3.out" });

    const handleMouseMove = (e) => {
      // Offset cursor center
      xTo(e.clientX - 10);
      yTo(e.clientY - 10);
    };

    const handleMouseOver = (e) => {
      // Find closest element with custom cursor properties
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const type = target.getAttribute('data-cursor'); // e.g. "view", "play", "close", "arrow"
        setLabelText(type.toUpperCase());
        
        gsap.to(cursor, {
          width: 80,
          height: 80,
          xPercent: -35,
          yPercent: -35,
          backgroundColor: 'rgba(201, 168, 118, 0.15)',
          borderColor: '#C9A876',
          borderWidth: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(textRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.2
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        setLabelText('');
        gsap.to(cursor, {
          width: 20,
          height: 20,
          xPercent: 0,
          yPercent: 0,
          backgroundColor: 'transparent',
          borderColor: '#EDE9E3',
          borderWidth: 1.5,
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(textRef.current, {
          opacity: 0,
          scale: 0,
          duration: 0.2
        });
      }
    };

    const handleMouseDown = () => {
      gsap.to(cursor, { scale: 0.85, duration: 0.1 });
    };

    const handleMouseUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.15 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '20px',
        height: '20px',
        border: '1.5px solid #EDE9E3',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: 'translate3d(0, 0, 0)',
        willChange: 'transform, width, height, background-color',
        transition: 'opacity 0.2s ease',
      }}
    >
      <span
        ref={textRef}
        style={{
          color: '#C9A876',
          fontSize: '10px',
          fontWeight: '600',
          letterSpacing: '0.15em',
          opacity: 0,
          transform: 'scale(0)',
          willChange: 'opacity, transform',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        {labelText}
      </span>
    </div>
  );
}
