import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { AnimatedCounter, TextReveal } from "@/components/Primitives";
import { ContactSection } from "@/components/ContactSection";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

function findProject(rawSlug: string) {
  const decoded = decodeURIComponent(rawSlug).toLowerCase();
  return PROJECTS.find(
    (p) =>
      p.slug.toLowerCase() === decoded ||
      (decoded === "lüma-skin" && p.slug === "luma-skin")
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="w-full flex flex-col" style={{ backgroundColor: "var(--token-cream)" }}>
      {/* Hero */}
      <section className="w-full px-4 pt-36 pb-20 md:px-16 md:pt-[156px] md:pb-[124px] flex flex-col items-center gap-6">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-8">
          <TextReveal
            as="h1"
            mount
            className="text-h1 max-w-[640px]"
            segments={[{ text: project.title, color: "var(--token-black)" }]}
          />
          <h5 className="text-h5 max-w-[392px]" style={{ color: "var(--token-grey-60)" }}>
            {project.overview}
          </h5>
        </div>

        {/* Metadata Row */}
        <div className="w-full max-w-[1380px] flex flex-col lg:flex-row items-start justify-between">
          <div className="hidden lg:block w-[416px] shrink-0" />
          <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-4 gap-6 py-10 px-4">
            <div className="flex flex-col gap-2.5">
              <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
                Client
              </h6>
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                {project.client}
              </h4>
            </div>
            <div className="flex flex-col gap-2.5">
              <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
                Industry
              </h6>
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                {project.industry}
              </h4>
            </div>
            <div className="flex flex-col gap-2.5">
              <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
                Year
              </h6>
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                {project.year}
              </h4>
            </div>
            <div className="flex flex-col gap-2.5">
              <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
                Services Provided
              </h6>
              <h4 className="text-h4" style={{ color: "var(--token-black)" }}>
                {project.servicesProvided}
              </h4>
            </div>
          </div>
        </div>

        {/* Banners */}
        <div className="w-full max-w-[1380px] flex flex-col gap-2.5">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-[360px] md:h-[640px] object-cover rounded-[4px]"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <img
              src={project.cover}
              alt={`${project.title} detail 1`}
              className="w-full h-[340px] md:h-[640px] object-cover rounded-[4px]"
            />
            <img
              src={project.hover}
              alt={`${project.title} detail 2`}
              className="w-full h-[340px] md:h-[640px] object-cover rounded-[4px]"
            />
          </div>
        </div>
      </section>

      {/* Key Challenges */}
      <section className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <TextReveal
              as="h1"
              className="text-h1"
              segments={[{ text: "Key Challenges®", color: "var(--token-grey-60)" }]}
            />
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              {project.challengesTotal}
            </h6>
          </div>
          <h5 className="text-h5 max-w-[392px]" style={{ color: "var(--token-grey-60)" }}>
            {project.challengesDescription}
          </h5>
        </div>

        <div className="w-full max-w-[1380px] flex flex-col lg:flex-row gap-10">
          <div className="hidden lg:block w-[36%] shrink-0" />
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.challenges.map((ch) => (
              <div
                key={ch.num}
                className="rounded-[4px] bg-white p-6 min-h-[320px] lg:h-[420px] flex flex-col justify-between"
              >
                <div className="flex flex-col gap-4">
                  <h3 className="text-h3" style={{ color: "var(--token-black)" }}>
                    {ch.title}
                  </h3>
                  <h6 className="text-h6" style={{ color: "var(--token-grey-60)" }}>
                    {ch.details}
                  </h6>
                </div>
                <div className="flex flex-col gap-2.5">
                  <div
                    className="w-full h-px"
                    style={{ backgroundColor: "var(--token-cream)" }}
                  />
                  <h6
                    className="text-h6 text-right"
                    style={{ color: "var(--token-grey-60)" }}
                  >
                    {ch.num}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-[1380px]">
          <img
            src={project.image2}
            alt={`${project.title} showcase`}
            className="w-full h-[360px] md:h-[640px] object-cover rounded-[4px]"
          />
        </div>
      </section>

      {/* Design Approach */}
      <section className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <TextReveal
              as="h1"
              className="text-h1"
              segments={[{ text: "Design Approach®", color: "var(--token-grey-60)" }]}
            />
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              {project.approachTotal}
            </h6>
          </div>
          <h5 className="text-h5 max-w-[392px]" style={{ color: "var(--token-grey-60)" }}>
            {project.approachDescription}
          </h5>
        </div>

        <div className="w-full max-w-[1380px] grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {project.approaches.map((ap) => (
            <div
              key={ap.num}
              className="rounded-[4px] bg-white p-6 min-h-[320px] lg:h-[420px] flex flex-col justify-between"
            >
              <div className="flex flex-col gap-4">
                <h3 className="text-h3" style={{ color: "var(--token-black)" }}>
                  {ap.title}
                </h3>
                <h6 className="text-h6" style={{ color: "var(--token-grey-60)" }}>
                  {ap.details}
                </h6>
              </div>
              <div className="flex flex-col gap-2.5">
                <div
                  className="w-full h-px"
                  style={{ backgroundColor: "var(--token-cream)" }}
                />
                <h6 className="text-h6 text-right" style={{ color: "var(--token-grey-60)" }}>
                  {ap.num}
                </h6>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full max-w-[1380px]">
          <img
            src={project.image3}
            alt={`${project.title} architecture`}
            className="w-full h-[360px] md:h-[640px] object-cover rounded-[4px]"
          />
        </div>
      </section>

      {/* Final Outcome & Testimonial */}
      <section className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-20">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <TextReveal
              as="h1"
              className="text-h1"
              segments={[{ text: "Final Outcome", color: "var(--token-grey-60)" }]}
            />
            <h6 className="text-h6" style={{ color: "var(--token-grey-80)" }}>
              {project.outcomeTotal}
            </h6>
          </div>
          <h5 className="text-h5 max-w-[392px]" style={{ color: "var(--token-grey-60)" }}>
            {project.outcomeDescription}
          </h5>
        </div>

        <div className="w-full max-w-[1380px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {project.outcomes.map((out, idx) => {
            const numVal = parseFloat(out.number);
            const decimals = out.number.includes(".") ? 1 : 0;
            return (
              <div
                key={idx}
                className="rounded-[4px] bg-white p-6 min-h-[300px] lg:h-[420px] flex flex-col justify-between"
              >
                <div className="flex items-baseline gap-1">
                  <AnimatedCounter
                    end={numVal}
                    decimals={decimals}
                    className="font-light tracking-[-0.04em] leading-none"
                    style={{ fontSize: 84, color: "var(--token-black)" }}
                  />
                  <span
                    className="font-light tracking-[-0.04em] leading-none"
                    style={{ fontSize: 64, color: "var(--token-black)" }}
                  >
                    {out.suffix}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <div
                    className="w-full h-px"
                    style={{ backgroundColor: "var(--token-cream)" }}
                  />
                  <h5 className="text-h5" style={{ color: "var(--token-grey-60)" }}>
                    {out.title}
                  </h5>
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Testimonial */}
        <div className="w-full max-w-[1380px] flex flex-col gap-2.5">
          <h4 className="text-h4 max-w-[540px]" style={{ color: "var(--token-black)" }}>
            {project.testimonial}
          </h4>
          <p className="text-body" style={{ color: "var(--token-grey-60)" }}>
            {project.clientDetail}
          </p>
        </div>
      </section>

      {/* Explore Projects Navigation */}
      <section className="w-full px-4 py-20 md:px-16 md:py-[124px] flex flex-col items-center gap-16">
        <div className="w-full max-w-[1380px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <TextReveal
            as="h1"
            className="text-h1"
            segments={[{ text: "Explore Projects", color: "var(--token-grey-60)" }]}
          />
          <h5 className="text-h5 max-w-[392px]" style={{ color: "var(--token-grey-60)" }}>
            A glimpse into what’s next — bold ideas, refined execution, and
            forward-thinking design.
          </h5>
        </div>

        <div className="w-full max-w-[1380px] grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href={`/project/${prevProject.slug}`}
            className="group flex flex-col gap-6 cursor-pointer"
          >
            <h3
              className="text-h3 group-hover:text-[var(--token-orange)] transition-colors"
              style={{ color: "var(--token-black)" }}
            >
              ‹ {prevProject.title}
            </h3>
            <div className="w-full h-[360px] md:h-[640px] rounded-[24px] overflow-hidden">
              <img
                src={prevProject.cover}
                alt={prevProject.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>

          <Link
            href={`/project/${nextProject.slug}`}
            className="group flex flex-col gap-6 cursor-pointer"
          >
            <h3
              className="text-h3 text-right group-hover:text-[var(--token-orange)] transition-colors"
              style={{ color: "var(--token-black)" }}
            >
              {nextProject.title} ›
            </h3>
            <div className="w-full h-[360px] md:h-[640px] rounded-[24px] overflow-hidden">
              <img
                src={nextProject.cover}
                alt={nextProject.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
