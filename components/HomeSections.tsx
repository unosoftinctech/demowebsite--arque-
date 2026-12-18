"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AI_STACK,
  ASSETS,
  FAQS,
  JOURNAL_POSTS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/lib/data";
import {
  AnimatedCounter,
  OrangePill,
  PlusIcon,
  TextReveal,
} from "./Primitives";
import { ProjectCard } from "./ProjectCard";
import { PricingCards } from "./PricingCards";
import { JournalCard } from "./JournalCard";
import { ContactSection } from "./ContactSection";

/* 1. HERO SECTION */
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full h-[100vh] min-h-[680px] flex flex-col items-center justify-between overflow-hidden px-4 py-12 md:px-16 md:py-[124px]"
      style={{
        background: "linear-gradient(180deg, rgb(51, 51, 51) 0%, rgb(0, 0, 0) 100%)",
      }}
    >
      {/* Top spacer for fixed navbar */}
      <div className="h-8" />

      {/* Background Infinite Studio Chrome Ticker */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.44, 0, 0.56, 1] }}
        className="w-full flex items-center overflow-hidden ticker-fade-mask select-none pointer-events-none"
      >
        <div className="flex items-center gap-[88px] animate-ticker w-max">
          {[0, 1, 2, 3].map((i) => (
            <img
              key={i}
              src={ASSETS.studio3dLogo}
              alt="STUDIO"
              className="h-[110px] sm:h-[170px] md:h-[247px] w-auto object-contain shrink-0"
            />
          ))}
        </div>
      </motion.div>

      {/* Center Foreground Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
        className="pointer-events-none absolute left-1/2 top-[52.75%] -translate-x-1/2 -translate-y-1/2 z-[1] w-[92vw] max-w-[904px] h-[52vh] md:h-[760px] flex items-center justify-center"
      >
        <img
          src={ASSETS.heroPortrait}
          alt="Kovra Studio"
          className="w-full h-full object-contain"
        />
      </motion.div>

      {/* Bottom Headline + Indicator + Subheadline */}
      <div className="relative z-[2] w-full max-w-[1380px] flex flex-col items-center gap-4">
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.67, 0, 0.26, 1] }}
            className="text-h1"
            style={{ color: "var(--token-grey-40)" }}
          >
            AI-Driven Studio®
          </motion.h1>

          <motion.h5
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.44, 0, 0.56, 1] }}
            className="text-h5 max-w-[240px]"
            style={{ color: "var(--token-grey-40)" }}
          >
            It’s not just a studio. It’s a design intelligence lab.
          </motion.h5>
        </div>

        {/* Scroll Down Indicator Pill */}
        <motion.a
          href="#about-us"
          aria-label="Scroll to About Us"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center justify-center rounded-[24px] px-2 py-3 cursor-pointer"
          style={{ backgroundColor: "var(--token-orange)" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgb(0,0,0)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}

/* 2. ABOUT US GSAP SCROLL-SCRUBBED VIDEO & KEY MOTION SECTION */
function AboutUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string>(ASSETS.aboutVideo);

  // Pre-buffer MP4 as an in-memory Blob URL so GSAP Scrub seeks frames instantaneously
  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    fetch(ASSETS.aboutVideo)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!active || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      })
      .catch(() => {
        // Keep remote URL fallback if fetch fails
      });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    const mediaWrap = mediaWrapRef.current;
    const video = videoRef.current;
    if (!container || !mediaWrap || !video) return;

    let desiredTime = 0;
    let latestProgress = 0;

    const syncVideoToProgress = (progress: number) => {
      latestProgress = progress;
      if (!video.duration || Number.isNaN(video.duration)) return;
      const target = Math.min(
        video.duration - 0.04,
        Math.max(0.01, progress * video.duration)
      );
      desiredTime = target;
      if (!video.seeking && Math.abs(video.currentTime - target) > 0.01) {
        video.currentTime = target;
      }
    };

    const handleSeeked = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (Math.abs(video.currentTime - desiredTime) > 0.02) {
        video.currentTime = desiredTime;
      }
    };

    const handleLoadedMetadata = () => {
      syncVideoToProgress(latestProgress);
    };

    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    const ctx = gsap.context(() => {
      // 1. Subtle centered GSAP depth motion on the keycap container (strictly centered, zero horizontal shift)
      gsap.fromTo(
        mediaWrap,
        { yPercent: -1, scale: 0.94 },
        {
          yPercent: -4,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
          },
        }
      );

      // 2. Direct GSAP ScrollTrigger scrub driving the 3D AI keycap rotation video
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => syncVideoToProgress(self.progress),
        onRefresh: (self) => syncVideoToProgress(self.progress),
      });

      // 3. Reveal Intro_text cleanly at the bottom of the 2700px scroll track
      if (introTextRef.current) {
        gsap.fromTo(
          introTextRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: introTextRef.current,
              start: "top 88%",
              end: "top 58%",
              scrub: 0.4,
            },
          }
        );
      }
    }, containerRef);

    return () => {
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      ctx.revert();
    };
  }, [videoSrc]);

  return (
    <section
      id="about-us"
      className="w-full pb-20"
      style={{
        background: "linear-gradient(180deg, rgb(84, 84, 84) 0%, rgb(0, 0, 0) 100%)",
      }}
    >
      <div
        ref={containerRef}
        className="relative w-full min-h-[2400px] md:h-[2700px] flex flex-col items-center justify-start gap-[900px] md:gap-[1164px]"
        style={{ backgroundColor: "var(--token-black)" }}
      >
        {/* Sticky 100vh Viewport holding ONLY the centered AI Keycap media */}
        <div className="sticky top-0 w-full h-[100vh] overflow-hidden z-[1] flex items-center justify-center">
          <div
            ref={mediaWrapRef}
            className="pointer-events-none relative w-full h-full will-change-transform flex items-center justify-center"
          >
            <video
              ref={videoRef}
              src={videoSrc}
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-contain object-center opacity-95"
            />
          </div>
        </div>

        {/* Top Text Group (inset-x-0 mx-auto guarantees exact side alignment across all zoom levels) */}
        <div
          ref={textGroupRef}
          className="absolute top-[110px] md:top-[300px] inset-x-0 z-[2] w-full max-w-[1380px] mx-auto px-6 md:px-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pointer-events-none"
        >
          <div className="flex items-center gap-10 lg:gap-20 xl:gap-32 shrink-0">
            <h5
              className="text-h5 shrink-0"
              style={{ color: "var(--token-grey-40)" }}
            >
              Kovra®
            </h5>
            <h5
              className="text-h5 shrink-0"
              style={{ color: "var(--token-grey-40)" }}
            >
              ©2025
            </h5>
          </div>

          <h2 className="text-h2 text-left md:text-right max-w-[270px] lg:max-w-[310px] xl:max-w-[320px] shrink-0">
            <span style={{ color: "var(--token-white)" }}>{"// Empowered by AI."}</span>
            <br />
            <span style={{ color: "var(--token-grey-40)" }}>
              Driven by Human Vision.
            </span>
          </h2>
        </div>

        {/* Bottom Intro Text (sits below the 1164px scroll gap inside the 2700px Scroll_Container) */}
        <div
          ref={introTextRef}
          className="relative z-[2] flex-1 w-full max-w-[1380px] mx-auto px-6 md:px-11 flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between gap-6 pointer-events-none"
        >
          <div className="flex items-center gap-2 shrink-0">
            <PlusIcon size={14} />
            <h5 className="text-h5" style={{ color: "var(--token-grey-40)" }}>
              ABOUT US
            </h5>
          </div>

          <h2 className="text-h2 text-left md:text-right max-w-[270px] lg:max-w-[310px] xl:max-w-[320px] shrink-0">
            <span style={{ color: "var(--token-grey-40)" }}>
              We specialize in delivering digital products —{" "}
            </span>
            <span style={{ color: "var(--token-white)" }}>
              intelligently optimized through AI.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}

/* 3. SERVICES STICKY STACKING SECTION */
function ServicesSection() {
  return (
    <section id="services" className="w-full" style={{ backgroundColor: "var(--token-black)" }}>
      {/* Header */}
      <div className="w-full min-h-[45vh] px-6 py-20 flex items-center justify-center">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h5 className="text-h5" style={{ color: "var(--token-grey-40)" }}>
            /SERVICES
          </h5>

          <TextReveal
            as="h1"
            className="text-h1 max-w-[540px]"
            segments={[
              { text: "Future-ready design services, ", color: "var(--token-grey-40)" },
              { text: "Enhanced", color: "var(--token-grey-20)" },
              { text: "", br: true },
              { text: "by AI.", color: "var(--token-grey-20)" },
            ]}
          />

          <div className="hidden md:block w-[120px]" />

          <OrangePill textColor="black">4</OrangePill>
        </div>
      </div>

      {/* Sticky Stacking Service Cards */}
      <div className="relative w-full max-w-[1920px] mx-auto">
        {SERVICES.map((svc, idx) => (
          <div
            key={svc.number}
            className="lg:sticky w-full min-h-[760px] lg:h-[100vh] px-4 pt-6 pb-20 md:px-6 md:pt-8 md:pb-[124px] flex justify-center border-t border-white/10"
            style={{
              backgroundColor: "var(--token-black)",
              top: idx === 3 ? "90px" : `${90 + idx * 70}px`,
              zIndex: idx + 1,
            }}
          >
            <div className="w-full max-w-[1380px] h-full flex flex-col lg:flex-row items-start justify-between gap-10">
              {/* Left Number + Middle Details */}
              <div className="flex-1 flex flex-col md:flex-row items-start justify-between gap-8 lg:pr-16 h-full">
                <div>
                  <OrangePill textColor="black">{svc.number}</OrangePill>
                </div>

                <div className="flex-1 flex flex-col justify-between gap-16 md:gap-28 max-w-[540px]">
                  <h2 className="text-h2" style={{ color: "var(--token-cream)" }}>
                    {svc.title}
                  </h2>

                  <div className="flex flex-col gap-6">
                    <h6 className="text-h6" style={{ color: "var(--token-grey-40)" }}>
                      {svc.description}
                    </h6>

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap gap-2">
                        {svc.row1Tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/20 px-4 py-1.5 text-body-s-caps"
                            style={{ color: "var(--token-grey-40)" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {svc.row2Tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/20 px-4 py-1.5 text-body-s-caps"
                            style={{ color: "var(--token-grey-40)" }}
                          >
                            {tag}
                          </span>
                        ))}
                        <span
                          className="rounded-full border border-white/20 px-3.5 py-1.5 text-body-s-caps"
                          style={{ color: "var(--token-cream)" }}
                        >
                          + {svc.extraCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Video Card */}
              <div className="w-full lg:w-[440px] h-[420px] lg:h-[620px] rounded-[8px] overflow-hidden shrink-0 bg-neutral-900">
                <video
                  src={svc.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 4. WHY CHOOSE KOVRA SECTION */
function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-cream)" }}
    >
      {/* Header */}
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-grey-80)" }}>
            Why Choose Kovra?
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "Clarity, Speed, and Intelligence ", color: "var(--token-black)" },
            { text: "— Kovra Way", color: "var(--token-grey-60)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">4</OrangePill>
      </div>

      {/* Asymmetric 2x2 Bento Grid */}
      <div className="w-full max-w-[1380px] flex flex-col gap-2.5">
        {/* Row 1: 440px Dark Metallic + Flex White */}
        <div className="flex flex-col lg:flex-row gap-2.5">
          <div
            className="w-full lg:w-[440px] min-h-[380px] lg:h-[417px] rounded-[8px] p-8 md:p-16 flex flex-col justify-between bg-cover bg-bottom shrink-0"
            style={{
              backgroundImage: `url(${ASSETS.whyUsCard1Bg})`,
            }}
          >
            <div className="flex items-center gap-2.5">
              <PlusIcon size={18} />
              <h5 className="text-h5 text-white">Infinite Iteration</h5>
            </div>
            <p className="text-body max-w-[320px]" style={{ color: "var(--token-grey-20)" }}>
              With our AI pipelines, we explore hundreds of design directions before your
              morning coffee. You get faster drafts, higher clarity, and no bottlenecks.
            </p>
          </div>

          <div
            className="flex-1 min-h-[360px] lg:h-[417px] rounded-[8px] p-8 md:p-16 flex flex-col justify-between"
            style={{ backgroundColor: "var(--token-white)" }}
          >
            <div className="flex items-center gap-2.5">
              <PlusIcon size={18} />
              <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
                Augmented Intelligence
              </h5>
            </div>

            <div className="w-full flex justify-end">
              <AnimatedCounter
                end={60}
                suffix="%"
                className="font-light tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(64px, 7.8vw, 112px)", color: "var(--token-black)" }}
              />
            </div>

            <p
              className="text-body max-w-[320px] self-end"
              style={{ color: "var(--token-grey-60)" }}
            >
              Designers don’t compete with AI — they collaborate. We enhance ideation,
              iterations, and insights with AI-assisted workflows to save 60–80% of time.
            </p>
          </div>
        </div>

        {/* Row 2: Flex White + 420px Dark Gradient */}
        <div className="flex flex-col lg:flex-row gap-2.5">
          <div
            className="flex-1 min-h-[360px] lg:h-[417px] rounded-[8px] p-8 md:p-16 flex flex-col justify-between"
            style={{ backgroundColor: "var(--token-white)" }}
          >
            <div className="flex items-center gap-2.5">
              <PlusIcon size={18} />
              <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
                Brand-Consistent, Every Time
              </h5>
            </div>

            <div className="w-full flex justify-end">
              <AnimatedCounter
                end={98}
                suffix="%"
                className="font-light tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(64px, 7.8vw, 112px)", color: "var(--token-black)" }}
              />
            </div>

            <p
              className="text-body max-w-[320px] self-end"
              style={{ color: "var(--token-grey-60)" }}
            >
              From design systems to creative assets, our AI keeps your brand consistent
              across every screen, pixel, and platform.
            </p>
          </div>

          <div
            className="w-full lg:w-[440px] min-h-[380px] lg:h-[417px] rounded-[8px] p-8 md:p-16 flex flex-col justify-between shrink-0"
            style={{
              background: "linear-gradient(180deg, rgb(84, 84, 84) 0%, rgb(0, 0, 0) 100%)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <PlusIcon size={18} />
              <h5 className="text-h5 text-white">Launch 2x Faster</h5>
            </div>

            <div className="w-full flex justify-end">
              <AnimatedCounter
                end={2}
                suffix="x"
                className="font-light tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(64px, 7.8vw, 112px)", color: "var(--token-grey-40)" }}
              />
            </div>

            <p className="text-body text-right" style={{ color: "var(--token-grey-20)" }}>
              Our AI-accelerated sprint model shortens your timeline from months to weeks —
              while keeping feedback loops human and empathetic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. STACK SECTION (WITH VIDEO HOVER + CUSTOM CURSOR PILL) */
function StackSection() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });

  return (
    <section
      id="stack"
      className="relative w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-cream)" }}
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
    >
      {/* Floating Stack_hover Custom Cursor */}
      <AnimatePresence>
        {cursorLabel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            className="pointer-events-none fixed z-50 rounded-[8px] px-4 py-3 shadow-md hidden md:flex items-center"
            style={{
              left: mousePos.x + 16,
              top: mousePos.y + 16,
              backgroundColor: "var(--token-cream)",
              color: "var(--token-orange)",
            }}
          >
            <span className="text-h6 font-medium whitespace-nowrap">{cursorLabel}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-grey-80)" }}>
            Stack
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "Smart Tools. ", color: "var(--token-black)" },
            { text: "Stunning Results.", color: "var(--token-grey-60)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">6</OrangePill>
      </div>

      {/* 3x2 Grid */}
      <div className="w-full max-w-[1380px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {AI_STACK.map((tool) => {
          const isHovered = activeTool === tool.id;
          return (
            <div
              key={tool.id}
              onMouseEnter={() => {
                setActiveTool(tool.id);
                setCursorLabel(tool.cursorLabel);
              }}
              onMouseLeave={() => {
                setActiveTool(null);
                setCursorLabel(null);
              }}
              className="relative h-[280px] md:h-[352px] rounded-[8px] bg-white flex items-center justify-center overflow-hidden cursor-pointer"
            >
              {/* Static Logo */}
              <motion.img
                src={tool.image}
                alt={tool.name}
                animate={{ opacity: isHovered ? 0 : 1, scale: isHovered ? 0.92 : 1 }}
                transition={{ duration: 0.45, ease: [0.63, 0.01, 0.38, 0.99] }}
                className="w-[158px] h-[146px] object-contain"
              />

              {/* Hover 3D Video */}
              <motion.div
                animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.95 }}
                transition={{ duration: 0.45, ease: [0.63, 0.01, 0.38, 0.99] }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                {isHovered && (
                  <video
                    src={tool.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-[185px] h-[185px] object-contain"
                  />
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 6. PROJECTS SECTION */
function ProjectsSection() {
  return (
    <section
      id="projects"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-cream)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-grey-80)" }}>
            Projects
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "AI-crafted", color: "var(--token-black)" },
            { text: "", br: true },
            { text: "design ", color: "var(--token-black)" },
            { text: "highlights", color: "var(--token-grey-60)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">6</OrangePill>
      </div>

      <div className="w-full max-w-[1380px] grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROJECTS.slice(0, 4).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

/* 7. TESTIMONIALS SECTION */
function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-cream)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-grey-80)" }}>
            Testimonials
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "Clients on the power of ", color: "var(--token-black)" },
            { text: "AI", color: "var(--token-grey-60)" },
            { text: "", br: true },
            { text: "driven design.", color: "var(--token-grey-60)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">2</OrangePill>
      </div>

      <div className="w-full max-w-[1380px] flex flex-col gap-2.5">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.author}
            className="w-full rounded-[8px] bg-white p-6 flex flex-col lg:flex-row items-stretch gap-6"
          >
            {/* Portrait */}
            <div className="w-full lg:w-[440px] h-[300px] lg:h-[417px] rounded-[8px] overflow-hidden shrink-0">
              <img
                src={t.image}
                alt={t.author}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Quote & Author */}
            <div className="flex-1 flex flex-col justify-between gap-10 p-2 md:p-8">
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                {t.quote}
              </h4>
              <div className="flex items-center gap-2.5">
                <PlusIcon size={20} />
                <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
                  {t.author}
                </h5>
              </div>
            </div>

            {/* Vertical Divider */}
            <div
              className="hidden lg:block w-[2px] self-stretch"
              style={{ backgroundColor: "var(--token-cream)" }}
            />

            {/* Metric Counter */}
            <div className="lg:w-[320px] flex flex-col items-end justify-end gap-2.5 p-2 md:p-6">
              <AnimatedCounter
                end={t.metricValue}
                suffix={t.metricSuffix}
                className="font-light tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(64px, 7.5vw, 112px)", color: "var(--token-black)" }}
              />
              <p className="text-body text-right" style={{ color: "var(--token-grey-80)" }}>
                {t.metricLabel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 8. PRICING SECTION */
function PricingSection() {
  return (
    <section
      id="pricing"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-black)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-cream)" }}>
            Kovra Pricing
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "Transparent. ", color: "var(--token-grey-20)" },
            { text: "Flexible.", color: "var(--token-grey-40)" },
            { text: "", br: true },
            { text: "Built for scale.", color: "var(--token-grey-40)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">3</OrangePill>
      </div>

      <PricingCards />
    </section>
  );
}

/* 9. FAQS SECTION */
function FaqsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex justify-center"
      style={{ backgroundColor: "var(--token-black)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col lg:flex-row items-start justify-between gap-12">
        {/* Left Heading */}
        <div className="flex-1 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <PlusIcon size={14} />
            <h5 className="text-h5" style={{ color: "var(--token-cream)" }}>
              FAQs
            </h5>
          </div>

          <TextReveal
            as="h1"
            className="text-h1 max-w-[540px] py-4"
            segments={[
              { text: "Got any Questions? ", color: "var(--token-grey-20)" },
              { text: "We've got answers.", color: "var(--token-grey-40)" },
            ]}
          />

          <OrangePill textColor="white">5</OrangePill>
        </div>

        {/* Right Accordion Stack */}
        <div className="w-full lg:max-w-[640px] flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full rounded-[16px] p-6 cursor-pointer overflow-hidden transition-colors"
                style={{ backgroundColor: "var(--token-grey-80)" }}
              >
                <div className="flex items-center justify-between gap-6">
                  <h6 className="text-h6" style={{ color: "var(--token-grey-20)" }}>
                    {faq.question}
                  </h6>
                  <div className="px-2 shrink-0">
                    <PlusIcon
                      size={18}
                      color="var(--token-grey-60)"
                      rotate={isOpen ? 45 : 0}
                    />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 20 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p
                        className="text-body-m pr-10"
                        style={{ color: "var(--token-grey-40)" }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 10. LATEST JOURNAL SECTION */
function JournalSection() {
  return (
    <section
      id="journal"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
      style={{ backgroundColor: "var(--token-black)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <PlusIcon size={14} />
          <h5 className="text-h5" style={{ color: "var(--token-cream)" }}>
            Latest Journal
          </h5>
        </div>

        <TextReveal
          as="h1"
          className="text-h1 max-w-[540px]"
          segments={[
            { text: "Insights, ideas, & everything", color: "var(--token-cream)" },
            { text: "", br: true },
            { text: "we're learning.", color: "var(--token-grey-40)" },
          ]}
        />

        <div className="hidden md:block w-[160px]" />

        <OrangePill textColor="white">3</OrangePill>
      </div>

      <div className="w-full max-w-[1380px] flex flex-col gap-6">
        {JOURNAL_POSTS.slice(0, 3).map((post) => (
          <JournalCard key={post.id} post={post} theme="dark" />
        ))}
      </div>
    </section>
  );
}

export function HomeSections() {
  useEffect(() => {
    // Ensure page starts at top cleanly on load
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="w-full flex flex-col">
      <HeroSection />
      <AboutUsSection />
      <ServicesSection />
      <WhyUsSection />
      <StackSection />
      <ProjectsSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqsSection />
      <JournalSection />
      <ContactSection />
    </div>
  );
}
