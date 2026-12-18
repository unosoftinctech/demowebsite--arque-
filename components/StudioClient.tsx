"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ASSETS,
  STUDIO_ACHIEVEMENTS,
  STUDIO_AWARDS,
  STUDIO_CLIENTS,
  STUDIO_PHILOSOPHY,
  STUDIO_TEAM,
} from "@/lib/data";
import { AnimatedCounter, TextReveal } from "./Primitives";
import { ContactSection } from "./ContactSection";

export function StudioClient() {
  const [hoveredPhil, setHoveredPhil] = useState<number | null>(null);
  const [teamIdx, setTeamIdx] = useState(0);

  const activeMember = STUDIO_TEAM[teamIdx];

  return (
    <div className="w-full flex flex-col">
      {/* 1. About Hero Section */}
      <section
        id="hero"
        className="w-full min-h-[100vh] px-4 pt-36 pb-16 md:px-16 md:pt-[156px] md:pb-20 flex flex-col items-center justify-between gap-16 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgb(51, 51, 51) 0%, rgb(0, 0, 0) 100%)",
        }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-4">
          <TextReveal
            as="h1"
            mount
            className="text-h1 max-w-[640px]"
            segments={[
              { text: "A Digital Product Studio®. ", color: "var(--token-white)" },
              { text: "Powered by AI. Driven by Design.", color: "var(--token-grey-40)" },
            ]}
          />

          <motion.h5
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.44, 0, 0.56, 1] }}
            className="text-h5 max-w-[258px]"
            style={{ color: "var(--token-grey-40)" }}
          >
            We craft future-ready digital experiences with high precision, radical
            speed, and soul.
          </motion.h5>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.44, 0, 0.56, 1] }}
          className="w-full max-w-[1084px] flex items-center justify-center"
        >
          <img
            src={ASSETS.studio3dLogo}
            alt="STUDIO"
            className="w-full h-auto max-h-[246px] object-contain"
          />
        </motion.div>
      </section>

      {/* 2. Achievements Section */}
      <section
        id="achievements"
        className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-cream)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-h1" style={{ color: "var(--token-grey-60)" }}>
              Achievements®
            </h1>
            <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
              {"//004"}
            </h5>
          </div>
          <h5 className="text-h5 max-w-[258px]" style={{ color: "var(--token-grey-60)" }}>
            A showcase of our most significant milestones, recognitions, and breakthroughs.
          </h5>
        </div>

        <div className="w-full max-w-[1380px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {STUDIO_ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="rounded-[4px] bg-white p-6 min-h-[300px] lg:h-[420px] flex flex-col justify-between"
            >
              <div className="flex items-baseline gap-1">
                <AnimatedCounter
                  end={Number(item.number)}
                  className="font-light tracking-[-0.04em] leading-none"
                  style={{ fontSize: 84, color: "var(--token-black)" }}
                />
                <span
                  className="font-light tracking-[-0.04em] leading-none"
                  style={{ fontSize: 64, color: "var(--token-black)" }}
                >
                  {item.suffix}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <div
                  className="w-full h-px"
                  style={{ backgroundColor: "var(--token-cream)" }}
                />
                <h5 className="text-h5" style={{ color: "var(--token-grey-60)" }}>
                  {item.title}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Awards Section */}
      <section
        id="awards"
        className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-cream)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-h1" style={{ color: "var(--token-grey-60)" }}>
              Awards®
            </h1>
            <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
              {"//004"}
            </h5>
          </div>
          <h5 className="text-h5 max-w-[258px]" style={{ color: "var(--token-grey-60)" }}>
            A testament to our commitment, creativity, and impact.
          </h5>
        </div>

        <div className="w-full max-w-[1380px] flex flex-col lg:flex-row items-start gap-12 lg:gap-48">
          <div className="shrink-0">
            <AnimatedCounter
              end={4}
              className="font-light tracking-[-0.04em] leading-none"
              style={{ fontSize: "clamp(96px, 11vw, 156px)", color: "var(--token-grey-80)" }}
            />
          </div>

          <div className="flex-1 w-full flex flex-col">
            {STUDIO_AWARDS.map((award) => (
              <div
                key={award.num}
                className="w-full border-t border-black/15 py-12 px-2 md:px-4 flex flex-col md:flex-row items-start justify-between gap-6"
              >
                <div className="w-[160px] flex flex-col items-start gap-2.5 shrink-0">
                  <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
                    {award.source}
                  </h6>
                  <span
                    className="inline-flex items-center justify-center rounded-[24px] px-2 py-3 text-h6 leading-none"
                    style={{
                      backgroundColor: "var(--token-orange)",
                      color: "var(--token-cream)",
                    }}
                  >
                    {award.num}
                  </span>
                </div>

                <div className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <h3 className="text-h3 flex-1" style={{ color: "var(--token-black)" }}>
                    {award.title}
                  </h3>
                  <h6
                    className="text-h6 max-w-[320px]"
                    style={{ color: "var(--token-grey-60)" }}
                  >
                    {award.description}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clients Section */}
      <section
        id="clients"
        className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-cream)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-h1" style={{ color: "var(--token-grey-60)" }}>
              Our Clients®
            </h1>
            <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
              {"//2024-2025"}
            </h5>
          </div>
          <h5 className="text-h5 max-w-[258px]" style={{ color: "var(--token-grey-60)" }}>
            Proud to have partnered with visionary brands and organizations across
            industries.
          </h5>
        </div>

        <div className="w-full max-w-[1380px] flex flex-col gap-2.5">
          {[1, 2].map((row) => (
            <div key={row} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="hidden lg:block" />
              {STUDIO_CLIENTS.filter((c) => c.row === row).map((client, idx) => (
                <div
                  key={idx}
                  className="rounded-[4px] bg-white p-6 h-[280px] lg:h-[420px] flex flex-col justify-between"
                >
                  <div className="flex-1 flex items-center justify-center">
                    <img
                      src={client.logo}
                      alt={`Client ${idx + 1}`}
                      className="w-[90px] h-[112px] object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <div
                      className="w-full h-px"
                      style={{ backgroundColor: "var(--token-cream)" }}
                    />
                    <h5 className="text-h5" style={{ color: "var(--token-grey-60)" }}>
                      {client.year}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 5. Philosophy Section */}
      <section
        id="philosphy"
        className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-cream)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-h1" style={{ color: "var(--token-grey-60)" }}>
              Studio Philosophy®
            </h1>
            <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
              {"//004"}
            </h5>
          </div>
          <h5 className="text-h5 max-w-[258px]" style={{ color: "var(--token-grey-60)" }}>
            At Kovra Studio, we believe the future of creativity is not artificial —
            it&apos;s amplified. We fuse human intuition with intelligent systems to craft
            experiences.
          </h5>
        </div>

        <div className="w-full max-w-[1380px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {STUDIO_PHILOSOPHY.map((card, idx) => {
            const isHovered = hoveredPhil === idx;
            return (
              <div
                key={card.num}
                onMouseEnter={() => setHoveredPhil(idx)}
                onMouseLeave={() => setHoveredPhil(null)}
                className="relative rounded-[4px] bg-white p-6 h-[360px] lg:h-[420px] flex flex-col justify-between overflow-hidden cursor-default"
              >
                {/* Hover Reveal Background Image + Scrim */}
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${ASSETS.philosophyHoverBg})` }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-black/50"
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                />

                <div className="relative z-10 flex flex-col gap-2.5">
                  <h3
                    className="text-h3 transition-colors duration-300"
                    style={{
                      color: isHovered ? "var(--token-white)" : "var(--token-black)",
                    }}
                  >
                    {card.title}
                  </h3>
                  <h6
                    className="text-h6 transition-colors duration-300"
                    style={{
                      color: isHovered ? "var(--token-white)" : "var(--token-grey-60)",
                    }}
                  >
                    {card.details}
                  </h6>
                </div>

                <div className="relative z-10 flex flex-col gap-2.5">
                  <div
                    className="w-full h-px transition-colors duration-300"
                    style={{
                      backgroundColor: isHovered
                        ? "rgba(255,255,255,0.3)"
                        : "var(--token-cream)",
                    }}
                  />
                  <h6
                    className="text-h6 text-right transition-colors duration-300"
                    style={{
                      color: isHovered ? "var(--token-white)" : "var(--token-grey-60)",
                    }}
                  >
                    {card.num}
                  </h6>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Team Carousel Section */}
      <section
        id="team"
        className="w-full px-4 pt-20 pb-10 md:px-16 md:pt-[124px] md:pb-16 flex flex-col items-center gap-20"
        style={{
          background: "linear-gradient(180deg, rgb(51, 51, 51) 0%, rgb(18, 18, 18) 100%)",
        }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <h1 className="text-h1" style={{ color: "var(--token-cream)" }}>
              Team®
            </h1>
            <h5 className="text-h5" style={{ color: "var(--token-grey-20)" }}>
              {"//005"}
            </h5>
          </div>
          <h5 className="text-h5 max-w-[258px]" style={{ color: "var(--token-grey-40)" }}>
            A collective of passionate thinkers, creators, and innovators united by a
            shared vision.
          </h5>
        </div>

        {/* Interactive Carousel */}
        <div className="w-full max-w-[1380px] flex flex-col gap-4">
          <div className="relative w-full h-[520px] md:h-[640px] rounded-[8px] overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeMember.name}
                src={activeMember.image}
                alt={activeMember.name}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(114deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.1) 55%)",
              }}
            />

            <div className="relative z-10 h-full p-6 md:p-10 flex flex-col justify-between">
              <div className="pt-12 md:pt-28 max-w-[520px] flex flex-col gap-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMember.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col gap-4"
                  >
                    <h3 className="text-h3 text-white">{activeMember.quote}</h3>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h4 className="text-h4 text-white">{activeMember.name}</h4>
                      <span className="text-h6" style={{ color: "var(--token-grey-40)" }}>
                        {activeMember.role}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnail Strip + Arrows */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {STUDIO_TEAM.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setTeamIdx(i)}
                      className="rounded-[4px] overflow-hidden w-[96px] md:w-[134px] h-[68px] md:h-[90px] cursor-pointer transition-opacity shrink-0"
                      style={{ opacity: i === teamIdx ? 1 : 0.28 }}
                    >
                      <img
                        src={m.thumbnail}
                        alt={m.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Previous team member"
                    onClick={() =>
                      setTeamIdx((i) => (i - 1 + STUDIO_TEAM.length) % STUDIO_TEAM.length)
                    }
                    className="h-11 w-11 rounded-full border border-white/30 bg-black/40 text-white flex items-center justify-center hover:bg-[var(--token-orange)] hover:border-[var(--token-orange)] transition-colors cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next team member"
                    onClick={() => setTeamIdx((i) => (i + 1) % STUDIO_TEAM.length)}
                    className="h-11 w-11 rounded-full border border-white/30 bg-black/40 text-white flex items-center justify-center hover:bg-[var(--token-orange)] hover:border-[var(--token-orange)] transition-colors cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
