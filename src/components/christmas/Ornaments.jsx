import { Gift, Sparkles, Star, TreePine } from "lucide-react";

/**
 * Floating ornaments for a hero background: baubles on strings, a slow star and
 * a couple of drifting festive icons. Hidden on small screens so it never gets
 * in the way of reading, and ignored by assistive technology.
 */
export default function Ornaments({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden opacity-70 ${className}`} aria-hidden="true">
      <Star
        className="ornament absolute left-[7%] top-[10%] h-6 w-6 text-gold"
        style={{ animationDelay: "0.4s", filter: "drop-shadow(0 0 10px hsl(var(--gold) / 0.6))" }}
      />
      <Sparkles
        className="ornament absolute left-[46%] top-[6%] h-5 w-5 text-holly"
        style={{ animationDelay: "1.6s" }}
      />
      <TreePine className="ornament absolute right-[9%] top-[16%] h-7 w-7 text-mastery" style={{ animationDelay: "2.4s" }} />
      <Gift className="ornament absolute right-[22%] bottom-[14%] h-6 w-6 text-holly" style={{ animationDelay: "1s" }} />

      {/* Baubles: a string, a cap and a glassy sphere. */}
      {[
        { left: "16%", top: "-2rem", size: "h-12 w-12", delay: "0.8s", tone: "bg-holly" },
        { left: "31%", top: "-3.5rem", size: "h-8 w-8", delay: "2s", tone: "bg-gold" },
        { left: "84%", top: "-2rem", size: "h-10 w-10", delay: "1.4s", tone: "bg-mastery" },
      ].map((bauble) => (
        <span key={bauble.left} className="ornament absolute" style={{ left: bauble.left, top: bauble.top, animationDelay: bauble.delay }}>
          <span className="mx-auto block h-10 w-px bg-border" />
          <span className={`mx-auto block h-1.5 w-2 rounded-t-sm bg-border`} />
          <span
            className={`block rounded-full ${bauble.size} ${bauble.tone}`}
            style={{ boxShadow: "inset -5px -7px 14px rgba(0,0,0,0.18), 0 8px 20px -12px rgba(0,0,0,0.5)" }}
          />
        </span>
      ))}
    </div>
  );
}