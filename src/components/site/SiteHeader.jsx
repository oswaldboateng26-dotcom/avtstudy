import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import BrandMark from "@/components/site/BrandMark";

const NAV = [
  { label: "Qualifications", to: "/qualifications" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Features", to: "/features" },
  { label: "For schools", to: "/for-schools" },
];

export function Wordmark({ tone = "dark" }) {
  return <BrandMark tone={tone} />;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isLoadingAuth } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="bg-primary">
        <p className="stage py-1.5 text-[11px] font-medium leading-snug text-ink">
          <span className="font-semibold uppercase tracking-[0.14em]">Controlled beta</span>
          <span className="mx-2 opacity-40" aria-hidden="true">/</span>
          T Level Management and Administration is open. Everything else is coming soon.
        </p>
      </div>

      <div className="stage flex h-16 items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="border-b-2 border-transparent py-1 text-[0.8125rem] font-medium text-slate-600 transition-colors hover:text-ink"
              activeProps={{ className: "border-primary text-ink" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isLoadingAuth ? (
            <div className="h-9 w-36 animate-pulse rounded-md bg-secondary" />
          ) : isAuthenticated ? (
            <Link
              to="/dashboard"
              className="inline-flex h-9 items-center rounded-md bg-ink px-4 text-[0.8125rem] font-semibold text-white transition-opacity hover:opacity-90"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                search={{ returnTo: "/dashboard" }}
                className="text-[0.8125rem] font-medium text-slate-600 transition-colors hover:text-ink"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-[0.8125rem] font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Main" className="stage flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 text-[0.9375rem] font-medium text-ink last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 py-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-md bg-ink text-[0.875rem] font-semibold text-white"
                >
                  Go to dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-11 items-center justify-center rounded-md bg-primary text-[0.875rem] font-semibold text-ink"
                  >
                    Create account
                  </Link>
                  <Link
                    to="/login"
                    search={{ returnTo: "/dashboard" }}
                    onClick={() => setOpen(false)}
                    className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-card text-[0.875rem] font-semibold text-ink"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}