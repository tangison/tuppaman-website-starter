import Link from "next/link";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="surface-paper min-h-[80vh] flex items-center px-6 pt-[140px] pb-[80px]">
      <div className="max-w-[760px] mx-auto text-center">
        <p className="eyebrow">Lost the trail</p>
        <h1
          className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.85] text-ink"
          style={{ fontSize: "clamp(48px,7vw,98px)" }}
        >
          Page not found.
        </h1>
        <p className="mt-6 mb-8 text-muted text-[18px] leading-[1.55] max-w-[520px] mx-auto">
          This route does not exist on the Tuppaman site. Pick a path below, or start an inquiry and we will point you to the right place.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="bronze" wide>
            Back to home
          </ButtonLink>
          <ButtonLink href="/sitemap" variant="ghost">
            View sitemap
          </ButtonLink>
        </div>
        <nav aria-label="Recovery links" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]">
          <Link href="/about" className="hover:text-bronze underline underline-offset-4">About</Link>
          <Link href="/solutions" className="hover:text-bronze underline underline-offset-4">Solutions</Link>
          <Link href="/technology" className="hover:text-bronze underline underline-offset-4">Technology</Link>
          <Link href="/insights" className="hover:text-bronze underline underline-offset-4">Insights</Link>
          <Link href="/contact" className="hover:text-bronze underline underline-offset-4">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
