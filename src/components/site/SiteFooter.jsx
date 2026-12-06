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
      { label: "BTEC", to: "/qualifications/btec" },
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
      { label: "Exam timetable", to: "/exams" },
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
    <footer className="border-t border-border bg-surface">
      <div className="stage py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-[0.8125rem] leading-relaxed text-slate-600">
              All your qualifications. One revision platform. Organised around the specification you are actually sitting.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 border border-border bg-card px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              <span className="h-1.5 w-1.5 bg-mastery" aria-hidden="true" />
              Controlled beta
            </p>
          </div>
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[0.8125rem] text-slate-600 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[11.5px] leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AVT Study. An independent revision platform, not affiliated with any awarding
            organisation.
          </p>
          <p className="sm:text-right">Specification content is referenced from official awarding organisation publications.</p>
        </div>
      </div>
    </footer>
  );
}