"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PlusIcon } from "./Primitives";

function LavaShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = (canvas.width = canvas.offsetWidth || 1440);
    let height = (canvas.height = canvas.offsetHeight || 640);

    const onResize = () => {
      if (!canvas) return;
      if (canvas.offsetWidth > 0 && canvas.offsetHeight > 0) {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      }
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(canvas);
    window.addEventListener("resize", onResize);

    const render = (timeMs: number) => {
      const t = timeMs * 0.00035;
      ctx.clearRect(0, 0, width, height);

      // Transparent canvas composited over CSS mist fallback + luminous dynamic silver clouds
      ctx.save();
      if ("filter" in ctx) {
        ctx.filter = "blur(72px)";
      }

      const blobs = [
        {
          x: width * (0.14 + 0.06 * Math.sin(t * 0.9)),
          y: height * (0.86 + 0.05 * Math.cos(t * 0.8)),
          r: Math.max(width, height) * 0.44,
          color: "rgba(232, 232, 232, 0.86)",
        },
        {
          x: width * (0.44 + 0.1 * Math.cos(t * 0.7 + 1.1)),
          y: height * (0.76 + 0.07 * Math.sin(t * 1.1)),
          r: Math.max(width, height) * 0.48,
          color: "rgba(218, 218, 218, 0.78)",
        },
        {
          x: width * (0.76 + 0.08 * Math.sin(t * 1.1 + 2.4)),
          y: height * (0.9 + 0.06 * Math.cos(t * 0.7)),
          r: Math.max(width, height) * 0.38,
          color: "rgba(195, 195, 195, 0.68)",
        },
        {
          x: width * (0.84 + 0.05 * Math.cos(t * 1.2)),
          y: height * (0.28 + 0.05 * Math.sin(t * 0.9)),
          r: Math.max(width, height) * 0.34,
          color: "rgba(0, 0, 0, 0.98)",
        },
        {
          x: width * (0.18 + 0.08 * Math.sin(t * 1.0)),
          y: height * (0.22 + 0.05 * Math.cos(t * 0.8)),
          r: Math.max(width, height) * 0.32,
          color: "rgba(0, 0, 0, 0.95)",
        },
      ];

      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.color);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Top black gradient keeping phone, email, and top-right links high-contrast
      const topGrad = ctx.createLinearGradient(0, 0, 0, height * 0.44);
      topGrad.addColorStop(0, "rgba(0, 0, 0, 1)");
      topGrad.addColorStop(0.55, "rgba(0, 0, 0, 0.78)");
      topGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, width, height * 0.48);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
      aria-hidden="true"
    />
  );
}

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/studio" },
  { label: "Project", href: "/project" },
  { label: "Pricing", href: "/pricing" },
  { label: "Journal", href: "/journal" },
];

const FOOTER_SOCIAL = [
  { label: "Twitter", href: "https://x.com" },
  { label: "Linkedin", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

export function Footer() {
  return (
    <footer
      className="relative w-full min-h-[640px] px-6 py-16 md:px-16 md:pt-[124px] md:pb-16 flex flex-col items-center justify-between gap-12 overflow-hidden"
      style={{
        backgroundColor: "var(--token-black)",
        backgroundImage:
          "radial-gradient(ellipse 68% 58% at 45% 88%, rgba(215, 215, 215, 0.45) 0%, rgba(120, 120, 120, 0.2) 48%, rgba(0, 0, 0, 0) 78%), radial-gradient(ellipse 46% 42% at 14% 86%, rgba(205, 205, 205, 0.36) 0%, rgba(0, 0, 0, 0) 72%)",
      }}
    >
      <LavaShaderCanvas />

      {/* Top Grid */}
      <div className="relative z-10 w-full max-w-[1380px] flex flex-col lg:flex-row items-start justify-between gap-12">
        {/* Left: Phone + Let's Talk / Email */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-0 lg:pt-9">
          <a
            href="tel:12345678910"
            className="sm:w-[210px] shrink-0 inline-flex items-center gap-2 text-h5 transition-opacity hover:opacity-80"
            style={{ color: "var(--token-cream)" }}
          >
            <PlusIcon size={14} />
            <span>(333)34554355</span>
          </a>

          <div className="flex flex-col gap-2">
            <h3 className="text-h3" style={{ color: "var(--token-grey-40)" }}>
              Let&apos;s Talk
            </h3>
            <a
              href="mailto:hello@kovra.studio"
              className="text-h3 transition-colors hover:text-[var(--token-orange)]"
              style={{ color: "var(--token-cream)" }}
            >
              hello@kovra.studio
            </a>
          </div>
        </div>

        {/* Right: Navigation + Social Media */}
        <div className="flex items-start justify-between gap-16 sm:gap-24 lg:gap-0 lg:w-[445px] xl:w-[465px] self-end lg:self-auto shrink-0">
          <div className="flex flex-col items-end gap-2">
            <p className="text-body-m mb-1" style={{ color: "var(--token-grey-20)" }}>
              Navigation
            </p>
            {FOOTER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group inline-flex items-center gap-2 text-body-m transition-colors hover:text-[var(--token-orange)]"
                style={{ color: "var(--token-grey-40)" }}
              >
                <span>{item.label}</span>
                <span className="text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-end gap-2">
            <p className="text-body-m mb-1" style={{ color: "var(--token-grey-20)" }}>
              Social Media
            </p>
            {FOOTER_SOCIAL.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-body-m transition-colors hover:text-[var(--token-orange)]"
                style={{ color: "var(--token-grey-40)" }}
              >
                <span>{item.label}</span>
                <span className="text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Giant Wordmark + Legal */}
      <div className="relative z-10 w-full max-w-[1380px] flex flex-col items-center gap-5">
        <h2
          className="font-bdo font-bold text-center select-none w-full leading-[0.9] tracking-[-0.04em]"
          style={{
            fontSize: "clamp(88px, 14.3vw, 204px)",
            background:
              "linear-gradient(180deg, rgba(16, 16, 16, 0.72) 0%, rgba(16, 16, 16, 0.36) 58%, rgba(16, 16, 16, 0.04) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Kovra
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-5">
          <Link
            href="/privacy-policy"
            className="text-body-s-caps text-white hover:text-[var(--token-orange)] transition-colors"
          >
            Privacy Policy
          </Link>
          <span
            className="h-1 w-1"
            style={{ backgroundColor: "var(--token-cream)" }}
          />
          <Link
            href="/term-of-service"
            className="text-body-s-caps text-white hover:text-[var(--token-orange)] transition-colors"
          >
            Term of Service
          </Link>
          <span
            className="h-1 w-1"
            style={{ backgroundColor: "var(--token-cream)" }}
          />
          <span className="text-body-s-caps text-white">
            Created by Kovra Studio
          </span>
        </div>
      </div>
    </footer>
  );
}
