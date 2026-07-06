/**
 * Full-viewport loading indicator shown while a lazily-loaded route chunk
 * downloads. Kept intentionally quiet — a thin animated bar rather than a
 * spinner — so it doesn't feel like a jarring interruption.
 */
export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="flex h-screen w-full items-center justify-center bg-background"
    >
      <div className="h-1 w-40 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/3 animate-[loader_1.1s_ease-in-out_infinite] rounded-full bg-primary" />
      </div>
      <style>{`
        @keyframes loader {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}
