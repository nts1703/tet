import React, { useRef, useState } from 'react';

export default function IOSLookPad({ lookDeltaRef }) {
  const activeRef = useRef(false);
  const lastPointRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const radius = 29;

  const stop = () => {
    activeRef.current = false;
    lastPointRef.current = null;
    setKnob({ x: 0, y: 0 });
  };

  return (
    <div
      aria-label="Kéo để xoay góc nhìn"
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        activeRef.current = true;
        lastPointRef.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerMove={(event) => {
        if (!activeRef.current || !lastPointRef.current) return;
        const dx = event.clientX - lastPointRef.current.x;
        const dy = event.clientY - lastPointRef.current.y;
        lookDeltaRef.current.x += dx;
        lookDeltaRef.current.y += dy;
        lastPointRef.current = { x: event.clientX, y: event.clientY };
        setKnob((current) => ({
          x: Math.max(-radius, Math.min(radius, current.x + dx * 0.35)),
          y: Math.max(-radius, Math.min(radius, current.y + dy * 0.35)),
        }));
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      className="relative flex h-[104px] w-[104px] touch-none select-none flex-col items-center justify-center gap-1 rounded-full border border-white/25 bg-stone-950/55 text-white shadow-xl backdrop-blur-sm cursor-grab active:cursor-grabbing"
    >
      <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/30 bg-white/10">
        <div
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          className="h-8 w-8 rounded-full border border-amber-200 bg-amber-400/90 shadow-lg"
        />
      </div>
      <span className="text-[9px] font-bold tracking-wider text-white/85">XOAY GÓC NHÌN</span>
    </div>
  );
}
