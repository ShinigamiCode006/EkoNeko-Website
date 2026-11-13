import React, { useEffect, useRef } from 'react';
import './wind.css';

/* ---------------- falling leaves, drifting droplets, wind ribbons, pollen ---------------- */
const LEAVES = [
  { y: 8, s: 30, d: 36, l: -6, c: 0 }, { y: 24, s: 20, d: 30, l: -19, c: 1 },
  { y: 40, s: 36, d: 42, l: -27, c: 2 }, { y: 54, s: 24, d: 33, l: -13, c: 0 },
  { y: 67, s: 32, d: 40, l: -31, c: 1 }, { y: 80, s: 18, d: 28, l: -4, c: 2 },
  { y: 33, s: 16, d: 26, l: -21, c: 1 }, { y: 90, s: 26, d: 38, l: -23, c: 0 },
];
const TINTS = [['#a9c783', '#5b8a4e'], ['#bcd39a', '#7aa066'], ['#7fa88a', '#36624f']];
const DROPS = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37 + 11) % 96, y: (i * 53 + 7) % 90, s: 5 + ((i * 5) % 8), d: 15 + ((i * 3) % 11), l: -(i * 2.9) }));
const POLLEN = Array.from({ length: 26 }, (_, i) => ({ x: 40 + ((i * 29) % 58), y: 30 + ((i * 41) % 62), d: 11 + ((i * 7) % 9), l: -(i * 1.7) }));
const STREAKS = [
  { d: 'M-60 130 C220 60 420 210 700 130 S1080 40 1300 140', t: 15, l: 0 },
  { d: 'M-60 260 C200 330 460 190 720 270 S1060 340 1300 250', t: 19, l: -7 },
  { d: 'M-60 400 C240 330 440 470 720 390 S1040 310 1300 410', t: 17, l: -12 },
  { d: 'M-60 520 C200 580 480 450 760 530 S1080 590 1300 510', t: 21, l: -4 },
];

/* ---------------- blue butterflies, flying everywhere ----------------
   x, y = start (% of the section) · s = size px · d = seconds for one wander · l = start offset
   p = flight path · f = wing-beat seconds · o = opacity (smaller ones are further away) */
const FLIES = [
  { p: 'a', s: 40, d: 54, l: -8, x: 5, y: 16, f: 0.42, o: 0.95 },
  { p: 'b', s: 28, d: 46, l: -22, x: 36, y: 62, f: 0.5, o: 0.9 },
  { p: 'c', s: 34, d: 62, l: -31, x: 60, y: 22, f: 0.46, o: 0.95 },
  { p: 'd', s: 22, d: 40, l: -15, x: 18, y: 76, f: 0.38, o: 0.8 },
  { p: 'b', s: 26, d: 58, l: -41, x: 86, y: 68, f: 0.44, o: 0.9 },
  { p: 'a', s: 46, d: 70, l: -35, x: 74, y: 40, f: 0.5, o: 1 },
  { p: 'c', s: 18, d: 36, l: -9, x: 48, y: 10, f: 0.34, o: 0.7 },
  { p: 'd', s: 30, d: 52, l: -27, x: 90, y: 18, f: 0.45, o: 0.9 },
  { p: 'a', s: 16, d: 34, l: -18, x: 30, y: 40, f: 0.33, o: 0.65 },
  { p: 'b', s: 36, d: 66, l: -47, x: 66, y: 82, f: 0.48, o: 0.95 },
  { p: 'c', s: 20, d: 44, l: -12, x: 10, y: 52, f: 0.36, o: 0.75 },
  { p: 'd', s: 26, d: 60, l: -33, x: 52, y: 48, f: 0.42, o: 0.85 },
];

function Butterfly({ style }) {
  const wing = (
    <g className="wing">
      <path d="M30 24 C22 3 4 2 3 16 C2 28 18 31 30 26Z" fill="url(#bflyGrad)" stroke="#3d6c93" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M30 27 C20 30 8 36 12 44 C17 51 27 41 30 30Z" fill="url(#bflyGrad2)" stroke="#3d6c93" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M28 25 C20 17 12 14 7 15 M28 28 C21 32 16 38 14 42 M27 24 C21 12 14 7 9 8" stroke="#fff" strokeOpacity=".75" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <circle cx="11" cy="14" r="2" fill="#fff" fillOpacity=".85" />
    </g>
  );
  return (
    <svg className="bfly" style={style} viewBox="0 0 60 52" aria-hidden="true">
      <g>{wing}</g>
      <g transform="translate(60 0) scale(-1 1)">{wing}</g>
      <ellipse cx="30" cy="27" rx="1.6" ry="9" fill="#27415f" />
      <path d="M29 18 C26 11 22 8 19 8 M31 18 C34 11 38 8 41 8" stroke="#27415f" strokeWidth=".9" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Leaf({ c }) {
  const [a, b] = TINTS[c], id = `lf${c}`;
  return (
    <svg viewBox="0 0 64 32" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <path d="M2 16 C14 1 40 2 62 16 C40 30 14 31 2 16Z" fill={`url(#${id})`} stroke={b} strokeOpacity=".5" strokeWidth=".8" />
      <path d="M4 16 H58" stroke="#f1f6e6" strokeOpacity=".7" strokeWidth="1" />
      <path d="M20 16 L32 8 M20 16 L32 24 M36 16 L46 10 M36 16 L46 22" stroke="#f1f6e6" strokeOpacity=".4" strokeWidth=".8" fill="none" />
    </svg>
  );
}

export default function WindBackground() {
  const root = useRef(null);
  /* stop animating when the section is off-screen */
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wind" ref={root} aria-hidden="true">
      <div className="wind-wash" />
      <div className="wind-sun" />

      {/* the sunlit meadow with the kitten, fading softly into the page */}
      <div className="wind-scene"><img src="/scene.webp" alt="" /></div>

      <svg className="wind-streaks" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="streakGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0" stopColor="#8fc2b2" stopOpacity="0" /><stop offset=".5" stopColor="#8fc2b2" stopOpacity=".75" /><stop offset="1" stopColor="#8fc2b2" stopOpacity="0" />
          </linearGradient>
        </defs>
        {STREAKS.map((s, i) => <path key={i} d={s.d} pathLength="1000" className="streak" style={{ '--t': `${s.t}s`, '--l': `${s.l}s` }} />)}
      </svg>

      {/* shared butterfly colours */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="bflyGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfeaf8" /><stop offset=".45" stopColor="#7cc4ec" /><stop offset="1" stopColor="#9fe6d6" /></linearGradient>
          <linearGradient id="bflyGrad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9d8f3" /><stop offset="1" stopColor="#bdf0e0" /></linearGradient>
        </defs>
      </svg>

      {POLLEN.map((p, i) => <span key={i} className="pollen" style={{ left: `${p.x}%`, top: `${p.y}%`, '--d': `${p.d}s`, '--l': `${p.l}s` }} />)}
      {DROPS.map((p, i) => <span key={i} className="drop" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, '--d': `${p.d}s`, '--l': `${p.l}s` }} />)}

      {LEAVES.map((p, i) => (
        <div key={i} className="leaf" style={{ top: `${p.y}%`, '--d': `${p.d}s`, '--l': `${p.l}s` }}>
          <div className="leaf-bob" style={{ animationDelay: `${-i * 1.7}s` }}>
            <div className="leaf-spin" style={{ width: p.s, animationDelay: `${-i * 2.3}s` }}><Leaf c={p.c} /></div>
          </div>
        </div>
      ))}

      {FLIES.map((b, i) => (
        <div key={i} className={`fly fly-${b.p}`} style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, opacity: b.o, '--d': `${b.d}s`, '--l': `${b.l}s` }}>
          <Butterfly style={{ '--f': `${b.f}s` }} />
        </div>
      ))}
    </div>
  );
}
