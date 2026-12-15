import { TuppamanLogo } from "@/components/TuppamanLogo";

interface PageLoaderProps {
  label?: string;
}

export function PageLoader({ label = "Loading" }: PageLoaderProps) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className="min-h-[75dvh] pt-36 sm:pt-44 pb-24 bg-[var(--bg)]"
    >
      <div className="wrap space-y-6">
        <div className="flex items-center gap-3">
          <TuppamanLogo variant="icon" tone="light" size="sm" />
          <p className="text-ui-sm font-medium text-[var(--ink-muted)]">{label}</p>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] w-full max-w-xs bg-[var(--ink)]/10 overflow-hidden"
        >
          <div className="h-full w-1/2 bg-[var(--accent)] animate-loader-sweep" />
        </div>
      </div>
    </section>
  );
}
