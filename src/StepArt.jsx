import React from 'react';
import './steps.css';

/* Minimal circuit-style drawings: one stroke weight, one ink colour, a few pads and pins. */

export function Step1Art() {
  return (
    <svg className="step-art" viewBox="0 0 260 150" aria-hidden="true">
      {/* laser module */}
      <rect x="18" y="52" width="62" height="42" rx="6" className="ln soft" />
      <rect x="80" y="64" width="10" height="18" rx="2" className="ln" />
      <circle cx="90" cy="73" r="2.5" className="dot" />
      <circle cx="30" cy="63" r="2.5" className="dot pulse" />
      <path d="M30 94v14M44 94v14M58 94v14" className="ln" />
      <circle cx="30" cy="111" r="2.2" className="pad" />
      <circle cx="44" cy="111" r="2.2" className="pad" />
      <circle cx="58" cy="111" r="2.2" className="pad" />

      {/* the beam */}
      <path d="M92 73H158" className="beam" />
      <path d="M202 73H242" className="beam faint" />

      {/* sample vial */}
      <path d="M158 38h44v76a6 6 0 0 1-6 6h-32a6 6 0 0 1-6-6z" className="ln soft" />
      <path d="M158 84h44" className="ln thin" />
      <circle cx="170" cy="98" r="2" className="dot" />
      <circle cx="184" cy="104" r="1.6" className="dot" />
      <circle cx="192" cy="92" r="1.8" className="dot" />

      <text x="49" y="136" className="lbl">LASER</text>
      <text x="180" y="142" className="lbl">SAMPLE</text>
    </svg>
  );
}

export function Step2Art() {
  return (
    <svg className="step-art" viewBox="0 0 260 150" aria-hidden="true">
      {/* incoming beam */}
      <path d="M14 90H120" className="beam" />

      {/* particle */}
      <circle cx="130" cy="90" r="10" className="ln soft" />
      <circle cx="130" cy="90" r="2.4" className="dot" />

      {/* transmitted light, faint */}
      <path d="M142 90H240" className="beam faint" />

      {/* scattered rays */}
      <path d="M130 79V38" className="beam short" />
      <path d="M138 98L186 134" className="beam short faint" />
      <path d="M122 98L86 126" className="beam short faint" />
      <circle cx="186" cy="134" r="2.2" className="dot" />
      <circle cx="86" cy="126" r="2.2" className="dot" />

      {/* photodiode on the 90 degree port */}
      <rect x="118" y="14" width="24" height="24" rx="3" className="ln soft" />
      <path d="M124 14V7M136 14V7" className="ln" />
      <circle cx="124" cy="5" r="2" className="pad" />
      <circle cx="136" cy="5" r="2" className="pad" />
      <text x="150" y="30" className="lbl">PD</text>

      {/* angle marker */}
      <path d="M158 90A28 28 0 0 0 130 62" className="ln thin" />
      <text x="160" y="72" className="lbl">θ</text>
    </svg>
  );
}

export function Step3Art() {
  return (
    <svg className="step-art" viewBox="0 0 260 150" aria-hidden="true">
      {/* photodiode */}
      <circle cx="30" cy="36" r="13" className="ln soft" />
      <path d="M25 30v12l10-6zM36 29v14" className="ln thin" />
      <path d="M8 14l7 7M16 10l7 7" className="ln thin" />

      {/* trace to amplifier */}
      <path d="M43 36H72" className="ln" />
      <path d="M72 20v32l30-16z" className="ln soft" />
      <text x="75" y="31" className="lbl">−</text>
      <text x="75" y="49" className="lbl">+</text>

      {/* trace to microcontroller */}
      <path d="M102 36H136" className="ln" />
      <rect x="136" y="18" width="40" height="36" rx="3" className="ln soft" />
      <path d="M128 27h8M128 45h8M176 27h8M176 45h8" className="ln" />
      <circle cx="143" cy="25" r="1.5" className="dot" />
      <text x="146" y="40" className="lbl">MCU</text>

      {/* output */}
      <path d="M176 36H236" className="ln" />
      <circle cx="240" cy="36" r="3" className="pad" />

      {/* link down to the measured signal */}
      <path d="M156 54V98" className="ln thin dashed" />

      {/* signal trace */}
      <path
        className="signal"
        d="M20 112H70L78 112L86 86L95 128L104 100L112 112H150L158 112L166 90L174 124L182 112H240"
      />
      <text x="20" y="142" className="lbl">SIGNAL</text>
    </svg>
  );
}
