import React from 'react';

const INK = '#0A1020';
const SKIN = '#F2B98C';
const SHADE = '#DDA070';
const HAIR = '#2B1B17';
const SHORTS = '#007AFF';
const FONT = '"Bangers", "Comic Neue", sans-serif';

type ZoneId = 'abdomen' | 'coxas' | 'bracos' | 'nadegas';

interface Props {
  view: 'frente' | 'costas';
  isActive: (id: string) => boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

const COLORS: Record<ZoneId, string> = { abdomen: '#FF453A', coxas: '#FFD60A', bracos: '#4DA3FF', nadegas: '#32D74B' };
const NAMES: Record<ZoneId, string> = { abdomen: 'Abdômen', coxas: 'Coxas', bracos: 'Braços', nadegas: 'Nádegas' };

const Limb: React.FC<{ d: string; w: number }> = ({ d, w }) => (
  <>
    <path d={d} stroke={INK} strokeWidth={w + 8} fill="none" strokeLinecap="round" />
    <path d={d} stroke={SKIN} strokeWidth={w} fill="none" strokeLinecap="round" />
  </>
);

interface Patch { cx: number; cy: number; rx: number; ry: number; rot?: number }

/** Zona clicável: manchas coloridas no corpo + balão de fala com o nome. */
const Zone: React.FC<{
  id: ZoneId; patches: Patch[]; label: { x: number; y: number; w: number; side: 'l' | 'r' };
} & Pick<Props, 'isActive' | 'onSelect' | 'onHover'>> = ({ id, patches, label, isActive, onSelect, onHover }) => {
  const on = isActive(id);
  const color = COLORS[id];
  const h = 30;
  const cy = label.y + h / 2;
  const target = label.side === 'r' ? patches.reduce((a, q) => (q.cx > a.cx ? q : a)) : patches.reduce((a, q) => (q.cx < a.cx ? q : a));
  const tipX = label.side === 'r' ? target.cx + target.rx + 1 : target.cx - target.rx - 1;
  const baseX = label.side === 'r' ? label.x : label.x + label.w;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Ver a região ${NAMES[id]}`}
      aria-pressed={on}
      style={{ cursor: 'pointer', outline: 'none' }}
      onClick={() => onSelect(id)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
    >
      {patches.map((p, i) => (
        <g key={i} transform={`rotate(${p.rot || 0} ${p.cx} ${p.cy})`}>
          <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={color} fillOpacity={on ? 0.95 : 0.65} stroke={INK} strokeWidth={on ? 3.5 : 2.5} strokeDasharray={on ? undefined : '5 3'} />
          <circle cx={p.cx} cy={p.cy - p.ry * 0.35} r="3" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <circle cx={p.cx} cy={p.cy + p.ry * 0.35} r="3" fill="#fff" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
      <polygon points={`${baseX},${cy - 7} ${tipX},${target.cy} ${baseX},${cy + 7}`} fill={on ? color : '#fff'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x={label.x} y={label.y} width={label.w} height={h} rx="13" fill={on ? color : '#fff'} stroke={INK} strokeWidth="3" />
      <rect x={label.side === 'r' ? label.x - 1.5 : label.x + label.w - 3.5} y={cy - 6} width="5" height="12" fill={on ? color : '#fff'} />
      <text x={label.x + label.w / 2} y={cy + 5.5} textAnchor="middle" fontFamily={FONT} fontSize="15" fill={INK}>{NAMES[id]}</text>
    </g>
  );
};

const CartoonBody: React.FC<Props> = (props) => {
  const front = props.view === 'frente';
  const common = { isActive: props.isActive, onSelect: props.onSelect, onHover: props.onHover };
  return (
    <svg viewBox="-30 0 380 430" role="img" aria-label={front ? 'Boneco visto de frente com as regiões de aplicação' : 'Boneco visto de costas com as regiões de aplicação'} style={{ width: '100%', height: 'auto', maxHeight: 430, overflow: 'visible' }}>
      <ellipse cx="160" cy="406" rx="72" ry="8" fill="rgba(2,6,15,0.45)" />
      <Limb d="M141 262 L137 378" w={30} />
      <Limb d="M179 262 L183 378" w={30} />
      <ellipse cx="131" cy="392" rx="23" ry="11" fill="#FFD60A" stroke={INK} strokeWidth="4" />
      <ellipse cx="189" cy="392" rx="23" ry="11" fill="#FFD60A" stroke={INK} strokeWidth="4" />
      <Limb d="M118 112 Q88 150 80 200" w={22} />
      <Limb d="M202 112 Q232 150 240 200" w={22} />
      <circle cx="79" cy="207" r="12" fill={SKIN} stroke={INK} strokeWidth="4" />
      <circle cx="241" cy="207" r="12" fill={SKIN} stroke={INK} strokeWidth="4" />
      <rect x="151" y="78" width="18" height="24" fill={SKIN} stroke={INK} strokeWidth="4" />
      <path d="M120 96 Q160 86 200 96 Q214 150 206 214 L114 214 Q106 150 120 96 Z" fill={SKIN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {front ? (
        <path d="M156 178 Q160 183 164 178" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <>
          <path d="M160 102 V208" stroke={SHADE} strokeWidth="3" strokeLinecap="round" />
          <path d="M132 118 Q142 134 146 154 M188 118 Q178 134 174 154" stroke={SHADE} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      <path d="M114 208 H206 L210 262 H168 Q160 246 152 262 H110 Z" fill={SHORTS} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M118 220 H202" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      {!front && <path d="M160 238 V258" stroke={INK} strokeWidth="3" strokeLinecap="round" />}
      <circle cx="128" cy="58" r="7" fill={SKIN} stroke={INK} strokeWidth="4" />
      <circle cx="192" cy="58" r="7" fill={SKIN} stroke={INK} strokeWidth="4" />
      <circle cx="160" cy="54" r="32" fill={front ? SKIN : HAIR} stroke={INK} strokeWidth="4" />
      {front ? (
        <>
          <path d="M129 50 Q126 20 160 20 Q194 20 191 50 Q180 34 160 36 Q140 34 129 50 Z" fill={HAIR} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="148" cy="58" r="3.8" fill={INK} />
          <circle cx="172" cy="58" r="3.8" fill={INK} />
          <circle cx="149.2" cy="56.8" r="1.2" fill="#fff" />
          <circle cx="173.2" cy="56.8" r="1.2" fill="#fff" />
          <path d="M141 48 Q148 44 155 47 M165 47 Q172 44 179 48" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M147 69 Q160 84 173 69 Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="139" cy="68" r="5" fill="#FF8E8E" opacity="0.8" />
          <circle cx="181" cy="68" r="5" fill="#FF8E8E" opacity="0.8" />
        </>
      ) : (
        <path d="M138 44 Q152 32 170 36" stroke="#4A332C" strokeWidth="4" fill="none" strokeLinecap="round" />
      )}

      {front ? (
        <>
          <Zone id="abdomen" patches={[{ cx: 137, cy: 180, rx: 14, ry: 24 }, { cx: 183, cy: 180, rx: 14, ry: 24 }]} label={{ x: 262, y: 165, w: 84, side: 'r' }} {...common} />
          <Zone id="coxas" patches={[{ cx: 133, cy: 304, rx: 8.5, ry: 28 }, { cx: 187, cy: 304, rx: 8.5, ry: 28 }]} label={{ x: -26, y: 290, w: 66, side: 'l' }} {...common} />
        </>
      ) : (
        <>
          <Zone id="bracos" patches={[{ cx: 98, cy: 142, rx: 10, ry: 20, rot: 24 }, { cx: 222, cy: 142, rx: 10, ry: 20, rot: -24 }]} label={{ x: 262, y: 100, w: 72, side: 'r' }} {...common} />
          <Zone id="nadegas" patches={[{ cx: 134, cy: 234, rx: 14, ry: 12 }, { cx: 186, cy: 234, rx: 14, ry: 12 }]} label={{ x: -26, y: 262, w: 82, side: 'l' }} {...common} />
        </>
      )}
    </svg>
  );
};

export default CartoonBody;
