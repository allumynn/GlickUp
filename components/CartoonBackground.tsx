import React from 'react';

const CX = 500;
const CY = 340;
const RAYS = 30;

// Raios de velocidade: cunhas alternadas saindo de um ponto, como no fundo de cena de ação de quadrinhos.
const rays = Array.from({ length: RAYS }, (_, i) => {
  const a0 = (i * 2 * Math.PI) / RAYS;
  const a1 = a0 + Math.PI / RAYS;
  const R = 1800;
  return `${CX},${CY} ${CX + Math.cos(a0) * R},${CY + Math.sin(a0) * R} ${CX + Math.cos(a1) * R},${CY + Math.sin(a1) * R}`;
});

const SPARKLE = 'M0 -1 Q0.14 -0.14 1 0 Q0.14 0.14 0 1 Q-0.14 0.14 -1 0 Q-0.14 -0.14 0 -1 Z';
const sparkles = [
  { x: 120, y: 150, s: 34, c: '#FFD60A', o: 0.5 },
  { x: 870, y: 110, s: 22, c: '#60A5FA', o: 0.55 },
  { x: 930, y: 420, s: 30, c: '#FFD60A', o: 0.42 },
  { x: 70, y: 520, s: 20, c: '#C084FC', o: 0.55 },
  { x: 800, y: 700, s: 26, c: '#60A5FA', o: 0.5 },
  { x: 210, y: 760, s: 32, c: '#FFD60A', o: 0.4 },
  { x: 560, y: 90, s: 16, c: '#FFFFFF', o: 0.45 },
  { x: 430, y: 930, s: 20, c: '#C084FC', o: 0.5 },
];

/** Fundo de cena de quadrinhos: raios de velocidade, retícula (Ben-Day) e estrelinhas, sempre discreto para o texto continuar legível. */
const CartoonBackground: React.FC = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 1000 1000"
    preserveAspectRatio="xMidYMid slice"
    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
  >
    <defs>
      <radialGradient id="cb-glow" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="620">
        <stop offset="0" stopColor="#1E5BFF" stopOpacity="0.35" />
        <stop offset="1" stopColor="#1E5BFF" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="cb-rayfade" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="950">
        <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
        <stop offset="1" stopColor="#fff" stopOpacity="1" />
      </radialGradient>
      <mask id="cb-raymask" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2000" height="2000">
        <rect x="-500" y="-500" width="2000" height="2000" fill="url(#cb-rayfade)" />
      </mask>
      <pattern id="cb-dots" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="13" cy="13" r="3.4" fill="#AF52DE" />
      </pattern>
      <linearGradient id="cb-dotfade" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id="cb-dotmask" maskUnits="userSpaceOnUse" x="0" y="560" width="1000" height="440">
        <rect x="0" y="560" width="1000" height="440" fill="url(#cb-dotfade)" />
      </mask>
    </defs>

    <circle cx={CX} cy={CY} r="620" fill="url(#cb-glow)" />
    <g mask="url(#cb-raymask)">
      {rays.map((pts, i) => (
        <polygon key={i} points={pts} fill="rgba(96,165,250,0.075)" />
      ))}
    </g>
    <rect x="0" y="560" width="1000" height="440" fill="url(#cb-dots)" mask="url(#cb-dotmask)" opacity="0.4" />

    {sparkles.map((s, i) => (
      <path key={i} d={SPARKLE} transform={`translate(${s.x} ${s.y}) scale(${s.s})`} fill={s.c} opacity={s.o} />
    ))}
  </svg>
);

export default CartoonBackground;
