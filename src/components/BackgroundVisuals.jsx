const PARTICLES = [
  { left: '7%', top: '18%', delay: '0s', size: 6 },
  { left: '16%', top: '72%', delay: '-2.5s', size: 4 },
  { left: '26%', top: '34%', delay: '-5s', size: 5 },
  { left: '41%', top: '82%', delay: '-1.5s', size: 6 },
  { left: '55%', top: '14%', delay: '-4s', size: 5 },
  { left: '68%', top: '64%', delay: '-6.5s', size: 4 },
  { left: '81%', top: '24%', delay: '-3s', size: 7 },
  { left: '91%', top: '74%', delay: '-7.5s', size: 5 },
  { left: '12%', top: '48%', delay: '-3.8s', size: 4 },
  { left: '74%', top: '42%', delay: '-5.6s', size: 5 },
];

const NOTES = [
  { left: '9%', top: '26%', delay: '0s', glyph: '♪' },
  { left: '23%', top: '76%', delay: '-4s', glyph: '♫' },
  { left: '47%', top: '12%', delay: '-2s', glyph: '♬' },
  { left: '63%', top: '80%', delay: '-6s', glyph: '♪' },
  { left: '85%', top: '19%', delay: '-3s', glyph: '♫' },
  { left: '90%', top: '55%', delay: '-5s', glyph: '♩' },
];

export default function BackgroundVisuals({ isPlaying = false }) {
  return (
    <div className={`bg-stage ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
      <div className="bg-aurora-mesh" />

      {/* Abstract 3D-like translucent shapes */}
      <div className="bg-shape bg-shape-ring" />
      <div className="bg-shape bg-shape-prism" />
      <div className="bg-orb bg-orb-violet" />
      <div className="bg-orb bg-orb-blue" />
      <div className="bg-orb bg-orb-teal" />

      <div className="bg-perspective-grid" />

      {/* Flowing SVG Musical Sine Waves */}
      <svg
        className="bg-svg-waves"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path
          className="wave-ribbon wave-ribbon-1"
          d="M0,210 C220,120 420,300 720,210 C1020,120 1220,290 1440,190"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeWidth="2.5"
        />
        <path
          className="wave-ribbon wave-ribbon-2"
          d="M0,250 C260,310 520,140 820,240 C1080,320 1260,160 1440,240"
          fill="none"
          stroke="url(#waveGrad2)"
          strokeWidth="2"
        />
        <path
          className="wave-ribbon wave-ribbon-3"
          d="M0,170 C300,250 560,90 880,190 C1140,270 1300,130 1440,180"
          fill="none"
          stroke="url(#waveGrad1)"
          strokeWidth="1.5"
          opacity="0.55"
        />
      </svg>

      {/* Glowing Floating Particles */}
      <div className="bg-particles">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="bg-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Subtle Drifting Musical Notes */}
      <div className="bg-notes">
        {NOTES.map((n, i) => (
          <span
            key={i}
            className="bg-note"
            style={{
              left: n.left,
              top: n.top,
              animationDelay: n.delay,
            }}
          >
            {n.glyph}
          </span>
        ))}
      </div>

      {/* Bottom Dynamic Spectrum */}
      <div className={`bg-waves ${isPlaying ? 'bg-waves--active' : ''}`}>
        {Array.from({ length: 32 }).map((_, idx) => (
          <span
            key={idx}
            className="bg-wave-bar"
            style={{
              animationDelay: `${(idx % 8) * 0.12}s`,
              height: `${18 + ((idx * 23) % 72)}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
