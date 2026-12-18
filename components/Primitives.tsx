"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export function PlusIcon({
  size = 14,
  color = "var(--token-orange)",
  className = "",
  rotate = 0,
}: {
  size?: number;
  color?: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      className={className}
      animate={{ rotate }}
      transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
      style={{ flexShrink: 0 }}
    >
      <path d="M8.047 14H5.953V8.047H8.047V14Z" fill={color} />
      <path d="M5.953 8.047H0V5.953H5.953V8.047Z" fill={color} />
      <path d="M14 8.047H8.047V5.953H14V8.047Z" fill={color} />
      <path d="M8.047 5.953H5.953V0H8.047V5.953Z" fill={color} />
    </motion.svg>
  );
}

export function OrangePill({
  children,
  textColor = "white",
}: {
  children: React.ReactNode;
  textColor?: "white" | "black";
}) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[24px] px-2 py-3 text-h6 leading-none select-none shrink-0"
      style={{
        backgroundColor: "var(--token-orange)",
        color: textColor === "black" ? "var(--token-black)" : "var(--token-white)",
      }}
    >
      {children}
    </span>
  );
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  durationMs = 1400,
  className = "",
  style,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  durationMs?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - t, 4);
      setVal(end * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(end);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, durationMs]);

  const formatted =
    decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <span ref={ref} className={`inline-flex items-baseline gap-1 ${className}`} style={style}>
      {prefix && <span>{prefix}</span>}
      <span>{formatted}</span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export interface TextSegment {
  text: string;
  color?: string;
  br?: boolean;
}

export function TextReveal({
  segments,
  as: Tag = "h1",
  className = "",
  mount = false,
  delay = 0,
}: {
  segments: TextSegment[];
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "p";
  className?: string;
  mount?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const active = mount || inView;

  let wordIdx = 0;

  return (
    <Tag ref={ref} className={className}>
      {segments.map((seg, sIdx) => {
        if (seg.br) {
          return <br key={`br-${sIdx}`} />;
        }
        const words = seg.text.split(/(\s+)/);
        return (
          <span key={`seg-${sIdx}`} style={seg.color ? { color: seg.color } : undefined}>
            {words.map((w, wIdx) => {
              if (/^\s+$/.test(w)) {
                return <span key={`sp-${sIdx}-${wIdx}`}>{w}</span>;
              }
              const idx = wordIdx++;
              return (
                <span key={`w-${sIdx}-${wIdx}`} className="inline-block overflow-hidden align-top">
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{
                      duration: 0.85,
                      delay: delay + idx * 0.045,
                      ease: [0.67, 0, 0.26, 1],
                    }}
                  >
                    {w}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
