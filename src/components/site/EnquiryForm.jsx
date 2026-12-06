import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function EnquiryForm({ topic = "general", title = "Get in touch", description, roleOptions }) {
  const [form, setForm] = useState({ name: "", email: "", institution: "", message: "", role: roleOptions?.[0]?.value || "student" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.message.trim()) {
      setError("Please add an email address and a message.");
      return;
    }
    setStatus("saving");
    try {
      await base44.entities.Enquiry.create({
        name: form.name.trim(),
        email: form.email.trim(),
        institution: form.institution.trim(),
        role: form.role,
        topic,
        message: form.message.trim(),
        status: "new",
      });
      setStatus("sent");
      setForm({ name: "", email: "", institution: "", message: "", role: form.role });
    } catch (err) {
      setError(err?.message || "We could not send that just now. Please try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-border bg-card p-6">
        <CheckCircle2 className="h-5 w-5 text-mastery" aria-hidden="true" />
        <p className="mt-3 font-display text-[1rem] font-semibold text-ink">Message received</p>
        <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">
          Thanks — it is with the team. Replies go to the address you gave.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
      <h2 className="font-display text-[1.0625rem] font-semibold text-ink">{title}</h2>
      {description && <p className="mt-1 text-[0.8125rem] leading-relaxed text-slate-600">{description}</p>}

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
              className="mt-1.5 h-11 w-full rounded-md border border-border bg-card px-3 text-[0.875rem] focus:border-ink focus:outline-none focus:ring-2 focus:ring-primary/40"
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

      {error && (
        <p role="alert" className="mt-3 border border-red-200 bg-red-50 px-3 py-2 text-[0.8125rem] text-red-700">
          {error}
        </p>
      )}

      <Button type="submit" disabled={status === "saving"} className="mt-4 h-10 rounded-md px-5 font-semibold">
        {status === "saving" && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />}
        Send message
      </Button>
    </form>
  );
}