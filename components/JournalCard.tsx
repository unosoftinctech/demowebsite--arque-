"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PlusIcon } from "./Primitives";
import type { JournalPost } from "@/lib/data";

export function JournalCard({
  post,
  theme = "dark",
}: {
  post: JournalPost;
  theme?: "dark" | "light";
}) {
  const [hovered, setHovered] = useState(false);

  const isDark = theme === "dark";
  const borderColor = isDark
    ? "rgba(255, 255, 255, 0.14)"
    : "rgba(0, 0, 0, 0.14)";
  const titleColor = isDark ? "var(--token-grey-20)" : "var(--token-black)";
  const metaColor = isDark ? "var(--token-grey-40)" : "var(--token-grey-80)";

  return (
    <Link
      href={`/journal/${post.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full flex flex-col sm:flex-row items-stretch gap-6 py-6 px-2 md:px-6 border-t cursor-pointer transition-colors"
      style={{ borderColor }}
    >
      {/* Thumbnail (expands smoothly on hover matching Framer Desktop_Light/Dark variants) */}
      <div className="w-full sm:w-[252px] h-[220px] sm:h-[252px] flex items-start justify-start shrink-0 overflow-hidden rounded-[4px]">
        <motion.div
          className="overflow-hidden rounded-[4px] w-full h-full sm:origin-top-left"
          animate={{
            width: hovered ? "100%" : "82%",
            height: hovered ? "100%" : "82%",
          }}
          transition={{ duration: 0.5, ease: [0.74, 0.01, 0.35, 0.99] }}
        >
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover rounded-[4px]"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between gap-8">
        <div className="flex items-start justify-between gap-4">
          <h3
            className="text-h3 max-w-[440px] transition-colors"
            style={{ color: hovered ? "var(--token-orange)" : titleColor }}
          >
            {post.title}
          </h3>
          <PlusIcon size={20} rotate={hovered ? 90 : 0} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h6 className="text-h6" style={{ color: metaColor }}>
              {post.category}
            </h6>
            <span className="text-body-m" style={{ color: metaColor }}>
              •
            </span>
            <p className="text-body" style={{ color: metaColor }}>
              {post.publishDate}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
