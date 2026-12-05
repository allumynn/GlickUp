import React, { useEffect, useRef, useState } from 'react';
import { CartoonIcon } from './CartoonIcons';
import type { Comic } from '../comicsData';

const DISPLAY = '"Bangers", "Comic Neue", sans-serif';
const INK = '#02060F';

const burst = Array.from({ length: 20 }, (_, i) => {
  const a = (i * Math.PI) / 10;
  const r = i % 2 ? 17 : 27;
  return `${28 + Math.cos(a) * r},${28 + Math.sin(a) * r}`;
}).join(' ');

interface Props {
  items: Comic[];
  heading?: string;
  accent?: string;
}

const Arrow: React.FC<{ dir: 'l' | 'r' }> = ({ dir }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d={dir === 'l' ? 'M13 3 L5 10 L13 17' : 'M7 3 L15 10 L7 17'} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** HQ da seção: um quadrinho por vez, deslizando para o lado (ou pelas setas), com zoom e página inteira. */
const ComicViewer: React.FC<Props> = ({ items, heading = 'Leia em quadrinhos', accent = '#007AFF' }) => {
  const [index, setIndex] = useState(0);
  const [slide, setSlide] = useState(0);
  const [box, setBox] = useState<{ src: string; w: number } | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const item = items[index];
  const panels = item.panels || [];

  useEffect(() => {
    setSlide(0);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [index]);

  useEffect(() => {
    if (!box) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setBox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [box]);

  const go = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const n = Math.max(0, Math.min(panels.length - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
    setSlide(n);
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const n = Math.round(el.scrollLeft / el.clientWidth);
    if (n !== slide) setSlide(n);
  };

  const navBtn = (disabled: boolean): React.CSSProperties => ({
    width: 46, height: 46, borderRadius: 23, border: `3px solid ${INK}`, background: '#FFD60A',
    boxShadow: disabled ? 'none' : `3px 3px 0 ${accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1, padding: 0,
  });

  return (
    <div style={{ width: '100%', maxWidth: 560, margin: '8px auto 28px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <svg width="46" height="46" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
          <polygon points={burst} fill="#FFD60A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <text x="28" y="33" textAnchor="middle" fontFamily={DISPLAY} fontSize="15" fill={INK}>HQ</text>
        </svg>
        <span style={{ fontFamily: DISPLAY, fontSize: 28, color: '#FFFFFF', letterSpacing: 1 }}>{heading}</span>
      </div>

      {items.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              style={{
                fontFamily: DISPLAY, fontSize: 18, letterSpacing: 0.8, padding: '6px 14px', borderRadius: 999,
                border: `3px solid ${INK}`, cursor: 'pointer',
                background: i === index ? '#FFD60A' : 'rgba(255,255,255,0.08)',
                color: i === index ? INK : '#E2E8F0',
                boxShadow: i === index ? `3px 3px 0 ${accent}` : 'none',
              }}
            >
              {it.title}
            </button>
          ))}
        </div>
      )}

      <div style={{ background: '#F8FAFC', border: `3px solid ${INK}`, borderRadius: 14, padding: 10, boxShadow: `6px 6px 0 ${accent}`, transform: 'rotate(-0.6deg)' }}>
        {panels.length ? (
          <div
            ref={trackRef}
            className="cv-track"
            onScroll={onScroll}
            tabIndex={0}
            role="region"
            aria-roledescription="carrossel"
            aria-label={`Quadrinhos: ${item.title}`}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); go(slide + 1); }
              if (e.key === 'ArrowLeft') { e.preventDefault(); go(slide - 1); }
            }}
            style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', border: `2px solid ${INK}`, borderRadius: 8, background: '#E8EEF7' }}
          >
            {panels.map((p, i) => (
              <div key={p.src} style={{ flex: '0 0 100%', scrollSnapAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => setBox({ src: p.src, w: p.w })}
                  aria-label={`Ampliar o quadrinho ${i + 1} de ${panels.length}`}
                  style={{ display: 'block', width: `min(100%, ${Math.round(p.w * 1.5)}px)`, padding: 0, border: 0, background: 'none', cursor: 'zoom-in' }}
                >
                  <img src={p.src} alt={`${item.title}, quadrinho ${i + 1} de ${panels.length}`} width={p.w} height={p.h} loading={i < 2 ? 'eager' : 'lazy'} draggable={false} style={{ display: 'block', width: '100%', height: 'auto' }} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 240, border: `3px dashed ${INK}`, borderRadius: 8, padding: 20, textAlign: 'center' }}>
            <CartoonIcon name="chat" size={56} />
            <span style={{ fontFamily: DISPLAY, fontSize: 24, color: INK }}>Espaço reservado para a HQ</span>
          </div>
        )}

        {panels.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 12 }}>
            <button type="button" aria-label="Quadrinho anterior" disabled={slide === 0} onClick={() => go(slide - 1)} style={navBtn(slide === 0)}><Arrow dir="l" /></button>
            <div style={{ textAlign: 'center', color: INK, minWidth: 0 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 20, letterSpacing: 0.8 }}>{item.title}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6, margin: '4px 0' }} aria-hidden="true">
                {panels.map((p, i) => (
                  <span key={p.src} onClick={() => go(i)} style={{ width: 11, height: 11, borderRadius: 6, border: `2px solid ${INK}`, background: i === slide ? '#FFD60A' : '#FFFFFF', cursor: 'pointer' }} />
                ))}
              </div>
              <div style={{ fontSize: 13, color: '#4A4A6A' }}>Quadrinho {slide + 1} de {panels.length}. Deslize para o lado.</div>
            </div>
            <button type="button" aria-label="Próximo quadrinho" disabled={slide === panels.length - 1} onClick={() => go(slide + 1)} style={navBtn(slide === panels.length - 1)}><Arrow dir="r" /></button>
          </div>
        )}
        {panels.length > 0 && item.page && (
          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <button type="button" onClick={() => setBox({ src: item.page, w: 765 })} style={{ fontFamily: DISPLAY, fontSize: 16, letterSpacing: 0.8, padding: '4px 14px', borderRadius: 999, border: `2px solid ${INK}`, background: '#fff', color: INK, cursor: 'pointer' }}>
              Ver a página inteira
            </button>
          </div>
        )}
      </div>

      {box && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={(e) => { if (e.target === e.currentTarget) setBox(null); }}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, background: 'rgba(2,6,15,0.94)', overflow: 'auto', padding: '64px 12px 28px', boxSizing: 'border-box' }}
        >
          <button type="button" onClick={() => setBox(null)} aria-label="Fechar" style={{ position: 'fixed', top: 12, right: 12, fontFamily: DISPLAY, fontSize: 20, letterSpacing: 1, padding: '6px 18px', borderRadius: 999, border: `3px solid ${INK}`, background: '#FFD60A', color: INK, cursor: 'pointer', zIndex: 1001 }}>
            Fechar
          </button>
          <img src={box.src} alt={item.title} style={{ display: 'block', width: Math.min(box.w * 1.6, 1100), maxWidth: 'none', height: 'auto', margin: '0 auto', borderRadius: 8 }} />
        </div>
      )}
    </div>
  );
};

export default ComicViewer;
