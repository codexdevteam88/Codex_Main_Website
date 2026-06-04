/**
 * Global loading UI shown while the home page server component fetches API data.
 */

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-cream dark:bg-brand-deep-navy">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-teal border-t-transparent" />
      <p className="mt-4 text-sm font-medium text-brand-muted dark:text-brand-white/60">
        Loading...
      </p>
    </div>
  );
}
