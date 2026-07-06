import { Link } from "react-router-dom";

/**
 * Catch-all route for unmatched paths. Written in the interface's voice:
 * states what happened and offers the one clear next step.
 */
export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <p className="font-heading text-sm font-semibold uppercase tracking-wider text-secondary">
        404
      </p>
      <h1 className="font-heading text-3xl font-bold text-text sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="max-w-md text-muted">
        The link you followed may be broken, or the page may have moved.
        Let&apos;s get you back on track.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
      >
        Back to home
      </Link>
    </main>
  );
}
