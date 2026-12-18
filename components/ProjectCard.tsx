"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PlusIcon } from "./Primitives";
import type { ProjectItem } from "@/lib/data";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/project/${project.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col gap-3 rounded-[8px] overflow-hidden cursor-pointer transition-colors duration-300"
      style={{
        backgroundColor: hovered ? "var(--token-white)" : "transparent",
      }}
    >
      {/* Image Reveal Container (Workshop/ImageRevealCard.tsx) */}
      <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[620px] rounded-[8px] overflow-hidden bg-white">
        {/* Bottom Hover Image */}
        <img
          src={project.hover}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Top Cover Image (slides up on hover) */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          animate={{ y: hovered ? "-100%" : "0%" }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Subtle radial dark scrim so centered white title stays readable */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 60%)",
            opacity: hovered ? 0.65 : 0.85,
          }}
        />

        {/* Centered Title */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
          <span
            className="text-center font-semibold tracking-[-0.03em] leading-[1.4em] text-[28px] md:text-[40px]"
            style={{
              color: "var(--token-grey-20)",
              textShadow: "0 2px 24px rgba(0,0,0,0.35)",
            }}
          >
            {project.title}
          </span>
        </div>
      </div>

      {/* Bottom Meta Card */}
      <div
        className="w-full flex items-center justify-between gap-3 px-6 py-7 md:px-8 md:py-8 rounded-[8px] bg-white"
        style={{ minHeight: 97 }}
      >
        <div className="flex items-center gap-3">
          <PlusIcon size={20} rotate={hovered ? 360 : 0} />
          <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
            {project.industry}
          </h5>
        </div>
        <p className="text-body" style={{ color: "var(--token-black)" }}>
          {project.year}
        </p>
      </div>
    </Link>
  );
}
