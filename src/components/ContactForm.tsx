"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

type Intent = "project" | "hire";
type Field = "name" | "email" | "message";
type FieldErrors = Partial<Record<Field, string>>;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const resetFocusRef = useRef(false);
  const sendingRef = useRef(false);
  const [intent, setIntent] = useState<Intent>("hire");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    if (status === "sent") successHeadingRef.current?.focus();
    if (status === "idle" && resetFocusRef.current) {
      resetFocusRef.current = false;
      formRef.current?.querySelector<HTMLInputElement>('input[name="intent"]')?.focus();
    }
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") ?? "").trim(),
      email: String(values.get("email") ?? "").trim(),
      message: String(values.get("message") ?? "").trim(),
      intent,
      website: String(values.get("website") ?? ""),
    };
    const issues: FieldErrors = {};
    if (payload.name.length < 2 || payload.name.length > 100) issues.name = "Please enter a name between 2 and 100 characters.";
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    if (!payload.email || payload.email.length > 254 || !emailInput.validity.valid) issues.email = "Please enter a valid email so I can reply.";
    if (payload.message.length < 10 || payload.message.length > 5000) issues.message = "Please write a little more, between 10 and 5,000 characters.";
    setErrors(issues);
    setSendError("");
    const firstInvalid = (Object.keys(issues) as Field[])[0];
    if (firstInvalid) {
      setStatus("idle");
      (form.elements.namedItem(firstInvalid) as HTMLInputElement | HTMLTextAreaElement).focus();
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25_000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (!response.ok || result?.ok !== true) {
        throw new Error(typeof result?.error === "string" ? result.error : "Your message couldn’t be sent. Please try again, or email me directly.");
      }
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setSendError(error instanceof Error && error.name !== "AbortError" && error.name !== "TypeError" ? error.message : "I couldn’t confirm that your message was sent. Your note is still here, please try again, or email me directly.");
    } finally {
      window.clearTimeout(timeout);
      sendingRef.current = false;
    }
  }

  function clearError(field: Field) {
    if (errors[field]) setErrors(previous => ({ ...previous, [field]: undefined }));
  }

  const busy = status === "sending";
  const field = (name: Field) => ({
    id: `contact-${name}`, name, required: true, disabled: busy,
    "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: () => clearError(name),
  });
  const error = (name: Field) => errors[name] && <p id={`contact-${name}-error`} className="error">{errors[name]}</p>;

  if (status === "sent") return (
    <div role="status">
      <h2 ref={successHeadingRef} tabIndex={-1}>Message sent.</h2>
      <p className="lede">Thank you. I’ll reply to the email address you gave me.</p>
      <button type="button" className="textlink" onClick={() => { resetFocusRef.current = true; setStatus("idle"); setIntent("hire"); setErrors({}); }}>Send another message</button>
    </div>
  );
  return (
    <form ref={formRef} method="post" action="/api/contact" onSubmit={submit} noValidate aria-busy={busy}>
      <fieldset disabled={busy}>
        <legend>What is it about?</legend>
        <label><input type="radio" name="intent" value="hire" checked={intent === "hire"} onChange={() => setIntent("hire")} />A role</label>
        <label><input type="radio" name="intent" value="project" checked={intent === "project"} onChange={() => setIntent("project")} />Something else</label>
      </fieldset>
      <div className="field"><label htmlFor="contact-name">Your name</label><input {...field("name")} autoComplete="name" minLength={2} maxLength={100} />{error("name")}</div>
      <div className="field"><label htmlFor="contact-email">Your email</label><input {...field("email")} type="email" inputMode="email" autoComplete="email" maxLength={254} />{error("email")}</div>
      <div className="field"><label htmlFor="contact-message">{intent === "hire" ? "The role and the team" : "Your message"}</label><textarea {...field("message")} rows={5} minLength={10} maxLength={5000} />{error("message")}</div>
      <div className="trap" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      {status === "error" && <div role="alert"><p className="error">{sendError}</p><a href={`mailto:${profile.email}`}>Email {profile.email}</a></div>}
      <p><button type="submit" className="button" disabled={busy}>{busy ? "Sending" : "Send message"}</button></p>
      <noscript><p>This form needs JavaScript. You can also <a href={`mailto:${profile.email}`}>email me</a>.</p></noscript>
    </form>
  );
}
