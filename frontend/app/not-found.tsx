/**
 * Branded 404 page with navigation back to homepage.
 */

import Link from "next/link";
import { cn } from "@/lib/utils";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-cream px-6 dark:bg-brand-deep-navy">
      <div className="glass-card max-w-md w-full p-8 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/10">
          <FileQuestion className="h-8 w-8 text-brand-teal" aria-hidden />
        </div>
        <p className="section-badge mb-4">404</p>
        <h1 className="section-title mb-3 text-2xl sm:text-3xl">Page not found</h1>
        <p className="section-subtitle mb-8 text-base">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className={cn(
            "inline-flex items-center justify-center rounded-xl px-6 py-2.5 text-base font-semibold",
            "bg-brand-teal text-brand-white shadow-md shadow-brand-teal/25 transition-all",
            "hover:bg-brand-teal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
          )}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
