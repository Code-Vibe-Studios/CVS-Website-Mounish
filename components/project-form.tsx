"use client";

import { FormEvent, useState } from "react";

const services = ["Custom websites", "Mobile applications", "AI solutions", "UI/UX design", "Custom software", "Cloud & DevOps", "IT services", "Digital marketing / SEO", "Other"];
const budgets = ["Not decided", "Under ₹50,000", "₹50,000–₹2,00,000", "₹2,00,000–₹5,00,000", "₹5,00,000+", "Prefer to discuss"];

export function ProjectForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (response.ok) {
      setState("success");
      setMessage("Thanks — your project brief has been received. We will reply shortly.");
      event.currentTarget.reset();
    } else {
      setState("error");
      setMessage("We could not send your request right now. Please try WhatsApp or email us.");
    }
  }

  return (
    <form className={`project-form ${compact ? "project-form--compact" : ""}`} onSubmit={submit}>
      <div className="form-grid">
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Company name<input name="company" autoComplete="organization" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone / WhatsApp<input name="phone" autoComplete="tel" /></label>
        <label>Country<input name="country" /></label>
        <label>Preferred contact<select name="preferredContact" defaultValue="WhatsApp"><option>WhatsApp</option><option>Email</option><option>Phone call</option></select></label>
        <label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Budget range<select name="budget" defaultValue="Not decided">{budgets.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <label>Project details<textarea name="projectDetails" required rows={compact ? 4 : 6} placeholder="Tell us what you are building, the outcome you want, and any important context." /></label>
      <button className="button" disabled={state === "sending"} type="submit">{state === "sending" ? "Sending…" : "Send inquiry"}</button>
      {message && <p className={`form-message form-message--${state}`} role="status">{message}</p>}
    </form>
  );
}
