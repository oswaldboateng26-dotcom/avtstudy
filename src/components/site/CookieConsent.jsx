import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANALYTICS_CHOICE_KEY } from "@/lib/trackEvent";

/**
 * Analytics consent. The choice is stored in localStorage and reported through
 * Google Consent Mode v2, so any script that waits for consent sees the answer.
 * Nothing optional runs before an explicit "accept".
 */
const STORAGE_KEY = ANALYTICS_CHOICE_KEY;
const OPEN_EVENT = "avt:open-cookie-settings";

export function openCookieSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_EVENT));
}

function sendConsent(choice) {
  if (typeof window === "undefined") return;
  const value = choice === "granted" ? "granted" : "denied";
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag("consent", "update", {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "granted" || saved === "denied") {
      sendConsent(saved);
    } else {
      setVisible(true);
    }

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const decide = useCallback((value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    sendConsent(value);
    setVisible(false);
  }, []);

  if (!visible) return null;

  // The banner sits above the app's fixed bottom navigation (64px plus the
  // safe-area inset) rather than on top of it. From lg up that navigation does
  // not exist, so the banner returns to the bottom edge.
  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-body"
      className="fixed inset-x-0 bottom-0 z-[9999] px-3 pt-3 pb-[calc(4rem_+_env(safe-area-inset-bottom,0px)_+_0.75rem)] sm:px-4 sm:pt-4 lg:pb-4">
      <div className="mx-auto w-full max-w-3xl rounded-lg border border-border bg-card p-4 shadow-[0_24px_60px_-24px_rgba(33,31,24,0.45)] sm:p-5">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          <div>
            <p id="cookie-consent-title" className="text-[0.9375rem] font-semibold text-ink">
              Cookies and analytics
            </p>
            <p id="cookie-consent-body" className="mt-1.5 text-[0.875rem] leading-relaxed text-slate-600">
              We store what the platform needs to keep you signed in and to remember your theme. Optional analytics shows
              us which pages are used, and it stays off until you accept.{" "}
              <Link to="/info/privacy" className="font-medium text-ink underline underline-offset-2">
                Read the privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => decide("denied")}
            className="h-11 rounded-md border-border bg-card px-4 text-[0.8125rem] font-semibold text-ink hover:bg-secondary sm:h-9">
            Decline optional analytics
          </Button>
          <Button
            type="button"
            onClick={() => decide("granted")}
            className="h-11 rounded-md px-4 text-[0.8125rem] font-semibold sm:h-9">
            Accept analytics
          </Button>
        </div>
      </div>
    </div>
  );
}