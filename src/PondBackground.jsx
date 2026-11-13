import React from 'react';
import './pond.css';

/* x, y = centre in % of the screen, s = size px, r = rotation, dx/dy = how far it drifts, d = seconds for one drift */
const PADS = [
  { x: 8, y: 14, s: 200, r: -20, dx: 26, dy: 16, d: 58 },
  { x: 38, y: 8, s: 110, r: 35, dx: -18, dy: 14, d: 46 },
  { x: 72, y: 15, s: 170, r: 12, dx: 22, dy: -14, d: 62 },
  { x: 93, y: 46, s: 120, r: -40, dx: -16, dy: 20, d: 50 },
  { x: 19, y: 46, s: 130, r: 60, dx: 20, dy: -18, d: 54 },
  { x: 53, y: 44, s: 150, r: -8, dx: -24, dy: 12, d: 66 },
  { x: 81, y: 80, s: 210, r: 25, dx: 18, dy: -20, d: 60 },
  { x: 9, y: 82, s: 170, r: -35, dx: 24, dy: -12, d: 56 },
  { x: 45, y: 88, s: 120, r: 50, dx: -20, dy: -14, d: 48 },
  { x: 63, y: 66, s: 90, r: 5, dx: 14, dy: 16, d: 44 },
];
const LILIES = [
  { x: 27, y: 27, s: 118, r: 8, dx: 14, dy: 12, d: 64 },
  { x: 66, y: 36, s: 132, r: -14, dx: -16, dy: 14, d: 70 },
  { x: 31, y: 68, s: 104, r: 20, dx: 12, dy: -14, d: 60 },
];
const RINGS = [[24, 60, 0], [58, 22, 3.5], [88, 64, 6], [46, 92, 8.5]];
const DEW = [[15, 30, 7], [47, 24, 5], [78, 52, 8], [36, 54, 5], [60, 84, 7], [90, 90, 5], [5, 62, 6]];

/* soft ripple lines drifting across the water, like the lines in the reference */
const LINES = Array.from({ length: 16 }, (_, i) => {
  const y = 30 + i * 48 + (i % 3) * 9;
  const a = 10 + (i % 5) * 4;
  return {
    d: `M-200 ${y} Q-50 ${y - a} 100 ${y} T400 ${y} T700 ${y} T1000 ${y} T1300 ${y} T1600 ${y}`,
    o: 0.07 + (i % 4) * 0.045,
    t: 70 + (i % 6) * 14,
    back: i % 2 === 1,
  };
});

const ANGLES = [28, 62, 96, 130, 164, 198, 232, 266, 300, 334];
const PETAL = 'M100 102 C86 74 90 40 100 12 C110 40 114 74 100 102Z';
const R8 = [0, 45, 90, 135, 180, 225, 270, 315];

function motion({ r, dx, dy, d }, i) {
  const sign = i % 2 ? -1 : 1;
  return {
    '--r0': `${r}deg`, '--r1': `${r + sign * 7}deg`,
    '--dx': `${dx}px`, '--dy': `${dy}px`,
    '--d': `${d}s`, '--l': `${-(i * 7.3)}s`,
  };
}

export default function PondBackground() {
  return (
    <div className="pond" aria-hidden="true">
      {/* shared artwork, drawn once and reused */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="padFill" cx=".38" cy=".34" r=".8">
            <stop offset="0" stopColor="#7b9c92" />
            <stop offset=".6" stopColor="#4e706b" />
            <stop offset="1" stopColor="#2c5250" />
          </radialGradient>
          <linearGradient id="petalOuter" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#c9c8b3" />
            <stop offset="1" stopColor="#e6e3d2" />
          </linearGradient>
          <linearGradient id="petalInner" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#dad7c5" />
            <stop offset="1" stopColor="#f6f3e6" />
          </linearGradient>
          <radialGradient id="core" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#1c4a47" />
            <stop offset=".55" stopColor="#1c4a47" />
            <stop offset=".6" stopColor="#c98f4e" />
            <stop offset="1" stopColor="#e0b270" />
          </radialGradient>
        </defs>

        <symbol id="pad" viewBox="0 0 200 200">
          <path d="M100 100 L181 122 A84 84 0 1 1 181 78 Z" fill="url(#padFill)" stroke="#cfe3da" strokeOpacity=".75" strokeWidth="1.6" strokeLinejoin="round" />
          {ANGLES.map((a) => {
            const t = (a * Math.PI) / 180;
            return <line key={a} x1="100" y1="100" x2={100 + Math.cos(t) * 74} y2={100 + Math.sin(t) * 74} stroke="#cfe3da" strokeOpacity=".42" strokeWidth="1" />;
          })}
          <circle cx="68" cy="62" r="5.5" fill="#fff" fillOpacity=".1" stroke="#fff" strokeOpacity=".55" />
          <circle cx="66" cy="60" r="1.6" fill="#fff" fillOpacity=".8" />
          <circle cx="126" cy="138" r="3.6" fill="#fff" fillOpacity=".1" stroke="#fff" strokeOpacity=".5" />
          <circle cx="58" cy="124" r="2.6" fill="#fff" fillOpacity=".1" stroke="#fff" strokeOpacity=".5" />
        </symbol>

        <symbol id="lily" viewBox="0 0 200 200">
          {R8.map((a) => <path key={a} d={PETAL} transform={`rotate(${a} 100 100)`} fill="url(#petalOuter)" stroke="#a9b6a1" strokeWidth="1.3" strokeLinejoin="round" />)}
          {R8.map((a) => <path key={a} d={PETAL} transform={`rotate(${a + 22.5} 100 100) translate(100 100) scale(.76) translate(-100 -100)`} fill="url(#petalInner)" stroke="#a9b6a1" strokeWidth="1.5" strokeLinejoin="round" />)}
          <circle cx="100" cy="100" r="17" fill="url(#core)" stroke="#b98a52" strokeWidth="1" />
          {R8.map((a) => <circle key={a} cx={100 + Math.cos((a * Math.PI) / 180) * 12} cy={100 + Math.sin((a * Math.PI) / 180) * 12} r="1.8" fill="#f0d29a" />)}
        </symbol>
      </svg>

      <svg className="pond-lines" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {LINES.map((l, i) => (
          <path key={i} d={l.d} className={`line${l.back ? ' back' : ''}`} style={{ opacity: l.o, '--t': `${l.t}s` }} />
        ))}
      </svg>

      {RINGS.map(([x, y, delay], i) => (
        <span key={i} className="pond-ring" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }} />
      ))}
      {DEW.map(([x, y, s], i) => (
        <span key={i} className="pond-dew" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${-i * 2.3}s` }} />
      ))}

      {PADS.map((p, i) => (
        <svg key={i} viewBox="0 0 200 200" className="pond-item pad" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2, ...motion(p, i) }}>
          <use href="#pad" />
        </svg>
      ))}
      {LILIES.map((p, i) => (
        <svg key={i} viewBox="0 0 200 200" className="pond-item lily" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2, ...motion(p, i + 3) }}>
          <use href="#lily" />
        </svg>
      ))}
      <div className="pond-shade" />
    </div>
  );
}
