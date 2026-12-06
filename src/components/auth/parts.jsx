import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "./GoogleIcon";
import { signInWithProvider } from "@/lib/authMfaFlow";
import { returnToSearch } from "@/lib/authReturnTo";

// Small pieces the auth pages share.

export function AuthError({ children }) {
  if (!children) return null;
  return (
    <div role="alert" className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
      {children}
    </div>
  );
}

export function SubmitButton({ busy, busyLabel, children, ...props }) {
  return (
    <Button type="submit" className="h-12 w-full font-medium" disabled={busy} {...props}>
      {busy ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

export function GoogleButton({ returnTo, onError }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="mb-6 h-12 w-full text-sm font-medium"
      onClick={() => signInWithProvider("google", returnTo).catch((err) => onError(err.message || "Unable to sign in with Google"))}
    >
      <GoogleIcon className="mr-2 h-5 w-5" />
      Continue with Google
    </Button>
  );
}

export function AppleButton({ returnTo, onError }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-12 w-full bg-ink text-sm font-medium text-white hover:text-white hover:opacity-90"
      onClick={() => signInWithProvider("apple", returnTo).catch((err) => onError(err.message || "Unable to sign in with Apple"))}
    >
      <svg viewBox="0 0 24 24" className="mr-2 h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M16.37 1.43c0 1.14-.42 2.2-1.26 3.02-.9.88-2.03 1.4-3.1 1.31-.13-1.09.4-2.22 1.2-3.01.9-.9 2.18-1.45 3.16-1.32ZM20.5 17.2c-.5 1.15-.74 1.66-1.38 2.68-.9 1.42-2.17 3.2-3.74 3.21-1.4.01-1.76-.92-3.66-.91-1.9.01-2.3.93-3.7.92-1.57-.01-2.77-1.61-3.67-3.03-2.51-3.99-2.77-8.67-1.22-11.16 1.1-1.77 2.83-2.8 4.46-2.8 1.66 0 2.7.91 4.07.91 1.33 0 2.14-.91 4.06-.91 1.45 0 2.99.79 4.09 2.16-3.6 1.97-3.02 7.11.29 8.53Z" />
      </svg>
      Continue with Apple
    </Button>
  );
}

export function OrDivider() {
  return (
    <div className="relative mb-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-card px-3 text-muted-foreground">or</span>
      </div>
    </div>
  );
}

// A link between auth screens that carries the way back (?returnTo=) along.
export function AuthLink({ to, returnTo, className = "font-medium text-ink underline decoration-primary decoration-2 underline-offset-4", children }) {
  return (
    <Link to={to} search={returnToSearch(returnTo)} className={className}>
      {children}
    </Link>
  );
}