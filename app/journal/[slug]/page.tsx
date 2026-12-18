import { notFound } from "next/navigation";
import { JOURNAL_POSTS } from "@/lib/data";
import { JournalDetailClient } from "@/components/JournalDetailClient";
import { ContactSection } from "@/components/ContactSection";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug).toLowerCase();
  const post = JOURNAL_POSTS.find((p) => p.slug.toLowerCase() === decoded);
  if (!post) notFound();

  const otherPosts = JOURNAL_POSTS.filter((p) => p.id !== post.id);

  return (
    <div className="w-full flex flex-col">
      <JournalDetailClient post={post} otherPosts={otherPosts} />
      <ContactSection />
    </div>
  );
}
