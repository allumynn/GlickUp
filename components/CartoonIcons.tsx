import React from 'react';

export type CartoonIconName = 'home' | 'pancreas' | 'drop' | 'apple' | 'sos' | 'chat';

const INK = '#0A1020';
const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

const art: Record<CartoonIconName, React.ReactNode> = {
  home: (
    <g {...line}>
      <rect x="11" y="24" width="26" height="18" rx="2" fill="#EAF2FF" />
      <rect x="20" y="30" width="8" height="12" rx="2" fill="#AF52DE" />
      <path d="M6 25 L24 7 L42 25 Z" fill="#007AFF" />
      <path d="M17 19 L23 13" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
    </g>
  ),
  pancreas: (
    <g {...line}>
      <path d="M5 28 C5 18 15 14 25 18 C33 21 38 14 43 17 C47 20 42 28 34 31 C26 34 22 41 14 39 C8 37 5 33 5 28 Z" fill="#FFB38A" />
      <circle cx="17" cy="27" r="2.2" fill={INK} stroke="none" />
      <circle cx="26" cy="27" r="2.2" fill={INK} stroke="none" />
      <path d="M17 32 Q21.5 36 26 32" fill="none" />
      <circle cx="12" cy="31" r="2.4" fill="#FF7A7A" stroke="none" />
      <circle cx="31" cy="30" r="2.4" fill="#FF7A7A" stroke="none" />
    </g>
  ),
  drop: (
    <g {...line}>
      <path d="M24 5 C24 5 38 21 38 31 C38 39 32 44 24 44 C16 44 10 39 10 31 C10 21 24 5 24 5 Z" fill="#4DA3FF" />
      <path d="M17 29 C17 25 19 22 21 19" stroke="#FFFFFF" fill="none" />
      <circle cx="21" cy="34" r="2" fill={INK} stroke="none" />
      <circle cx="29" cy="34" r="2" fill={INK} stroke="none" />
      <path d="M22 38 Q25 41 28 38" fill="none" strokeWidth="2.5" />
    </g>
  ),
  apple: (
    <g {...line}>
      <path d="M24 14 C18 10 8 12 8 26 C8 38 16 45 24 41 C32 45 40 38 40 26 C40 12 30 10 24 14 Z" fill="#FF453A" />
      <path d="M24 14 C24 8 28 5 34 5 C34 10 30 14 24 14 Z" fill="#32D74B" />
      <path d="M14 23 C14 20 16 18 19 18" stroke="#FFFFFF" fill="none" />
    </g>
  ),
  sos: (
    <g {...line}>
      <path d="M24 6 L44 40 L4 40 Z" fill="#FFD60A" />
      <path d="M24 17 L24 29" strokeWidth="4.5" fill="none" />
      <circle cx="24" cy="34.5" r="2.4" fill={INK} stroke="none" />
      <path d="M6 12 L11 15 M42 12 L37 15 M24 1 L24 3" strokeWidth="2.5" fill="none" />
    </g>
  ),
  chat: (
    <g {...line}>
      <path d="M8 9 H40 A4 4 0 0 1 44 13 V30 A4 4 0 0 1 40 34 H26 L16 43 V34 H8 A4 4 0 0 1 4 30 V13 A4 4 0 0 1 8 9 Z" fill="#AF52DE" />
      <circle cx="15" cy="21.5" r="2.6" fill="#FFFFFF" stroke="none" />
      <circle cx="24" cy="21.5" r="2.6" fill="#FFFFFF" stroke="none" />
      <circle cx="33" cy="21.5" r="2.6" fill="#FFFFFF" stroke="none" />
    </g>
  ),
};

export const CartoonIcon: React.FC<{ name: CartoonIconName; size?: number; muted?: boolean }> = ({ name, size = 32, muted = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    aria-hidden="true"
    focusable="false"
    style={{ display: 'block', opacity: muted ? 0.6 : 1, filter: muted ? 'saturate(0.6)' : 'none' }}
  >
    {art[name]}
  </svg>
);

export default CartoonIcon;
