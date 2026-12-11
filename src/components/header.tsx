import Link from "next/link";
import { Suspense } from "react";
import { SITE_NAME } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthButtons } from "@/components/auth-buttons";
import { MobileNav } from "@/components/mobile-nav";
import { ToolsDropdown } from "@/components/tools-dropdown";
import { GoProTrigger } from "@/components/pro-modal";

export function Header() {
  return (
    <header
      role="banner"
      className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-lg"
    >
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center gap-3 px-4 sm:px-6">
        <Link
          href="/"
          aria-label={`${SITE_NAME} home`}
          className="flex shrink-0 items-center gap-2.5 text-[17px] font-semibold tracking-tight text-[var(--foreground)]"
        >
          <span aria-hidden className="logo-mark">
            <span style={{ background: "#06b6d4" }} />
            <span style={{ background: "#3b82f6" }} />
            <span style={{ background: "#ec4899" }} />
            <span style={{ background: "#eab308" }} />
          </span>
          <span className="logo-text">
            colorpalettes
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1.5">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <ToolsDropdown />
            <GoProTrigger className="go-pro-btn ml-1">
              <svg
                aria-hidden
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="m12 2 2.9 6.26L21.5 9l-4.75 4.4 1.15 6.6L12 16.8 6.1 20l1.15-6.6L2.5 9l6.6-.74L12 2Z" />
              </svg>
              Go Pro
            </GoProTrigger>
          </nav>
          <span aria-hidden className="mx-1 hidden h-4 w-px bg-[var(--border-strong)] lg:block" />
          <ThemeToggle />
          <span aria-hidden className="mx-1 hidden h-4 w-px bg-[var(--border-strong)] sm:block" />
          <div className="hidden sm:block">
            <Suspense
              fallback={
                <div className="flex items-center gap-2">
                  <div className="h-8 w-14 animate-pulse rounded-lg bg-[var(--surface-soft)]" />
                  <div className="h-8 w-16 animate-pulse rounded-lg bg-[var(--surface-soft)]" />
                </div>
              }
            >
              <AuthButtons />
            </Suspense>
          </div>
          <MobileNav
            account={
              <Suspense
                fallback={
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-14 animate-pulse rounded-lg bg-[var(--surface-soft)]" />
                    <div className="h-8 w-16 animate-pulse rounded-lg bg-[var(--surface-soft)]" />
                  </div>
                }
              >
                <AuthButtons />
              </Suspense>
            }
          />
        </div>
      </div>
    </header>
  );
}
