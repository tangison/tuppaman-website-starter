import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = {
  title: "Insights | Tuppaman",
  description: "Editorial index for research, field notes and technical thinking from Tuppaman.",
  alternates: { canonical: "/insights" },
};

const categories = ["Agriculture", "Technology", "Manufacturing", "Research"] as const;

const editorialTopics = [
  {
    category: "Systems",
    title: "From sensing hardware to operational decisions",
    body: "How the layer between a soil probe and a farm decision actually gets built, and why most of the work is in that gap.",
  },
  {
    category: "Manufacturing",
    title: "Designing production systems around real constraints",
    body: "Why an auger, a die and a packaging table are not a feed plant until they hold a tolerance together.",
  },
  {
    category: "Resource use",
    title: "Better visibility across water and energy systems",
    body: "What changes when water and energy stop being monthly bills and start being live signals on the operation.",
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & insight"
        title={
          <>
            Field thinking,
            <br />
            made useful.
          </>
        }
        intro="Insights is where verified research, field notes and useful technical thinking will live. No fabricated publication dates, authors, studies or results."
      />

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Filter</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Categories
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.65] max-w-[520px]">
              Approved articles will be filtered by these categories. Filters are visible now so the structure is clear. They activate once the first article is published.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Insight categories">
              {categories.map((category) => (
                <li key={category}>
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center px-4 py-2 border border-line-light rounded-full text-[12px] font-bold tracking-[0.04em] uppercase text-muted cursor-not-allowed"
                  >
                    {category}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            className="surface-paper border border-line-light p-8 md:p-12 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="eyebrow text-center">Empty state</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              No articles published yet.
            </h2>
            <p className="mt-6 max-w-[560px] mx-auto text-muted text-[16px] leading-[1.65]">
              Tuppaman will publish research, field notes and technical thinking here once the content has been reviewed and approved. No fabricated publication dates, authors, studies or results will appear on this page.
            </p>
            <p className="mt-6 text-muted text-[14px]">
              The article template is ready at{" "}
              <Link href="/insights/example-systems" className="underline underline-offset-4 hover:text-bronze">
                /insights/example-systems
              </Link>{" "}
              as a structural preview only, not as published content.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <TextLink href="/contact">Start a research conversation</TextLink>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal className="mb-8">
              <p className="eyebrow">Editorial topics</p>
              <h2
                className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
                style={{ fontSize: "clamp(24px,2.6vw,36px)" }}
              >
                Topics under consideration
              </h2>
              <p className="mt-4 text-muted text-[14px] leading-[1.65] max-w-[620px]">
                These are editorial topics, not published articles. They signal the kind of thinking Insights will host. Each one becomes a real article only after research, review and approval.
              </p>
            </Reveal>
            <ul className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-line-light">
              {editorialTopics.map((topic) => (
                <Reveal
                  key={topic.title}
                  as="li"
                  className="surface-bone p-6 min-h-[260px] border-r border-b border-line-light flex flex-col"
                >
                  <span className="text-bronze-deep text-[11px] font-bold tracking-[0.15em] uppercase">{topic.category}</span>
                  <h3 className="mt-3 font-display font-bold uppercase text-[20px] leading-[1] tracking-[-0.04em] text-ink">
                    {topic.title}
                  </h3>
                  <p className="mt-4 text-muted text-[14px] leading-[1.6]">{topic.body}</p>
                  <p className="mt-auto pt-6 text-[11px] uppercase tracking-[0.18em] text-muted/70">Pending</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
