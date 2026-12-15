import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";

export default function NotFound() {
  return (
    <SubpageHero
      title="Page not found."
      description="The page you tried to open is not part of this site. Use the navigation above or return to the home page to start again."
      maxTitleWidthClass="max-w-[14ch]"
      action={
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color] duration-200 hover:bg-[var(--accent)] whitespace-nowrap shrink-0"
        >
          <span>Back to home</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      }
    />
  );
}
