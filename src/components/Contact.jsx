import React, { useState } from 'react';
import { personalInfo } from '../data/mockData';
import { ArrowUp } from 'lucide-react';

export default function Contact({ onBackToTop }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <footer
      id="contact"
      style={{
        backgroundColor: '#0E0D0C',
        borderTop: '1px solid rgba(42, 40, 37, 0.4)',
        padding: '120px 0 40px 0',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '80px',
            marginBottom: '100px',
          }}
          className="contact-layout"
        >
          {/* Left Column: CTA & Mail Link */}
          <div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.2em',
                color: '#C9A876',
                display: 'block',
                marginBottom: '24px',
              }}
            >
              GET IN TOUCH
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                color: '#EDE9E3',
                marginBottom: '48px',
                maxWidth: '500px',
              }}
            >
              Let's tell your story next.
            </h2>
            
            {/* Massive Email Link */}
            <a
              href={`mailto:${personalInfo.email}`}
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                color: '#EDE9E3',
                display: 'inline-block',
                position: 'relative',
                paddingBottom: '8px',
              }}
              className="large-mail-link"
            >
              {personalInfo.email}
              <span className="draw-underline" />
            </a>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '24px', marginTop: '48px' }}>
              {personalInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    letterSpacing: '0.15em',
                    color: '#9A948C',
                    position: 'relative',
                    paddingBottom: '4px',
                  }}
                  className="social-link"
                >
                  {social.name.toUpperCase()}
                  <span className="draw-underline-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div
            style={{
              backgroundColor: '#1B1A18',
              border: '1px solid rgba(42, 40, 37, 0.4)',
              padding: '40px',
              position: 'relative',
              minHeight: '380px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: '#9A948C',
                    }}
                  >
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(237, 233, 227, 0.15)',
                      padding: '8px 0',
                      color: '#EDE9E3',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'border-color 0.3s ease',
                    }}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: '#9A948C',
                    }}
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(237, 233, 227, 0.15)',
                      padding: '8px 0',
                      color: '#EDE9E3',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'border-color 0.3s ease',
                    }}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: '#9A948C',
                    }}
                  >
                    PROJECT DETAILS
                  </label>
                  <textarea
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(237, 233, 227, 0.15)',
                      padding: '8px 0',
                      color: '#EDE9E3',
                      fontSize: '15px',
                      outline: 'none',
                      resize: 'none',
                      transition: 'border-color 0.3s ease',
                    }}
                    className="form-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    backgroundColor: '#C9A876',
                    color: '#0E0D0C',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    fontWeight: '600',
                    letterSpacing: '0.15em',
                    padding: '16px 32px',
                    marginTop: '12px',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="submit-btn"
                >
                  {isSubmitting ? 'SENDING...' : 'INITIATE PROJECT'}
                </button>
              </form>
            ) : (
              /* Success Animation */
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'fade-in 0.5s ease forwards',
                }}
              >
                <svg
                  className="checkmark"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 52 52"
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    display: 'block',
                    strokeWidth: 2,
                    stroke: '#C9A876',
                    strokeMiterlimit: 10,
                    boxShadow: 'inset 0px 0px 0px #C9A876',
                    animation: 'fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both',
                  }}
                >
                  <circle
                    className="checkmark__circle"
                    cx="26"
                    cy="26"
                    r="25"
                    fill="none"
                    style={{
                      strokeDasharray: 166,
                      strokeDashoffset: 166,
                      strokeWidth: 2,
                      strokeMiterlimit: 10,
                      stroke: '#C9A876',
                      fill: 'none',
                      animation: 'stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards',
                    }}
                  />
                  <path
                    className="checkmark__check"
                    fill="none"
                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                    style={{
                      transformOrigin: '50% 50%',
                      strokeDasharray: 48,
                      strokeDashoffset: 48,
                      animation: 'stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards',
                    }}
                  />
                </svg>
                <p
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontSize: '1.5rem',
                    color: '#EDE9E3',
                    marginTop: '24px',
                    textAlign: 'center',
                  }}
                >
                  Message Sent
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    color: '#9A948C',
                    marginTop: '8px',
                    textAlign: 'center',
                  }}
                >
                  Elena will get back to you within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Meta Row */}
        <div
          style={{
            borderTop: '1px solid rgba(42, 40, 37, 0.4)',
            paddingTop: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              color: '#9A948C',
              letterSpacing: '0.05em',
            }}
          >
            © {new Date().getFullYear()} ELENA VANCE. ALL RIGHTS RESERVED.
          </span>
          <button
            onClick={onBackToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: '#9A948C',
            }}
            className="hover-gold"
          >
            BACK TO TOP <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .large-mail-link:hover {
          color: #C9A876 !important;
        }
        .large-mail-link .draw-underline {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1.5px;
          background-color: #C9A876;
          transform: scaleX(0);
          transform-origin: bottom left;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .large-mail-link:hover .draw-underline {
          transform: scaleX(1);
        }
        
        .social-link:hover {
          color: #EDE9E3 !important;
        }
        .social-link .draw-underline-sm {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: #EDE9E3;
          transform: scaleX(0);
          transform-origin: bottom left;
          transition: transform 0.3s ease;
        }
        .social-link:hover .draw-underline-sm {
          transform: scaleX(1);
        }

        .form-input:focus {
          border-bottom-color: #C9A876 !important;
        }

        .submit-btn:hover {
          background-color: #EDE9E3 !important;
          transform: scale(0.98);
        }

        .hover-gold:hover {
          color: #C9A876 !important;
        }

        @keyframes stroke {
          100% { stroke-dashoffset: 0; }
        }
        @keyframes fill {
          100% { box-shadow: inset 0px 0px 0px 30px rgba(201, 168, 118, 0.05); }
        }
        @keyframes scale {
          0%, 100% { transform: none; }
          50% { transform: scale3d(1.1, 1.1, 1); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr !important;
            gap: 60px !important;
          }
        }
      `}</style>
    </footer>
  );
}
