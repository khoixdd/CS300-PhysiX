import React, { useEffect, useRef } from 'react';
import { useGuidedExperimentStore } from '../../features/experiments/useGuidedExperimentStore';

export const LaboratoryWorkbench: React.FC = () => {
  const {
    stringLength,
    isLengthConfirmed,
    currentAngle,
    isArmed,
    isRunning,
    isSwinging,
    startSwinging,
    tick,
    setInitialAngle,
    setShowA1Tooltip,
    setShowA3Toast,
  } = useGuidedExperimentStore();

  const isDraggingRef = useRef(false);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const animationFrameRef = useRef<number>();
  const lastTimeRef = useRef<number>(performance.now());

  // Numerical simulation loop (Non-linear ODE: d2(theta)/dt2 = -(g/L)*sin(theta) - damping*v)
  useEffect(() => {
    if (!isRunning || !isSwinging) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();
    angleRef.current = currentAngle;

    const loop = (now: number) => {
      const realDt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      const dt = Math.min(realDt, 0.05);

      const thetaRad = (angleRef.current * Math.PI) / 180;
      // Precise physics: no small-angle approximation here, works accurately up to 90 degrees!
      const alpha = -(9.8 / stringLength) * Math.sin(thetaRad) - 0.015 * velocityRef.current;
      velocityRef.current += alpha * dt;
      const newThetaRad = thetaRad + velocityRef.current * dt;
      angleRef.current = (newThetaRad * 180) / Math.PI;

      tick(dt, angleRef.current);
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isRunning, isSwinging, stringLength, tick]);

  // Handle Mouse dragging: allows pulling bob up to 90 degrees!
  const handleMouseDown = () => {
    if (isSwinging) {
      setShowA3Toast(true);
      setTimeout(() => setShowA3Toast(false), 3500);
      return;
    }

    if (!isArmed) {
      setShowA1Tooltip(true);
      setTimeout(() => setShowA1Tooltip(false), 4000);
      return;
    }

    isDraggingRef.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 260; // pivotX = 260
    const y = e.clientY - rect.top - 80;   // pivotY = 80
    const angleRad = Math.atan2(x, y);
    const angleDeg = (angleRad * 180) / Math.PI;
    // Expanded up to 88 degrees (effectively 90°)
    const clampedAngle = Math.max(-88, Math.min(88, Number(angleDeg.toFixed(1))));
    setInitialAngle(clampedAngle);
  };

  const handleMouseUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    startSwinging();
  };

  // Dimensions & Coordinates
  const pivotX = 260;
  const pivotY = 80;
  const visualLength = stringLength * 170; // 1m = 170px
  const angleRad = (currentAngle * Math.PI) / 180;
  const bobX = pivotX + visualLength * Math.sin(angleRad);
  const bobY = pivotY + visualLength * Math.cos(angleRad);
  const bobRadius = 18;

  const isLargeAngle = Math.abs(currentAngle) > 15;

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#070b14] overflow-hidden select-none">
      {/* 3D Lab Perspective Grid & Lighting */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 25%, rgba(37, 99, 235, 0.2) 0%, transparent 70%),
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      {/* Status Badges */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs backdrop-blur shadow-md">
          <span className={`w-2 h-2 rounded-full ${isSwinging ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`} />
          <span className="text-slate-300 font-medium">3D Laboratory Workbench</span>
        </div>
        <div className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
          isLargeAngle
            ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
            : 'bg-slate-900/90 border-slate-800 text-cyan-300'
        }`}>
          Angle (α₀): {currentAngle.toFixed(1)}° {isLargeAngle ? '(Large Angle - Non-linear)' : '(Small Angle)'}
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <svg
        className="w-[620px] h-[520px] z-10 cursor-default"
        viewBox="0 0 540 500"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <defs>
          <radialGradient id="bobShader" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
          <radialGradient id="shadowShader">
            <stop offset="0%" stopColor="rgba(0,0,0,0.5)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Retort Stand Base */}
        <rect x="50" y="460" width="420" height="18" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="2" />
        {/* Vertical Metal Rod */}
        <rect x="90" y="50" width="14" height="415" rx="3" fill="#334155" stroke="#475569" strokeWidth="1.5" />
        {/* Horizontal Clamp Arm */}
        <rect x="85" y="72" width="190" height="12" rx="2" fill="#475569" stroke="#64748b" strokeWidth="1.5" />

        {/* Virtual Ruler with Drag Tooltip */}
        <g transform={`translate(${pivotX - 35}, ${pivotY})`} opacity="0.85">
          <rect x="0" y="0" width="14" height={Math.min(visualLength + 40, 360)} fill="#f1f5f9" stroke="#94a3b8" rx="2" />
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={i} x1="0" y1={i * 20} x2={i % 5 === 0 ? "10" : "5"} y2={i * 20} stroke="#0f172a" strokeWidth="1" />
          ))}
          {!isLengthConfirmed && (
            <g transform="translate(-140, 20)">
              <rect width="130" height="24" rx="4" fill="#0f172a" stroke="#0284c7" strokeWidth="1" />
              <text x="65" y="16" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                Drag to adjust length (l)
              </text>
            </g>
          )}
        </g>

        {/* Virtual Protractor Scale up to 90 degrees */}
        <g opacity="0.6">
          <path
            d={`M ${pivotX - 110} ${pivotY} A 110 110 0 0 0 ${pivotX + 110} ${pivotY}`}
            fill="none"
            stroke={isLargeAngle ? '#f59e0b' : '#06b6d4'}
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {[-75, -60, -45, -30, -20, -15, 0, 15, 20, 30, 45, 60, 75].map((deg) => {
            const rad = ((deg + 90) * Math.PI) / 180;
            const x1 = pivotX + 100 * Math.cos(rad);
            const y1 = pivotY + 100 * Math.sin(rad);
            const x2 = pivotX + 112 * Math.cos(rad);
            const y2 = pivotY + 112 * Math.sin(rad);
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={Math.abs(deg) <= 15 ? '#06b6d4' : '#f59e0b'}
                strokeWidth={deg % 30 === 0 ? 2 : 1}
              />
            );
          })}
        </g>

        {/* Pivot Center Point */}
        <circle cx={pivotX} cy={pivotY} r="6" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />

        {/* Equilibrium Line */}
        <line
          x1={pivotX}
          y1={pivotY}
          x2={pivotX}
          y2={pivotY + visualLength + 30}
          stroke="#475569"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Pendulum Thread */}
        <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#f8fafc" strokeWidth="2.5" />

        {/* Floor Shadow */}
        <ellipse
          cx={bobX}
          cy="455"
          rx={bobRadius * (1.2 - Math.abs(currentAngle) / 180)}
          ry={bobRadius * 0.35}
          fill="url(#shadowShader)"
        />

        {/* Pendulum Bob (Interactive target - can be pulled to 90 degrees!) */}
        <g
          onMouseDown={handleMouseDown}
          className={`transition-transform duration-75 ${
            isArmed
              ? 'cursor-grab active:cursor-grabbing hover:scale-110 filter drop-shadow(0 0 10px #38bdf8)'
              : isSwinging
              ? 'cursor-not-allowed'
              : 'cursor-pointer hover:filter hover:brightness-110'
          }`}
        >
          <circle cx={bobX} cy={bobY} r={bobRadius} fill="url(#bobShader)" stroke="#1d4ed8" strokeWidth="2" />
        </g>

        {/* Onboarding Tooltip for Bob */}
        {isArmed && !isSwinging && (
          <g transform={`translate(${bobX + 25}, ${bobY - 15})`}>
            <rect width="180" height="26" rx="6" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
            <text x="90" y="17" fill="#a5f3fc" fontSize="10.5" textAnchor="middle" fontWeight="bold">
              Pull up to 90° & release to swing
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
