"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const DIRECTIONS = [
  {
    glow: "radial-gradient(25% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    stroke: "radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  },
  {
    glow: "radial-gradient(25% 35.4% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    stroke: "radial-gradient(16.2% 41.2% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  },
  {
    glow: "radial-gradient(25% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    stroke: "radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  },
  {
    glow: "radial-gradient(25% 34.4% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    stroke: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  },
];

export function RunningStrokeButton({
  onClick,
  ariaLabel = "Open navigation menu",
}: {
  onClick: () => void;
  ariaLabel?: string;
}) {
  const [step, setStep] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 700);
    return () => clearInterval(id);
  }, []);

  const current = DIRECTIONS[step];

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={ariaLabel}
      className="relative flex items-center justify-center rounded-[4px] px-7 py-3 cursor-pointer overflow-visible select-none"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        width: 140,
        height: 48,
      }}
    >
      {/* Animated Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[4px]"
        animate={{
          background: hovered
            ? "radial-gradient(50% 100% at 50% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)"
            : current.glow,
          opacity: hovered ? 0.45 : 0.75,
        }}
        transition={{ duration: 0.8, ease: "linear" }}
        style={{ filter: "blur(6px)" }}
      />
      {/* Animated Stroke */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[4px]"
        animate={{
          background: hovered
            ? "radial-gradient(75% 180% at 50% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)"
            : current.stroke,
        }}
        transition={{ duration: 0.8, ease: "linear" }}
      />
      {/* Inner Black Fill */}
      <div
        className="absolute inset-[1.5px] rounded-[3px] flex items-center justify-center"
        style={{ backgroundColor: "rgb(0, 0, 0)" }}
      >
        {/* 3x2 / 3x3 Grid Icon matching Framer screenshot */}
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
          <rect x="0" y="0" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
          <rect x="6.5" y="0" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
          <rect x="13" y="0" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
          <rect x="0" y="6.5" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
          <rect x="6.5" y="6.5" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
          <rect x="13" y="6.5" width="2.5" height="2.5" rx="0.5" fill="rgb(241, 237, 233)" />
        </svg>
      </div>
    </button>
  );
}
