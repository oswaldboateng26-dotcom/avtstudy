import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * The supplied artwork on a transparent background. Each file has a wide empty
 * margin around the logo, so the frame shows the logo and leaves it outside.
 */
const ART = "absolute left-[-3px] top-[-60px] h-[163px] w-[163px] max-w-none";

export default function BrandMark({ tone = "dark" }) {
  const onNavy = tone === "light";

  return (
    <Link to="/" aria-label="AVT Study home" className="relative -ml-[7px] block h-11 w-[148px] shrink-0 overflow-hidden">
      {!onNavy && <img src="/brand/avt-study-transparent-navy.png" alt="" className={cn(ART, "dark:hidden")} />}
      <img src="/brand/avt-study-transparent-white.png" alt="" className={cn(ART, !onNavy && "hidden dark:block")} />
    </Link>
  );
}