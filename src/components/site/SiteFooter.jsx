import { Link } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { Wordmark } from "@/components/site/SiteHeader";
import { openCookieSettings } from "@/components/site/CookieConsent";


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
      { label: "Learning resources", to: "/topics" },
      { label: "Catalogue guide", to: "/info/qualification-information" },
      { label: "V Levels", to: "/qualifications/v-level" },
    ],
  },
  {
    title: "Who we are",
    links: [
      { label: "About AVT Study", to: "/info/about" },
      { label: "Our mission", to: "/info/mission" },
      { label: "Safety, safeguarding and parents", to: "/info/safety" },
    ],
  },
  {
    title: "Support",
    links: [{ label: 'Contact', to: '/info/contact' }, { label: 'Help centre', to: '/info/help' }, { label: 'For parents', to: '/info/parents' }],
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
];

export default function SiteFooter() {
  return (
    <footer className="border-t-4 border-primary bg-ink text-white [&_a]:text-inherit [&_a:hover]:underline [&_button]:text-inherit [&_button:hover]:underline [&_ul]:text-slate-300">

      <div className="stage py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <Wordmark tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              Specification-led revision for post-16 learners. T Level Management and Administration is open in beta.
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
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-slate-300 transition-colors hover:border-primary hover:text-sun"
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
              <p className="text-xs font-semibold uppercase tracking-wider text-sun">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.action === "cookies" ? (
                      <button
                        type="button"
                        onClick={openCookieSettings}
                        className="text-left text-sm text-slate-300 transition-colors hover:text-sun">
                        {link.label}
                      </button>
                    ) : (
                      <Link to={link.to} className="text-sm text-slate-300 transition-colors hover:text-sun">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-support/50 pt-6 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AVT Study. In controlled beta. An independent revision platform, not affiliated with any
            awarding organisation.
          </p>
          <p>
            Questions, corrections and safeguarding concerns:{" "}
            <a href="mailto:hello@avtstudy.co.uk" className="font-medium text-slate-300 hover:text-sun hover:underline">
              hello@avtstudy.co.uk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}