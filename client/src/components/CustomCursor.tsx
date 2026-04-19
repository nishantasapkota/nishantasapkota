import { useEffect, useRef, useState } from 'react';

/**
 * Custom Cursor Component - Fancy Version
 * Design: Multi-layered animated cursor with:
 * - Outer rotating ring
 * - Middle pulsing circle
 * - Inner glowing dot
 * - Trailing particles
 * - Smooth easing animations
 */

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [trails, setTrails] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    let trailCounter = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Add trail particles
      if (trailCounter % 3 === 0) {
        const newTrail = {
          id: trailCounter,
          x: e.clientX,
          y: e.clientY,
        };
        setTrails((prev) => [...prev, newTrail].slice(-8));
      }
      trailCounter++;
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <>
      {/* Trail particles */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="fixed pointer-events-none z-40"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            transform: 'translate(-50%, -50%)',
            opacity: 0.3 - (index / trails.length) * 0.3,
          }}
        >
          <div className="w-2 h-2 rounded-full bg-accent blur-sm"></div>
        </div>
      ))}

      {/* Main cursor */}
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-50 transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer rotating ring with gradient */}
        <div
          className="relative w-12 h-12"
          style={{
            animation: 'spinFast 2s linear infinite',
          }}
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 48 48"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(0, 217, 255, 0.6))',
            }}
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="url(#gradient1)"
              strokeWidth="2"
              strokeDasharray="8 4"
              opacity="0.8"
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(0, 217, 255, 1)" />
                <stop offset="100%" stopColor="rgba(0, 217, 255, 0.3)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Middle pulsing ring */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: 'pulse 2s ease-in-out infinite',
          }}
        >
          <div className="w-8 h-8 rounded-full border border-accent/40 shadow-lg shadow-accent/30"></div>
        </div>

        {/* Inner rotating elements */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: 'spinReverse 3s linear infinite',
          }}
        >
          {/* Four corner dots */}
          {[0, 90, 180, 270].map((angle) => (
            <div
              key={angle}
              className="absolute w-1 h-1 rounded-full bg-accent"
              style={{
                transform: `rotate(${angle}deg) translateY(-14px)`,
                boxShadow: '0 0 4px rgba(0, 217, 255, 0.8)',
              }}
            ></div>
          ))}
        </div>

        {/* Center glowing dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-2.5 h-2.5 rounded-full bg-accent"
            style={{
              boxShadow: '0 0 12px rgba(0, 217, 255, 1), 0 0 24px rgba(0, 217, 255, 0.5)',
              animation: 'glow 1.5s ease-in-out infinite',
            }}
          ></div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes spinFast {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spinReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.3;
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 12px rgba(0, 217, 255, 1), 0 0 24px rgba(0, 217, 255, 0.5);
          }
          50% {
            box-shadow: 0 0 20px rgba(0, 217, 255, 1), 0 0 40px rgba(0, 217, 255, 0.8);
          }
        }
      `}</style>
    </>
  );
}
