import { Plus } from "lucide-react";
import { TUPPAMAN_FAQS } from "@/lib/machineReadable";

export function AnswerFirstFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-ui-sm font-semibold text-[var(--accent)]">
            Direct answers
          </p>
          <h2
            id="faq-heading"
            className="text-heading font-semibold text-[var(--ink)] max-w-[18ch]"
          >
            Scope, governance, and starting fees explained.
          </h2>
          <p className="text-body text-[var(--ink-muted)] max-w-[40ch]">
            Concise facts on independent client representation, package benchmarks, and how Tuppaman works alongside regulated specialists.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {TUPPAMAN_FAQS.map((item, idx) => (
            <details key={item.question} className="group py-5" open={idx === 0}>
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none font-display text-body font-semibold text-[var(--ink)]">
                <span>{item.question}</span>
                <Plus
                  className="w-4 h-4 mt-1 shrink-0 text-[var(--accent)] transition-[transform] duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-3 text-body text-[var(--ink-muted)] max-w-[62ch]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
