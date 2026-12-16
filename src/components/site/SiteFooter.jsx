import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { Wordmark } from "@/components/site/SiteHeader";
import { openCookieSettings } from "@/components/site/CookieConsent";
import Snowdrift from "@/components/christmas/Snowdrift";
import { withoutHiddenQualifications } from "@/lib/qualifications";

export const SOCIAL = [{ label: "LinkedIn", href: "https://www.linkedin.com/company/avtstudy/", icon: Linkedin }];

const GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "Qualifications", to: "/qualifications" },
      { label: "How it works", to: "/how-it-works" },
      { label: "For schools and colleges", to: "/for-schools" },
    ],
  },
  {
    title: "Qualifications",
    links: [
      { label: "A Levels", to: "/qualifications/a-level" },
      { label: "T Levels", to: "/qualifications/t-level" },
      { label: "Free topic previews", to: "/topics" },
      { label: "BTEC", to: "/qualifications/btec" },
      { label: "V Levels", to: "/qualifications/v-level" },
    ],
  },
  {
    title: "Who we are",
    links: [
      { label: "Our mission", to: "/info/mission" },
      { label: "Safety, safeguarding and parents", to: "/info/safety" },
    ],
  },
  {
    title: "Support",
    links: [{ label: "Contact and help", to: "/info/contact" }],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", to: "/info/privacy" },
      { label: "Terms of service", to: "/info/terms" },
      { label: "Accessibility", to: "/info/accessibility" },
      { label: "Cookie settings", action: "cookies" },
    ],
  },
].map((group) => ({ ...group, links: withoutHiddenQualifications(group.links) }));

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      {/* A bank of snow rising into the footer. */}
      <div className="bg-surface">
        <Snowdrift className="text-card" />
      </div>
      <div className="stage py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              All your qualifications. One revision platform. Built around the official specifications for T Levels, A
              Levels and the V Levels arriving in 2027.
            </p>
            <ul className="mt-5 flex items-center gap-2">
              {SOCIAL.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`AVT Study on ${item.label}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-slate-600 transition-colors hover:border-ink hover:bg-primary hover:text-ink"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="label-meta">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.action === "cookies" ? (
                      <button
                        type="button"
                        onClick={openCookieSettings}
                        className="text-left text-sm text-slate-600 transition-colors hover:text-ink">
                        {link.label}
                      </button>
                    ) : (
                      <Link to={link.to} className="text-sm text-slate-600 transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AVT Study. In controlled beta. An independent revision platform, not affiliated with any
            awarding organisation.
          </p>
          <p>
            Questions, corrections and safeguarding concerns:{" "}
            <a href="mailto:hello@avtstudy.co.uk" className="font-medium text-slate-700 hover:text-ink hover:underline">
              hello@avtstudy.co.uk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}