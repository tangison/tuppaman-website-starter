import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";
import { CTABanner } from "@/components/CTABanner";

type Params = { slug: string };

const exampleSlug = "example-systems";

const exampleArticle = {
  slug: exampleSlug,
  category: "Systems",
  title: "From sensing hardware to operational decisions",
  intro:
    "This is a structural preview of the article template. It exists to demonstrate layout, reading width and supporting element placement. It is not a published article.",
  body: [
    {
      heading: "The gap between the probe and the decision",
      paragraphs: [
        "A soil moisture probe produces a number. A farm decision requires a question, a context, a tolerance for risk and a memory of what happened last time. Most of the work in agricultural technology lives in the gap between those two things, and most of the failures in agricultural technology happen because that gap is treated as someone else's problem.",
        "The article template is built to make that gap visible. A reading-width column, clear headings, room for diagrams and a place for reviewed supporting imagery are the structural elements that turn a measurement into a story an operator can act on.",
      ],
    },
    {
      heading: "What this template demonstrates",
      paragraphs: [
        "This template demonstrates the article layout, the reading width, the heading hierarchy, the supporting element placement and the related-articles area. It does not demonstrate published content.",
        "When a real article is approved, it will replace this preview. The slug will change, the author and date will be real, the diagrams will be reviewed, and the related articles will point to other approved work.",
      ],
    },
    {
      heading: "Why nothing is fabricated",
      paragraphs: [
        "Tuppaman does not publish fabricated dates, authors, studies or results. The Insights index shows an empty state until real content exists, and this template carries a clear notice that it is a structural preview, not published work.",
        "This is a deliberate choice. Trust in agricultural technology is built on evidence, and evidence cannot be approximated for marketing convenience.",
      ],
    },
  ],
};

export function generateStaticParams(): Params[] {
  return [{ slug: exampleSlug }];
}

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then((resolved) => {
    if (resolved.slug !== exampleSlug) {
      return {
        title: "Article not found",
        robots: { index: false, follow: false },
      };
    }
    return {
      title: `${exampleArticle.title} | Insights | Tuppaman`,
      description: exampleArticle.intro,
      alternates: { canonical: `/insights/${exampleArticle.slug}` },
      robots: { index: false, follow: false },
    };
  });
}

export default async function InsightArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (slug !== exampleSlug) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Structural preview"
        title={exampleArticle.title}
        intro={exampleArticle.intro}
      />

      <section className="surface-bone py-[60px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal
            className="surface-paper border-l-2 border-bronze p-6 md:p-8"
            role="note"
            aria-label="Structural preview notice"
          >
            <p className="eyebrow">Notice</p>
            <p className="text-muted text-[15px] leading-[1.65]">
              This page is a structural preview of the article template, not a published article. No author, publication date, study or result is implied. Verified articles will replace this preview once approved.
            </p>
          </Reveal>
        </div>
      </section>

      <article className="surface-paper py-[80px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[720px] mx-auto">
          <Reveal className="mb-12">
            <p className="text-bronze-deep text-[12px] font-bold tracking-[0.2em] uppercase">{exampleArticle.category}</p>
            <p className="mt-2 text-muted text-[13px]">Author and publication date pending verification</p>
          </Reveal>

          {exampleArticle.body.map((section, index) => (
            <Reveal
              key={section.heading}
              className={`${index > 0 ? "mt-12" : ""}`}
            >
              <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[clamp(22px,2.2vw,30px)]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className="mt-5 text-muted text-[17px] leading-[1.75]">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          ))}

          <Reveal className="mt-16 pt-8 border-t border-line-light">
            <p className="eyebrow">Related</p>
            <p className="text-muted text-[15px] leading-[1.65]">
              No related approved articles yet. Return to the{" "}
              <Link href="/insights" className="underline underline-offset-4 hover:text-bronze">
                Insights index
              </Link>{" "}
              to see the editorial topics under consideration.
            </p>
          </Reveal>
        </div>
      </article>

      <CTABanner
        eyebrow="Tender & partnership inquiries"
        title={
          <>
            Build the next
            <br />
            operating system.
          </>
        }
        body="Tell us what needs to work. We will bring the structure, tools and precision."
        background="/assets/webp/images/contact-operations-yard.webp"
        backgroundAlt="Conceptual agricultural operations yard before dawn"
        ctaLabel="Start an inquiry"
        ctaHref="/contact"
      />
    </>
  );
}
