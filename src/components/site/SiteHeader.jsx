import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import BrandMark from "@/components/site/BrandMark";
import ThemeToggle from "@/components/site/ThemeToggle";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Qualifications", to: "/qualifications" },
  { label: "How it works", to: "/how-it-works" },
  { label: "For schools and colleges", to: "/for-schools" },
];

export function Wordmark({ tone = "dark" }) {
  return <BrandMark tone={tone} />;
}

/** The beta message. Rendered in the sticky header on desktop and above it on mobile. */
function BetaBanner() {
  return (
    <p className="stage py-1.5 text-center text-[11px] font-medium leading-snug text-slate-600">
      <span className="mr-2 inline-block h-1.5 w-1.5 bg-primary align-middle" aria-hidden="true" />
      <span className="font-semibold text-ink">Controlled beta</span> · T Level Management and Administration is open now —
      T Level Accounting is recorded but not open for new enrolment, as are the other T Levels, A Levels and V Levels.
    </p>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isLoadingAuth } = useAuth();

  return (
    <>
      {/*
       * Below lg the beta banner scrolls away with the page rather than sitting
       * inside the sticky header, where four lines of small text held a quarter
       * of a phone screen permanently. The message stays at the top of the page,
       * and the hero repeats it in full.
       */}
      <div className="border-b border-border bg-surface lg:hidden">
        <BetaBanner />
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="hidden border-b border-border bg-surface lg:block">
          <BetaBanner />
        </div>
        <div className="stage flex h-16 items-center justify-between gap-4">
          <Wordmark />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                activeProps={{ className: "text-slate-900 bg-slate-100" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle className="mr-1" />
            {isLoadingAuth ? (
              <div className="h-9 w-40 animate-pulse rounded-lg bg-slate-100" />
            ) : isAuthenticated ? (
              <Button asChild size="sm" className="rounded-full px-5">
                <Link to="/dashboard">Go to dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild size="sm" className="rounded-md px-5 font-semibold">
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild variant="outline" size="sm" className="rounded-md border-border px-5 font-semibold">
                  <Link to="/register">Sign up</Link>
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-white lg:hidden">
            <div className="stage flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[12px] font-medium text-slate-600">Appearance</span>
                <ThemeToggle />
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {isAuthenticated ? (
                  <Button asChild className="rounded-md">
                    <Link to="/dashboard" onClick={() => setOpen(false)}>
                      Go to dashboard
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild className="rounded-md">
                      <Link to="/login" onClick={() => setOpen(false)}>
                        Log in
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-md">
                      <Link to="/register" onClick={() => setOpen(false)}>
                        Sign up
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}