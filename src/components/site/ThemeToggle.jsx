import { Contrast, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Device", icon: Monitor },
];

export default function ThemeToggle({ className }) {
  const { theme, setTheme, contrast, toggleContrast } = useTheme();

  return (
    <div
      className={cn("inline-flex items-center gap-0.5 rounded-full border border-border bg-card p-0.5", className)}
      role="group"
      aria-label="Colour theme and contrast"
    >
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            aria-pressed={active}
            title={`${option.label} theme`}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:h-7 sm:w-7",
              active ? "bg-primary text-primary-foreground" : "text-slate-500 hover:bg-secondary hover:text-ink",
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">{option.label} theme</span>
          </button>
        );
      })}
      <span className="mx-0.5 h-4 w-px bg-border" aria-hidden="true" />
      <button
        type="button"
        onClick={toggleContrast}
        aria-pressed={contrast === "high"}
        title="High contrast"
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:h-7 sm:w-7",
          contrast === "high" ? "bg-ink text-white" : "text-slate-500 hover:bg-secondary hover:text-ink",
        )}
      >
        <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">High contrast</span>
      </button>
    </div>
  );
}