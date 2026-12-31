import React, { useRef, useState } from 'react';

export default function IOSJoystick({ moveVecRef }) {
  const padRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const activeRef = useRef(false);
  const maxRadius = 42;

  const updateStick = (clientX, clientY) => {
    const rect = padRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    setKnob({ x: dx, y: dy });
    moveVecRef.current = { x: dx / maxRadius, y: dy / maxRadius };
  };

  const resetStick = () => {
    activeRef.current = false;
    setKnob({ x: 0, y: 0 });
    moveVecRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={padRef}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        activeRef.current = true;
        updateStick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!activeRef.current) return;
        updateStick(e.clientX, e.clientY);
      }}
      onPointerUp={resetStick}
      onPointerCancel={resetStick}
      className="relative w-28 h-28 rounded-[34px] ios-dark-glass border border-white/25 shadow-2xl flex items-center justify-center touch-none cursor-grab active:cursor-grabbing"
    >
      <div
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        className="w-12 h-12 rounded-[18px] bg-amber-400 shadow-lg border border-amber-200 transition-transform duration-75"
      />
    </div>
  );
}
