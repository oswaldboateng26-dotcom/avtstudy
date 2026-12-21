import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { getEnquiryProtection, notifyEnquiry } from "@/lib/enquiry-fns";
import { enquiryNotice } from "@/lib/enquiryMessages";
import { outcomeFromError, outcomeFromResult } from "@/lib/enquiryResult";
import { newSubmissionId } from "@/lib/enquiryFlow";
import { trackEvent } from "@/lib/trackEvent";
import TurnstileWidget from "@/components/site/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const EMPTY = { name: "", email: "", institution: "", message: "", website: "" };

export default function EnquiryForm({ topic = "general", title = "Get in touch", description, roleOptions }) {
  const [form, setForm] = useState({
    ...EMPTY,
    role: roleOptions?.[0]?.value || "student",
  });
  // idle → sent, or saved-unconfirmed when the record is stored but its email
  // could not be confirmed. Nothing is ever reported as delivered on a guess.
  const [status, setStatus] = useState("idle");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [siteKey, setSiteKey] = useState("");
  const [token, setToken] = useState("");
  // Identifies this enquiry across retries, so a second attempt updates the
  // record the server already wrote instead of creating another one.
  const [submissionId, setSubmissionId] = useState("");
  // Enquiries already counted, so a retry of the same one is never counted again.
  const counted = useRef(new Set());
  const sendNotification = useServerFn(notifyEnquiry);
  const loadProtection = useServerFn(getEnquiryProtection);

  // The challenge is only shown once the operator has configured it; until then
  // the form behaves exactly as it did before.
  useEffect(() => {
    let alive = true;
    loadProtection()
      .then((result) => {
        if (alive && result?.siteKey) setSiteKey(result.siteKey);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buildPayload = () => ({
    name: form.name.trim(),
    email: form.email.trim(),
    institution: form.institution.trim(),
    role: form.role,
    topic,
    message: form.message.trim(),
  });

  /**
   * Submits the enquiry. The server records it and sends the email in one call,
   * keyed by `id`, so a retry refers to the same enquiry and cannot produce a
   * duplicate — and the visitor is never asked to write their message again.
   */
  const notify = async (id) => {
    setBusy(true);
    try {
      // A non-2xx may resolve with the structured body or reject carrying it;
      // both collapse to one outcome, so nothing is ever assumed delivered.
      const outcome = await sendNotification({
        data: { ...buildPayload(), website: form.website, turnstileToken: token, submissionId: id },
      })
        .then(outcomeFromResult)
        .catch(outcomeFromError);

      // One event per enquiry: the server says whether the record was written,
      // so a failed save is never counted and a retry of the same enquiry is
      // counted once.
      if (outcome.stored === true && !counted.current.has(id)) {
        counted.current.add(id);
        trackEvent("enquiry_submitted", { role: form.role || null, topic });
      }

      if (outcome.sent) {
        setStatus("sent");
        setForm({ ...EMPTY, role: form.role });
        setSubmissionId("");
        return;
      }

      setNotice(enquiryNotice(outcome.reason));
      setStatus("saved-unconfirmed");
      // The challenge token is single-use: a retry needs a fresh one, and the
      // widget re-renders in the confirmation panel to provide it.
      setToken("");
      setForm((current) => ({ ...current, website: "" }));
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (siteKey && !token) {
      setError("Please complete the verification below.");
      return;
    }
    if (!form.email.trim() || !form.message.trim()) {
      setError("Please add an email address and a message.");
      return;
    }
    // One identifier per enquiry: a retry carries the same one.
    const id = submissionId || newSubmissionId();
    setSubmissionId(id);
    await notify(id);
  };

  const retry = async () => {
    setError("");
    if (siteKey && !token) {
      setError("Please complete the verification below.");
      return;
    }
    // The same identifier as the first attempt, so no second record is written.
    await notify(submissionId || newSubmissionId());
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-6 w-6 text-mastery" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-emerald-900">Message received</p>
        <p className="mt-1 text-[0.8125rem] text-emerald-800">
          It has gone straight to hello@avtstudy.co.uk. A reply will come to the address you gave.
        </p>
      </div>
    );
  }

  if (status === "saved-unconfirmed") {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
        <AlertCircle className="h-5 w-5 text-amber-800" aria-hidden="true" />
        <p className="mt-2 text-[0.9375rem] font-semibold text-amber-900">Your message is saved</p>
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-amber-800">{notice}</p>
        <p className="mt-1.5 text-[0.75rem] leading-relaxed text-amber-800">
          It is stored at hello@avtstudy.co.uk, so there is no need to write it again.
        </p>

        <TurnstileWidget siteKey={siteKey} onToken={setToken} />

        {error && (
          <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
            {error}
          </p>
        )}

        <Button onClick={retry} disabled={busy} className="mt-4 h-11 rounded-full px-6">
          {busy && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
          {busy ? "Sending" : "Try sending again"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="min-w-0 rounded-2xl border border-t-4 border-t-primary bg-card p-5 sm:p-8 [&_input]:text-base [&_textarea]:text-base">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {description && <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{description}</p>}
      <p className="mt-1.5 text-[0.75rem] leading-relaxed text-slate-500">
        Please leave out passwords and private student information.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="eq-name">Your name</Label>
          <Input id="eq-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-11" autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="eq-email">Email</Label>
          <Input
            id="eq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 h-11"
            autoComplete="email"
          />
        </div>
        {roleOptions && (
          <div>
            <Label htmlFor="eq-role">I am a</Label>
            <select
              id="eq-role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.875rem] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {roleOptions.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        )}
        <div>
          <Label htmlFor="eq-inst">School or college (optional)</Label>
          <Input id="eq-inst" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} className="mt-1.5 h-11" />
        </div>
      </div>

      <div className="mt-3">
        <Label htmlFor="eq-message">Message</Label>
        <Textarea
          id="eq-message"
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 min-h-[110px]"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="eq-website">Website</label>
        <input
          id="eq-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <TurnstileWidget siteKey={siteKey} onToken={setToken} />

      {error && (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
          {error}
        </p>
      )}

      <Button type="submit" disabled={busy} className="mt-4 h-11 rounded-full px-6">
        {busy && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
        Send message
      </Button>
    </form>
  );
}