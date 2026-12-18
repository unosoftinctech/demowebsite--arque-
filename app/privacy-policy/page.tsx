import { TextReveal } from "@/components/Primitives";
import { ContactSection } from "@/components/ContactSection";

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full flex flex-col" style={{ backgroundColor: "var(--token-cream)" }}>
      <section
        id="privacy-policy"
        className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-24 flex flex-col items-center gap-11"
      >
        <div className="w-full max-w-[1024px] flex flex-col gap-10">
          <TextReveal
            as="h1"
            mount
            className="text-h1 text-center"
            segments={[{ text: "Privacy Policy", color: "var(--token-black)" }]}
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
              Kovra Studio® (“we,” “our,” or “us”) values your privacy and is committed to
              protecting your personal information. This Privacy Policy explains how we
              collect, use, and safeguard your information when you visit our website and
              use our services.
            </p>

            <h4 className="text-h4 text-black pt-2">1. Information We Collect</h4>
            <p>We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Personal Information: Name, email address, phone number, billing details,
                etc., provided by you when you sign up, purchase, or contact us.
              </li>
              <li>
                Non-Personal Information: Browser type, device information, IP address, and
                site usage data collected automatically.
              </li>
            </ul>

            <h4 className="text-h4 text-black pt-2">2. How We Use Your Information</h4>
            <p>We may use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Provide and improve our services.</li>
              <li>Process transactions and send confirmations.</li>
              <li>Communicate with you regarding updates, offers, and support.</li>
              <li>Ensure the security of our website and prevent fraud.</li>
            </ul>

            <h4 className="text-h4 text-black pt-2">3. How We Share Your Information</h4>
            <p>We do not sell your personal information. We may share your data with:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Service Providers: Third parties who help us operate our business.</li>
              <li>Legal Requirements: Authorities if required by law.</li>
            </ul>

            <h4 className="text-h4 text-black pt-2">4. Cookies &amp; Tracking Technologies</h4>
            <p>
              We use cookies and similar technologies to improve user experience, analyze
              site traffic, and personalize content. You can manage cookies through your
              browser settings.
            </p>

            <h4 className="text-h4 text-black pt-2">5. Data Security</h4>
            <p>
              We implement reasonable security measures to protect your personal
              information. However, no method of transmission or storage is 100% secure, and
              we cannot guarantee absolute security.
            </p>

            <h4 className="text-h4 text-black pt-2">6. Your Rights</h4>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Access, correct, or delete your personal information.</li>
              <li>Opt out of marketing communications.</li>
              <li>Request data portability.</li>
            </ul>

            <h4 className="text-h4 text-black pt-2">7. Third-Party Links</h4>
            <p>
              Our website may contain links to third-party sites. We are not responsible for
              their privacy practices.
            </p>

            <h4 className="text-h4 text-black pt-2">8. Children’s Privacy</h4>
            <p>
              Our services are not intended for individuals under the age of 13 (or the
              relevant age in your jurisdiction).
            </p>

            <h4 className="text-h4 text-black pt-2">9. Changes to This Privacy Policy</h4>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on
              this page with an updated “Last Updated” date.
            </p>

            <h4 className="text-h4 text-black pt-2">10. Contact Us</h4>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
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
