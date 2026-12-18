"use client";

import { useState } from "react";
import type { JournalPost } from "@/lib/data";
import { JournalCard } from "./JournalCard";
import { OrangePill, PlusIcon, TextReveal } from "./Primitives";

export function JournalDetailClient({
  post,
  otherPosts,
}: {
  post: JournalPost;
  otherPosts: JournalPost[];
}) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(false);

  const shownPosts = otherPosts.slice(0, visibleCount);
  const hasMore = visibleCount < otherPosts.length;

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount(otherPosts.length);
      setLoading(false);
    }, 300);
  };

  return (
    <section
      id="journal-details"
      className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-[124px] flex flex-col items-center gap-14"
      style={{ backgroundColor: "var(--token-cream)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col gap-12">
        {/* Header */}
        <TextReveal
          as="h1"
          mount
          className="text-h1 max-w-[680px]"
          segments={[{ text: post.title, color: "var(--token-black)" }]}
        />

        {/* Category & Publish Date */}
        <div className="flex flex-wrap items-center gap-12 py-6 px-2 border-y border-black/10">
          <div className="flex flex-col gap-2">
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              Category
            </h6>
            <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
              {post.category}
            </h4>
          </div>
          <div className="flex flex-col gap-2">
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              Publish Date
            </h6>
            <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
              {post.publishDate}
            </h4>
          </div>
        </div>

        {/* Banner */}
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-[360px] md:h-[640px] object-cover rounded-[4px]"
        />

        {/* Article Rich Text Body */}
        <article className="w-full max-w-[680px] flex flex-col gap-6 pt-4">
          {post.content.map((block, idx) => {
            if (block.type === "h3") {
              return (
                <h3
                  key={idx}
                  className="text-h3 pt-4"
                  style={{ color: "var(--token-black)" }}
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === "h4") {
              return (
                <h4
                  key={idx}
                  className="text-h4 pt-2"
                  style={{ color: "var(--token-black)" }}
                >
                  {block.text}
                </h4>
              );
            }
            if (block.type === "h5") {
              return (
                <h5
                  key={idx}
                  className="text-h5 pt-2"
                  style={{ color: "var(--token-black)" }}
                >
                  {block.text}
                </h5>
              );
            }
            if (block.type === "ul") {
              return (
                <ul
                  key={idx}
                  className="list-disc pl-6 flex flex-col gap-2 text-body"
                  style={{ color: "var(--token-grey-60)" }}
                >
                  {block.items?.map((li, i) => (
                    <li key={i}>{li}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p
                key={idx}
                className="text-body leading-relaxed"
                style={{ color: "var(--token-grey-60)" }}
              >
                {block.text}
              </p>
            );
          })}
        </article>

        {/* Explore More */}
        <div className="w-full pt-24 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <h1 className="text-h1" style={{ color: "var(--token-black)" }}>
              Explore More
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <PlusIcon size={14} />
                <span className="text-h5" style={{ color: "var(--token-grey-80)" }}>
                  Latest Journal
                </span>
              </div>
              <OrangePill textColor="white">{otherPosts.length}</OrangePill>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {shownPosts.map((p) => (
              <JournalCard key={p.id} post={p} theme="light" />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2.5 rounded-[27px] px-6 py-4 text-h6 cursor-pointer transition-colors hover:bg-[var(--token-orange)]"
                style={{
                  backgroundColor: "var(--token-black)",
                  color: "var(--token-grey-20)",
                }}
              >
                <span>{loading ? "Loading..." : "Load More"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
