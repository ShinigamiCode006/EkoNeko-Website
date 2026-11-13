import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './bubble.css';

/* drop from the air -> hit -> bounce -> hit -> small bounce -> hit -> settle */
const T = 3.1; // seconds for the whole drop; raise for slower
const TIMES = [0, 0.3, 0.5, 0.64, 0.76, 0.87, 1];
const EASE = ['easeIn', 'easeOut', 'easeIn', 'easeOut', 'easeIn', 'easeOut'];
const DROP = {
  y: [-720, 0, -170, 0, -62, 0, 0],
  scaleX: [0.94, 1.22, 0.95, 1.14, 0.98, 1.07, 1],
  scaleY: [1.12, 0.72, 1.07, 0.82, 1.03, 0.92, 1],
};
/* the bouncy surface squashes at each landing */
const PAD = { scaleY: [1, 0.78, 1, 0.88, 1, 0.94, 1, 1] };
const PAD_TIMES = [0, 0.3, 0.38, 0.64, 0.7, 0.87, 0.93, 1];
const RIPPLES = [0.3, 0.64, 0.87];

const BLOB = 'M200 40 C292 34 356 104 358 200 C360 296 296 362 202 362 C106 362 44 296 42 200 C40 104 108 46 200 40Z';
const WAVE = 'M-200 252 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V420 H-200Z';
const SPECKS = [[120, 120, 2], [150, 96, 1.6], [250, 110, 2.2], [286, 150, 1.5], [96, 210, 1.8], [310, 230, 2], [140, 300, 1.6], [262, 318, 2.2], [210, 90, 1.4]];

function BubbleSvg() {
  const id = useId().replace(/:/g, '');
  const u = (n) => `${id}${n}`;
  return (
    <svg className="bubble-svg" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <clipPath id={u('clip')}><path d={BLOB} /></clipPath>
        <radialGradient id={u('glass')} cx=".5" cy=".42" r=".62">
          <stop offset="0" stopColor="#0e5870" stopOpacity=".55" />
          <stop offset=".7" stopColor="#0a5f78" stopOpacity=".7" />
          <stop offset="1" stopColor="#22b4b8" stopOpacity=".95" />
        </radialGradient>
        <radialGradient id={u('glow')} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#52f0dc" stopOpacity=".65" />
          <stop offset="1" stopColor="#52f0dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u('rim')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d6fbf3" />
          <stop offset=".45" stopColor="#5fd6cf" />
          <stop offset="1" stopColor="#2ad0c4" />
        </linearGradient>
        <linearGradient id={u('water')} gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="362">
          <stop offset="0" stopColor="#6fd0d6" stopOpacity=".5" />
          <stop offset="1" stopColor="#1a8aa0" stopOpacity=".7" />
        </linearGradient>
      </defs>

      <path d={BLOB} fill={`url(#${u('glass')})`} />

      <g clipPath={`url(#${u('clip')})`}>
        <ellipse cx="282" cy="332" rx="120" ry="70" fill={`url(#${u('glow')})`} />
        <ellipse cx="140" cy="150" rx="60" ry="34" fill="#0a3d57" opacity=".3" />
        <ellipse cx="252" cy="118" rx="48" ry="24" fill="#0a3d57" opacity=".25" />

        {/* the cat, peeking over the water line */}
        <g className="cat-peek">
          <g className="ear ear-l">
            <path d="M152 208 L150 166 Q150 160 156 163 L186 186Z" fill="#fbf9f6" stroke="#9fb9cc" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M158 196 L157 174 L174 188Z" fill="#f6c9b4" opacity=".7" />
          </g>
          <g className="ear ear-r">
            <path d="M248 208 L250 166 Q250 160 244 163 L214 186Z" fill="#fbf9f6" stroke="#9fb9cc" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M242 196 L243 174 L226 188Z" fill="#f6c9b4" opacity=".7" />
            <g fill="#7aa7e0"><circle cx="240" cy="179" r="4.5" /><circle cx="249" cy="184" r="4.5" /><circle cx="231" cy="184" r="4.5" /><circle cx="240" cy="189" r="4.5" /></g>
            <circle cx="240" cy="184" r="2.6" fill="#fff" />
          </g>
          <ellipse cx="200" cy="232" rx="58" ry="46" fill="#fbf9f6" stroke="#9fb9cc" strokeWidth="2.5" />
          <path d="M188 190 v10 M200 188 v12 M212 190 v10" stroke="#f0b9a0" strokeWidth="3" strokeLinecap="round" opacity=".85" fill="none" />
          <circle cx="160" cy="238" r="9" fill="#f7c3ae" opacity=".75" />
          <circle cx="240" cy="238" r="9" fill="#f7c3ae" opacity=".75" />
          <g className="eye"><ellipse cx="178" cy="226" rx="4.5" ry="6" fill="#27384a" /><circle cx="179.6" cy="223.6" r="1.5" fill="#fff" /></g>
          <g className="eye"><ellipse cx="222" cy="226" rx="4.5" ry="6" fill="#27384a" /><circle cx="223.6" cy="223.6" r="1.5" fill="#fff" /></g>
          <ellipse cx="200" cy="232" rx="3" ry="2" fill="#f2a99a" />
          <path d="M196 236 Q200 241 204 236" stroke="#27384a" strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="170" cy="254" rx="13" ry="9" fill="#fbf9f6" stroke="#9fb9cc" strokeWidth="2.5" />
          <ellipse cx="230" cy="254" rx="13" ry="9" fill="#fbf9f6" stroke="#9fb9cc" strokeWidth="2.5" />
        </g>

        {/* water in front of the cat, so it looks like it is sitting in it */}
        <g className="wave"><path d={WAVE} fill={`url(#${u('water')})`} stroke="#c8f5f0" strokeOpacity=".6" strokeWidth="1.6" /></g>
        <g className="wave w2"><path d={WAVE} transform="translate(0 6)" fill="#5cc3d0" opacity=".22" /></g>

        {SPECKS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".6" />)}
      </g>

      <path d={BLOB} fill="none" stroke={`url(#${u('rim')})`} strokeWidth="6" opacity=".9" />
      <path d={BLOB} fill="none" stroke="#7ff3e4" strokeWidth="2" opacity=".45" transform="translate(200 200) scale(.955) translate(-200 -200)" />
      <path d="M92 120 C108 84 150 62 196 58" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".9" />
      <path d="M70 168 C72 156 76 146 82 138" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".8" />
      <ellipse cx="128" cy="76" rx="18" ry="8" transform="rotate(-25 128 76)" fill="#fff" opacity=".85" />
      <circle cx="84" cy="104" r="4" fill="#fff" opacity=".9" />
      <path d="M300 300 C284 328 252 346 216 350" fill="none" stroke="#8ff5e6" strokeWidth="8" strokeLinecap="round" opacity=".8" />
      <path d="M338 150 C346 176 346 204 340 230" fill="none" stroke="#bff7ee" strokeWidth="4" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export default function BubbleCat() {
  const calm = useReducedMotion();
  return (
    <div className={`bubble-stage${calm ? ' calm' : ''}`} role="img" aria-label="A little cat peeking out of a water bubble that has just landed">
      <div className="bubble-rig">
        <motion.div
          className="bubble-pad"
          initial={false}
          animate={calm ? { scaleY: 1 } : PAD}
          transition={{ duration: T, times: PAD_TIMES, ease: 'easeOut' }}
        />
        {!calm && RIPPLES.map((t, i) => (
          <motion.span
            key={i}
            className="bubble-ripple"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.6, 1.5 - i * 0.2] }}
            transition={{ duration: 1.1, delay: t * T, ease: 'easeOut' }}
          />
        ))}
        <motion.div
          className="bubble-body"
          initial={calm ? false : { y: -720, scaleX: 0.94, scaleY: 1.12 }}
          animate={calm ? { y: 0, scaleX: 1, scaleY: 1 } : DROP}
          transition={{ duration: T, times: TIMES, ease: EASE }}
        >
          <div className="bubble-idle"><BubbleSvg /></div>
        </motion.div>
      </div>
    </div>
  );
}
