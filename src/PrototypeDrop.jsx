import React from "react";
import "./PrototypeDrop.css";

export default function PrototypeDrop() {
  return (
    <section className="prototype-drop-section" aria-label="EkoNeko prototype">
      <div className="prototype-drop-video-wrap">
        <video
          className="prototype-drop-video"
          src="/ekoneko_prototype_drop.mp4"
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
        />
      </div>
    </section>
  );
}
