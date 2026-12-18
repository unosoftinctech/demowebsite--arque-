import { JOURNAL_POSTS } from "@/lib/data";
import { OrangePill, TextReveal } from "@/components/Primitives";
import { JournalCard } from "@/components/JournalCard";
import { ContactSection } from "@/components/ContactSection";

export default function JournalPage() {
  return (
    <div className="w-full flex flex-col" style={{ backgroundColor: "var(--token-cream)" }}>
      <section className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-[124px] flex flex-col items-center gap-20">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <TextReveal
            as="h1"
            mount
            className="text-h1 max-w-[640px]"
            segments={[{ text: "Journal", color: "var(--token-black)" }]}
          />

          <h5 className="text-h5 max-w-[292px]" style={{ color: "var(--token-grey-60)" }}>
            We craft future-ready digital experiences with high precision, radical
            speed, and soul.
          </h5>

          <OrangePill textColor="white">{JOURNAL_POSTS.length}</OrangePill>
        </div>

        <div className="w-full max-w-[1380px] flex flex-col gap-6">
          {JOURNAL_POSTS.map((post) => (
            <JournalCard key={post.id} post={post} theme="light" />
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
