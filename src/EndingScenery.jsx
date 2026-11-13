import React, { useEffect, useRef } from 'react';
import './ending.css';

/* tiny deterministic "random" so the layout is the same on every load */
const rnd = (i, k = 1) => {
  const f = Math.sin(i * 12.9898 * k + 78.233) * 43758.5453;
  return f - Math.floor(f);
};
const lerp = (a, b, t) => a + (b - a) * t;

/* depth layers give the parallax: far = small, soft, slow  ·  near = big, quick */
const DEPTH = [
  { size: [17, 24], o: 0.5, blur: 1.2, dur: [46, 58] },
  { size: [28, 36], o: 0.8, blur: 0.4, dur: [32, 42] },
  { size: [44, 56], o: 0.95, blur: 0.7, dur: [23, 29] },
];
const INKS = ['#2c5d86', '#2b6f86', '#35608f'];

/* dandelion seeds leave the flower on the left and travel across the whole screen */
const SEEDS = Array.from({ length: 26 }, (_, i) => {
  const d = DEPTH[i % 3];
  return {
    kind: 'seed',
    x0: lerp(5, 30, rnd(i, 1.3)),
    y: lerp(12, 72, rnd(i, 2.1)),
    size: lerp(d.size[0], d.size[1], rnd(i, 3.7)),
    dur: lerp(d.dur[0], d.dur[1], rnd(i, 4.9)),
    delay: -lerp(0, d.dur[1], rnd(i, 5.3)),
    rise: lerp(-170, 70, rnd(i, 6.1)),
    o: d.o,
    blur: d.blur,
    bobA: lerp(14, 42, rnd(i, 7.7)),
    bobD: lerp(3.8, 7, rnd(i, 8.3)),
    spinD: lerp(4.5, 8.5, rnd(i, 9.1)),
    c: INKS[i % 3],
  };
});

/* a few blue blossoms shaken loose from the cat's tree ride the same wind */
const BLOSSOMS = Array.from({ length: 9 }, (_, i) => ({
  kind: 'blossom',
  x0: lerp(-2, 40, rnd(i + 40, 1.7)),
  y: lerp(8, 80, rnd(i + 40, 2.9)),
  size: lerp(16, 30, rnd(i + 40, 3.3)),
  dur: lerp(40, 62, rnd(i + 40, 4.1)),
  delay: -lerp(0, 60, rnd(i + 40, 5.7)),
  rise: lerp(-120, 110, rnd(i + 40, 6.5)),
  o: 0.88,
  blur: i % 3 === 0 ? 1 : 0,
  bobA: lerp(16, 38, rnd(i + 40, 7.1)),
  bobD: lerp(4.5, 8, rnd(i + 40, 8.9)),
  spinD: lerp(3.5, 6.5, rnd(i + 40, 9.7)),
  pale: i % 3 === 1,
}));

const ITEMS = [...SEEDS, ...BLOSSOMS];

/* a dandelion parachute drawn in the same blue ink as the painting */
const RAYS = [-72, -54, -36, -18, 0, 18, 36, 54, 72];
function Seed({ c }) {
  return (
    <svg viewBox="0 0 40 52" aria-hidden="true">
      <ellipse cx="20" cy="13" rx="16" ry="9" fill={c} opacity=".12" />
      <path d="M20 21 C20.6 32 19.4 42 20 51" stroke={c} strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <g stroke={c} strokeWidth=".8" strokeLinecap="round" fill="none">
        {RAYS.map((a) => {
          const r = (a * Math.PI) / 180;
          const len = 16 - Math.abs(a) * 0.028;
          const tx = 20 + Math.sin(r) * len;
          const ty = 21 - Math.cos(r) * len;
          const cx = 20 + Math.sin(r) * len * 0.35;
          const cy = 21 - Math.cos(r) * len * 0.85;
          return <path key={a} d={`M20 21 Q${cx.toFixed(1)} ${cy.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`} />;
        })}
      </g>
      <g fill={c}>
        {RAYS.map((a) => {
          const r = (a * Math.PI) / 180;
          const len = 16 - Math.abs(a) * 0.028;
          return <circle key={a} cx={(20 + Math.sin(r) * len).toFixed(1)} cy={(21 - Math.cos(r) * len).toFixed(1)} r=".9" />;
        })}
      </g>
    </svg>
  );
}

function Blossom({ pale }) {
  const fill = pale ? '#c3d9ee' : '#7fb0e6';
  const edge = pale ? '#9dbddd' : '#5f93c9';
  return (
    <svg viewBox="-16 -16 32 32" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-6.5" rx="5.6" ry="7.6" transform={`rotate(${a})`} fill={fill} stroke={edge} strokeWidth=".5" opacity=".92" />
      ))}
      <circle r="2.6" fill="#dfe6b0" />
      <circle r="1" fill="#6e8f76" />
    </svg>
  );
}

export default function EndingScenery() {
  const root = useRef(null);

  /* stop animating when the ending is off-screen */
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="end-scene" ref={root} aria-hidden="true">
      <div className="end-glow end-glow-sun" />
      <div className="end-glow end-glow-leaf" />

      {/* dandelions, bottom-left corner, swaying from their stems */}
      <div className="end-dande">
        <img src="/dandelion.png" alt="" />
      </div>

      {/* the cat's branch, top-right corner: trunk stays put, the limb sways from the trunk */}
      <div className="end-branch">
        <img className="end-trunk" src="/cat-branch.png" alt="" />
        <div className="end-limb-sway">
          <img className="end-limb" src="/cat-branch.png" alt="" />
        </div>
      </div>

      {/* wind-borne seeds and blossoms, drifting over the whole screen */}
      <div className="end-breeze">
        {ITEMS.map((s, i) => (
          <div
            key={i}
            className="end-fly"
            style={{ left: `${s.x0}%`, top: `${s.y}%`, '--d': `${s.dur}s`, '--l': `${s.delay}s`, '--rise': `${s.rise}px`, '--o': s.o }}
          >
            <div className="end-bob" style={{ '--a': `${s.bobA}px`, '--bd': `${s.bobD}s` }}>
              <div
                className={`end-spin${s.kind === 'blossom' ? ' is-blossom' : ''}`}
                style={{ width: s.size, filter: s.blur ? `blur(${s.blur}px)` : undefined, '--sd': `${s.spinD}s` }}
              >
                {s.kind === 'seed' ? <Seed c={s.c} /> : <Blossom pale={s.pale} />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
