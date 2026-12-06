import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/site/SiteHeader";

const GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "Qualifications", to: "/qualifications" },
      { label: "How it works", to: "/how-it-works" },
      { label: "Features", to: "/features" },
      { label: "For schools and colleges", to: "/for-schools" },
    ],
  },
  {
    title: "Qualifications",
    links: [
      { label: "A Levels", to: "/qualifications/a-level" },
      { label: "T Levels", to: "/qualifications/t-level" },
      { label: "V Levels", to: "/qualifications/v-level" },
      { label: "Qualification information", to: "/info/qualification-information" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "About", to: "/info/about" },
      { label: "Contact", to: "/info/contact" },
      { label: "Help centre", to: "/info/help" },
      { label: "V Level updates", to: "/qualifications/v-level" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", to: "/info/privacy" },
      { label: "Terms of service", to: "/info/terms" },
      { label: "Accessibility", to: "/info/accessibility" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="stage py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              All your qualifications. One revision platform. Built around the official specifications for A Levels, T
              Levels and the V Levels arriving in 2027.
            </p>
          </div>
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="label-meta">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-600 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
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
          <p>Specification content is referenced from official awarding organisation publications.</p>
        </div>
      </div>
    </footer>
  );
}