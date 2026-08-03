import React, { useEffect, useState } from 'react';

export default function Navbar({ onNavigate, activeTab }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'WORK', value: 'work' },
    { label: 'MORE WORK', value: 'more-work' },
    { label: 'INFO', value: 'info' },
    { label: 'CONTACT', value: 'contact' }
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 500,
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        backgroundColor: scrolled ? 'rgba(27, 26, 24, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(15px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(42, 40, 37, 0.2)' : '1px solid transparent',
        padding: scrolled ? '20px 0' : '30px 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        {/* Name/Logo Mark */}
        <button
          onClick={() => onNavigate('hero')}
          data-cursor="view"
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: '1.25rem',
            letterSpacing: '-0.01em',
            fontWeight: '300',
            color: '#EDE9E3',
            transition: 'color 0.3s ease',
          }}
        >
          E. Vance
        </button>

        {/* Links */}
        <div style={{ display: 'flex', gap: '32px' }}>
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onNavigate(item.value)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                fontWeight: '400',
                letterSpacing: '0.15em',
                color: activeTab === item.value ? '#C9A876' : '#9A948C',
                position: 'relative',
                transition: 'color 0.3s ease',
              }}
              className="nav-link"
            >
              {item.label}
              {activeTab === item.value && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-6px',
                    left: 0,
                    width: '100%',
                    height: '1px',
                    backgroundColor: '#C9A876',
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
