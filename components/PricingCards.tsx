"use client";

import { motion } from "framer-motion";
import { PlusIcon } from "./Primitives";
import { PRICING_PLANS } from "@/lib/data";

export function PricingCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", stiffness: 260, damping: 45 }}
      className="w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-3 gap-11"
    >
      {PRICING_PLANS.map((plan) => (
        <div key={plan.name} className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col items-start gap-2.5">
            <div
              className="inline-flex items-center gap-3 rounded-[8px] border px-6 py-2"
              style={{ borderColor: "var(--token-grey-60)" }}
            >
              <PlusIcon size={14} color="var(--token-grey-40)" />
              <h5 className="text-h5" style={{ color: "var(--token-grey-20)" }}>
                {plan.name}
              </h5>
            </div>

            <div className="flex items-baseline gap-3 pr-6 mt-1">
              <h2 className="text-h2" style={{ color: "var(--token-grey-20)" }}>
                {plan.price}
              </h2>
              <h5 className="text-h5" style={{ color: "var(--token-grey-40)" }}>
                / month
              </h5>
            </div>
          </div>

          {/* 1px White Divider */}
          <div className="w-full h-px bg-white/80" />

          {/* Description */}
          <h6
            className="text-h6 pr-6 min-h-[48px]"
            style={{ color: "var(--token-grey-40)" }}
          >
            {plan.description}
          </h6>

          {/* Features */}
          <div className="flex flex-col gap-3">
            {plan.features.map((feat) => (
              <div key={feat} className="flex items-center gap-2.5">
                <PlusIcon size={14} color="var(--token-grey-40)" />
                <h6 className="text-h6" style={{ color: "var(--token-grey-40)" }}>
                  {feat}
                </h6>
              </div>
            ))}
          </div>

          {/* Book a Call Button */}
          <a
            href="#contact-us"
            className="mt-auto w-full rounded-[27px] px-6 py-4 flex items-center justify-center text-body-s-caps font-medium bg-white text-black hover:bg-[var(--token-orange)] hover:text-white transition-colors duration-300"
          >
            Book a Call
          </a>
        </div>
      ))}
    </motion.div>
  );
}
