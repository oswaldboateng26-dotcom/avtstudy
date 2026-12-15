import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { getEnquiryProtection, notifyEnquiry } from "@/lib/enquiry-fns";
import TurnstileWidget from "@/components/site/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function EnquiryForm({ topic = "general", title = "Get in touch", description, roleOptions }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    institution: "",
    message: "",
    website: "",
    role: roleOptions?.[0]?.value || "student",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [siteKey, setSiteKey] = useState("");
  const [token, setToken] = useState("");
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

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.message.trim()) {
      setError("Please add an email address and a message.");
      return;
    }
    if (siteKey && !token) {
      setError("Please complete the verification below.");
      return;
    }
    setStatus("saving");
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      institution: form.institution.trim(),
      role: form.role,
      topic,
      message: form.message.trim(),
    };
    try {
      await base44.entities.Enquiry.create({ ...payload, status: "new" });
      // Saved first, then emailed to the team inbox; a failed email never loses the enquiry.
      sendNotification({ data: { ...payload, website: form.website, turnstileToken: token } }).catch(() => {});
      setStatus("sent");
      setForm({ name: "", email: "", institution: "", message: "", website: "", role: form.role });
    } catch (err) {
      setError(err?.message || "We could not send that just now. Please try again.");
      setStatus("idle");
    }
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

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-[1.0625rem] font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{description}</p>}
      <p className="mt-1.5 text-[0.75rem] leading-relaxed text-slate-500">
        Every message goes to hello@avtstudy.co.uk and is read by a person.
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

      <Button type="submit" disabled={status === "saving"} className="mt-4 h-11 rounded-full px-6">
        {status === "saving" && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
        Send message
      </Button>
    </form>
  );
}