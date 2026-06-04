"use client";

/**
 * Branded global error boundary with retry action.
 */

import { Button } from "@/components/ui/Button";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[App Error]", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-cream px-6 dark:bg-brand-deep-navy">
      <div className="glass-card max-w-md w-full p-8 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/10">
          <AlertTriangle className="h-8 w-8 text-brand-teal" aria-hidden />
        </div>
        <h1 className="section-title mb-3 text-2xl sm:text-3xl">
          Something went wrong
        </h1>
        <p className="section-subtitle mb-8 text-base">
          We hit an unexpected error. Please try again or return to the homepage.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button type="button" onClick={reset} className="inline-flex items-center gap-2">
            <RefreshCw className="h-4 w-4" aria-hidden />
            Try again
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            Go home
          </Button>
        </div>
        {error.digest ? (
          <p className="mt-6 font-mono text-xs text-brand-muted">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>
    </div>
  );
}
