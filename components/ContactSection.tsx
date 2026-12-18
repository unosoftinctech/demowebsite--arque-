"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PlusIcon } from "./Primitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [callHovered, setCallHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setStatus("idle"), 4000);
    }, 800);
  };

  return (
    <section
      id="contact-us"
      className="w-full px-4 py-20 md:px-16 md:py-[124px] flex justify-center"
      style={{ backgroundColor: "var(--token-black)" }}
    >
      <div className="w-full max-w-[1380px] flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-16">
        {/* Left Header & Badge */}
        <div className="flex-1 flex flex-col justify-between gap-10">
          <div className="flex flex-col items-start gap-8">
            <h1 className="text-h1 max-w-[540px]">
              <span style={{ color: "var(--token-white)" }}>Let&apos;s Talk.</span>
              <br />
              <span style={{ color: "var(--token-grey-40)" }}>
                we’re here to design, build &amp; scale with you.
              </span>
            </h1>

            <motion.a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCallHovered(true)}
              onMouseLeave={() => setCallHovered(false)}
              animate={{
                backgroundColor: callHovered
                  ? "var(--token-orange)"
                  : "rgba(0,0,0,0)",
                borderColor: callHovered
                  ? "var(--token-orange)"
                  : "var(--token-grey-60)",
              }}
              transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
              className="inline-flex items-center gap-2 rounded-[30px] border px-6 py-3 text-h5 cursor-pointer"
              style={{ color: "var(--token-white)" }}
            >
              <PlusIcon size={16} color="var(--token-white)" rotate={callHovered ? 90 : 0} />
              <span>Book a Discovery Call</span>
            </motion.a>
          </div>

          <div className="flex items-center gap-4">
            <span
              className="inline-flex items-center justify-center rounded-[24px] px-2 py-3 text-h6 leading-none text-white shrink-0"
              style={{ backgroundColor: "var(--token-orange)" }}
            >
              24
            </span>
            <h5 className="text-h5" style={{ color: "var(--token-grey-20)" }}>
              We respond within 24 hours — usually faster.
            </h5>
          </div>
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 flex flex-col gap-5 p-0 md:p-5"
        >
          <label className="flex flex-col gap-2.5 w-full">
            <span className="text-body-m-caps" style={{ color: "var(--token-white)" }}>
              Enter Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
              className="w-full h-10 bg-transparent border-b border-[var(--token-grey-60)] px-3 py-3 text-[16px] text-white placeholder:text-[var(--token-grey-40)] focus:outline-none focus:border-[var(--token-cream)] transition-colors duration-300"
            />
          </label>

          <label className="flex flex-col gap-2.5 w-full">
            <span className="text-body-m-caps" style={{ color: "var(--token-white)" }}>
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@kovra.studio"
              className="w-full h-10 bg-transparent border-b border-[var(--token-grey-60)] px-3 py-3 text-[16px] text-white placeholder:text-[var(--token-grey-40)] focus:outline-none focus:border-[var(--token-cream)] transition-colors duration-300"
            />
          </label>

          <label className="flex flex-col gap-2.5 w-full">
            <span className="text-body-m-caps" style={{ color: "var(--token-white)" }}>
              Message
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              className="w-full min-h-[100px] bg-transparent border-b border-[var(--token-grey-60)] px-3 py-3 text-[16px] text-white placeholder:text-[var(--token-grey-40)] focus:outline-none focus:border-[var(--token-cream)] transition-colors duration-300 resize-y"
            />
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-[27px] px-6 py-4 text-h6 cursor-pointer transition-colors duration-200 flex items-center justify-center gap-2 bg-white text-black hover:bg-[var(--token-orange)] hover:text-white disabled:opacity-50"
          >
            {status === "loading" ? (
              <>
                <span
                  className="h-5 w-5 rounded-full animate-spin"
                  style={{
                    background:
                      "conic-gradient(from 0deg at 50% 50%, rgb(0, 0, 0) 7deg, rgb(255, 255, 255) 342deg)",
                  }}
                />
                <span>Sending...</span>
              </>
            ) : status === "success" ? (
              <span>Thank you</span>
            ) : (
              <span>Submit</span>
            )}
          </button>

          <p
            className="text-body-m text-center max-w-[540px] mx-auto"
            style={{ color: "var(--token-grey-40)" }}
          >
            By submitting, you agree to our{" "}
            <Link
              href="/term-of-service"
              className="text-white underline-offset-4 hover:underline"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="text-white underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  );
}
