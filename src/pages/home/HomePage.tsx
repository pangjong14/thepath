import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/**
 * Temporary Module 1 placeholder. Confirms the design tokens, fonts, and
 * base Button primitive render correctly end-to-end. Replaced with the full
 * landing page (hero, search, featured institutes, etc.) in the Home Page
 * module.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <span className="rounded-full bg-surface px-4 py-1 text-xs font-semibold uppercase tracking-wider text-secondary shadow-[var(--shadow-card)]">
        Module 1 · Foundation &amp; Design System
      </span>
      <h1 className="font-heading text-4xl font-bold text-text sm:text-5xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-lg text-lg text-muted">{siteConfig.tagline}</p>
      <div className="flex gap-3">
        <Button variant="primary" size="lg">
          Explore Institutes
        </Button>
        <Button variant="outline" size="lg">
          Learn More
        </Button>
      </div>
    </main>
  );
}
