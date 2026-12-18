import { COMPARISON_ROWS } from "@/lib/data";
import { OrangePill, TextReveal } from "@/components/Primitives";
import { PricingCards } from "@/components/PricingCards";
import { ContactSection } from "@/components/ContactSection";

export default function PricingPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Black Pricing Section */}
      <section
        id="pricing"
        className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-black)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <TextReveal
            as="h1"
            mount
            className="text-h1 max-w-[540px]"
            segments={[{ text: "Pricing", color: "var(--token-cream)" }]}
          />

          <p className="text-body-m max-w-[260px]" style={{ color: "var(--token-grey-40)" }}>
            Our flexible plans are crafted to support your growth—whether you&apos;re just
            getting started, scaling fast, or need full-scale creative output at high
            velocity.
          </p>

          <OrangePill textColor="white">3</OrangePill>
        </div>

        <PricingCards />
      </section>

      {/* Cream Plan Comparison Section */}
      <section
        id="comparison"
        className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20"
        style={{ backgroundColor: "var(--token-cream)" }}
      >
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <TextReveal
              as="h1"
              className="text-h1 max-w-[640px]"
              segments={[
                { text: "Side-by-Side", color: "var(--token-black)" },
                { text: "", br: true },
                { text: "Plan Comparison", color: "var(--token-grey-60)" },
              ]}
            />
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              {"//006"}
            </h6>
          </div>

          <h5 className="text-h5 max-w-[200px]" style={{ color: "var(--token-grey-60)" }}>
            Achievement-style metrics for your Studio
          </h5>
        </div>

        {/* Comparison Table */}
        <div className="w-full max-w-[1380px] overflow-x-auto">
          <div className="min-w-[720px] flex flex-col">
            {/* Table Header */}
            <div className="grid grid-cols-4 items-center gap-4 px-4 py-10 border-b border-black/15">
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                Feature
              </h4>
              <h4
                className="text-h4 text-center"
                style={{ color: "var(--token-black)" }}
              >
                Starter
              </h4>
              <h4
                className="text-h4 text-center"
                style={{ color: "var(--token-black)" }}
              >
                Growth
              </h4>
              <h4
                className="text-h4 text-center"
                style={{ color: "var(--token-black)" }}
              >
                Studio
              </h4>
            </div>

            {/* Table Rows */}
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-4 items-center gap-4 px-4 py-10 border-b border-black/10"
              >
                <h5 className="text-h5" style={{ color: "var(--token-black)" }}>
                  {row.feature}
                </h5>
                <h5
                  className="text-h5 text-center"
                  style={{ color: "var(--token-grey-60)" }}
                >
                  {row.starter}
                </h5>
                <h5
                  className="text-h5 text-center"
                  style={{ color: "var(--token-grey-60)" }}
                >
                  {row.growth}
                </h5>
                <h5
                  className="text-h5 text-center"
                  style={{ color: "var(--token-grey-60)" }}
                >
                  {row.studio}
                </h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
