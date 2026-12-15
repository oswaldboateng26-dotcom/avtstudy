import { useEffect, useRef } from "react";
import { ENQUIRY_ACTION } from "@/lib/enquiryLimits";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/**
 * Cloudflare Turnstile, rendered only when a site key is configured. Without
 * one it renders nothing, so the enquiry form keeps working exactly as it does
 * today and enforcement is never half-on.
 */
export default function TurnstileWidget({ siteKey, onToken }) {
  const holder = useRef(null);
  const widget = useRef(null);

  useEffect(() => {
    if (!siteKey || !holder.current) return undefined;
    let cancelled = false;

    const render = () => {
      if (cancelled || !holder.current || !window.turnstile || widget.current) return;
      widget.current = window.turnstile.render(holder.current, {
        sitekey: siteKey,
        action: ENQUIRY_ACTION,
        theme: "auto",
        callback: (token) => onToken(token),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
        "timeout-callback": () => onToken(""),
      });
    };

    if (window.turnstile) {
      render();
      return () => {
        cancelled = true;
      };
    }

    let script = document.querySelector(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => {
      cancelled = true;
      script.removeEventListener("load", render);
    };
  }, [siteKey, onToken]);

  if (!siteKey) return null;
  return <div ref={holder} className="mt-3" />;
}