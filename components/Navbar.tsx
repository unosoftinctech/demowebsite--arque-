"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { RunningStrokeButton } from "./RunningStrokeButton";
import { PlusIcon } from "./Primitives";

const NAV_ITEMS = [
  { seq: "1.0", name: "Studio", href: "/studio" },
  { seq: "2.0", name: "Projects", href: "/project" },
  { seq: "3.0", name: "Pricing", href: "/pricing" },
  { seq: "4.0", name: "Journal", href: "/journal" },
];

const SOCIAL_ITEMS = [
  { seq: "1.0", title: "TWITTER", href: "https://x.com/framer" },
  { seq: "2.0", title: "INSTAGRAM", href: "https://www.instagram.com/framer" },
  { seq: "3.0", title: "LINKEDIN", href: "https://www.linkedin.com/company/framer" },
];

function MenuTab({
  label,
  href,
  onSelect,
  mobile = false,
}: {
  label: string;
  href: string;
  onSelect: () => void;
  mobile?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      href={href}
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex flex-col items-start cursor-pointer"
    >
      <motion.span
        className={mobile ? "text-h3" : "text-h1"}
        animate={{
          color: hovered ? "rgb(255, 87, 0)" : "rgb(0, 0, 0)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 60 }}
      >
        {label}
      </motion.span>
      <motion.div
        className="h-[4px] w-full origin-left rounded-full"
        initial={false}
        animate={{
          scaleX: hovered ? 1 : 0,
          backgroundColor: "rgb(255, 87, 0)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 50 }}
      />
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const setOpen = (next: boolean) => setOpenForPath(next ? pathname : null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scrolledPastDarkHero, setScrolledPastDarkHero] = useState(false);

  // Cream-background routes use dark navbar text (Template - Dark in Framer)
  const isLightPage =
    pathname.startsWith("/project") ||
    pathname.startsWith("/journal") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/term-of-service");

  useEffect(() => {
    const onScroll = () => {
      // On home & studio, after scrolling past dark hero/services into cream sections, keep legible backdrop
      setScrolledPastDarkHero(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkText = isLightPage;

  return (
    <motion.header
      initial={{ opacity: 0, y: -150 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 1.8, bounce: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
    >
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="pointer-events-auto w-full max-w-[1440px] overflow-hidden"
        style={{
          backgroundColor: open
            ? "var(--token-white)"
            : isLightPage
            ? scrolledPastDarkHero
              ? "rgba(241, 237, 233, 0.86)"
              : "transparent"
            : scrolledPastDarkHero
            ? "rgba(12, 12, 12, 0.72)"
            : "transparent",
          backdropFilter: !open && scrolledPastDarkHero ? "blur(16px)" : undefined,
          WebkitBackdropFilter: !open && scrolledPastDarkHero ? "blur(16px)" : undefined,
          borderRadius: open ? "0 0 12px 12px" : "0px",
          boxShadow: open ? "0 20px 60px rgba(0,0,0,0.18)" : "none",
        }}
      >
        {/* Top Row */}
        <div className="flex items-center justify-between gap-6 px-6 py-3 md:px-10">
          {/* Logo */}
          <Link
            href="/"
            className="font-bdo text-[24px] leading-[2em] tracking-[-0.01em] select-none transition-colors shrink-0"
            style={{
              color: open
                ? "var(--token-black)"
                : darkText
                ? "var(--token-black)"
                : "var(--token-cream)",
            }}
          >
            Kovra<span className="font-bdo-ss">®</span>
          </Link>

          {/* Desktop Primary Links Pill Bar */}
          {!open && (
            <div
              className="hidden md:flex flex-1 items-center justify-center gap-[54px] px-[14px] py-[14px] rounded-[6px]"
              style={{
                backgroundColor: darkText
                  ? "rgba(0, 0, 0, 0.03)"
                  : "rgba(255, 255, 255, 0.02)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                const isOrange = hoveredIdx === idx || isActive;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="inline-flex items-center gap-3 h-[30px] cursor-pointer transition-colors"
                  >
                    <span
                      className="text-body-m transition-colors"
                      style={{
                        color: darkText ? "var(--token-grey-60)" : "var(--token-grey-40)",
                      }}
                    >
                      {item.seq}
                    </span>
                    <span
                      className="text-body transition-colors"
                      style={{
                        color: isOrange
                          ? "var(--token-orange)"
                          : darkText
                          ? "var(--token-black)"
                          : "var(--token-cream)",
                      }}
                    >
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right Action: RunningStrokeButton (closed) OR Close Button (open) */}
          <div className="flex items-center justify-end shrink-0">
            {!open ? (
              <RunningStrokeButton onClick={() => setOpen(true)} />
            ) : (
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-transform hover:rotate-90"
                style={{ color: "var(--token-black)" }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 4L16 16M16 4L4 16"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Expanded Menu Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 38 }}
              className="flex flex-col gap-6 px-6 pb-8 pt-2 md:px-10"
            >
              {/* Menu Links */}
              <div className="flex flex-col items-center justify-center gap-4 pb-6">
                <p className="text-body-s-caps text-center" style={{ color: "var(--token-grey-60)" }}>
                  MENU
                </p>
                <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-5 md:gap-12">
                  <div className="md:hidden">
                    <MenuTab label="Home" href="/" onSelect={() => setOpen(false)} mobile />
                  </div>
                  {NAV_ITEMS.map((item) => (
                    <MenuTab
                      key={item.href}
                      label={item.name}
                      href={item.href}
                      onSelect={() => setOpen(false)}
                    />
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-t border-[var(--token-cream)] pt-6">
                <div className="flex flex-col gap-2">
                  <h5 className="text-h5" style={{ color: "var(--token-grey-60)" }}>
                    Let&apos;s Talk
                  </h5>
                  <a
                    href="mailto:hello@kovra.studio"
                    className="text-h3 transition-colors hover:text-[var(--token-orange)]"
                    style={{ color: "var(--token-grey-80)" }}
                  >
                    hello@kovra.studio
                  </a>
                  <a
                    href="tel:12345678910"
                    className="inline-flex items-center gap-2 text-h5 mt-1"
                    style={{ color: "var(--token-grey-80)" }}
                  >
                    <PlusIcon size={14} />
                    <span>(333)34554355</span>
                  </a>
                </div>

                {/* Social Pills */}
                <div className="flex flex-wrap items-center gap-3">
                  {SOCIAL_ITEMS.map((soc) => (
                    <a
                      key={soc.title}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 rounded-[24px] px-4 py-1 text-body-s-caps transition-colors"
                      style={{
                        backgroundColor: "var(--token-grey-20)",
                        color: "var(--token-black)",
                      }}
                    >
                      <span className="group-hover:text-[var(--token-orange)] transition-colors">
                        {soc.seq}
                      </span>
                      <span className="group-hover:text-[var(--token-orange)] transition-colors">
                        {soc.title}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.header>
  );
}
