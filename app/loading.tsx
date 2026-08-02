export default function Loading() {
  return (
    <div
      className="surface-paper min-h-[60vh] flex items-center justify-center px-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <span
          className="block w-8 h-8 border-2 border-bronze border-t-transparent rounded-full animate-spin"
          aria-hidden="true"
        />
        <span className="text-muted text-[13px] uppercase tracking-[0.2em]">Loading</span>
      </div>
    </div>
  );
}
