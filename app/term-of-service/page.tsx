import { TextReveal } from "@/components/Primitives";
import { ContactSection } from "@/components/ContactSection";

export default function TermsOfServicePage() {
  return (
    <div className="w-full flex flex-col" style={{ backgroundColor: "var(--token-cream)" }}>
      <section
        id="term-of-service"
        className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-24 flex flex-col items-center gap-11"
      >
        <div className="w-full max-w-[1024px] flex flex-col gap-10">
          <TextReveal
            as="h1"
            mount
            className="text-h1 text-center"
            segments={[{ text: "Term of Service", color: "var(--token-black)" }]}
          />

          <div className="flex items-center gap-4 p-4 border-y border-black/10">
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              Last updated
            </h6>
            <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
              24/06/2025
            </h4>
          </div>

          <div
            className="flex flex-col gap-6 text-body leading-relaxed"
            style={{ color: "var(--token-grey-60)" }}
          >
            <p>
              Welcome to Kovra Studio®. By accessing or using our website and services
              (collectively, “Services”), you agree to comply with and be bound by these
              Terms of Service (“Terms”). If you do not agree, please do not use our
              Services.
            </p>

            <h4 className="text-h4 text-black pt-2">1. Use of Services</h4>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                You must be at least 18 years old (or the legal age in your jurisdiction) to
                use our Services.
              </li>
              <li>
                You agree to use our Services only for lawful purposes and in compliance with
                all applicable laws.
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your account
                information.
              </li>
            </ul>

            <h4 className="text-h4 text-black pt-2">2. Intellectual Property</h4>
            <p>
              All content, trademarks, logos, and other materials provided through our
              Services are owned by Kovra Studio® or our licensors. You may not copy,
              modify, distribute, or create derivative works without our prior written
              permission.
            </p>

            <h4 className="text-h4 text-black pt-2">3. Prohibited Activities</h4>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Use the Services for any illegal or fraudulent purpose.</li>
              <li>Attempt to gain unauthorized access to our systems or networks.</li>
              <li>Disrupt or interfere with the operation of the Services.</li>
            </ul>

            <h4 className="text-h4 text-black pt-2">4. Payments &amp; Subscriptions</h4>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>All fees are payable as specified at checkout.</li>
              <li>
                Subscription fees are billed on a recurring basis unless canceled in
                accordance with our cancellation policy.
              </li>
              <li>We reserve the right to change pricing with prior notice.</li>
            </ul>

            <h4 className="text-h4 text-black pt-2">5. Disclaimers</h4>
            <p>
              Our Services are provided “as is” without warranties of any kind, whether
              express or implied. We do not guarantee that the Services will be
              uninterrupted, error-free, or secure.
            </p>

            <h4 className="text-h4 text-black pt-2">6. Limitation of Liability</h4>
            <p>
              To the maximum extent permitted by law, Kovra Studio® shall not be liable for
              any indirect, incidental, or consequential damages resulting from your use of
              our Services.
            </p>

            <h4 className="text-h4 text-black pt-2">7. Termination</h4>
            <p>
              We reserve the right to suspend or terminate your access to the Services at
              any time, with or without cause or notice.
            </p>

            <h4 className="text-h4 text-black pt-2">8. Changes to Terms</h4>
            <p>
              We may update these Terms from time to time. Changes will be posted on this
              page with an updated “Last Updated” date. Continued use of our Services after
              changes means you accept the updated Terms.
            </p>

            <h4 className="text-h4 text-black pt-2">9. Contact Us</h4>
            <p>
              If you have any questions about these Terms, contact us at:
              <br />
              Kovra Studio®
              <br />
              hello@kovra.studio
              <br />
              (333)34554355
              <br />
              123 Madison Avenue, Suite 500, New York, NY 10016, USA
            </p>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
