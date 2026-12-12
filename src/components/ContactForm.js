"use client";

import { useEffect, useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import content, { TOPICS } from "../content";
import { submitLead } from "../app/actions";
import { topicFromHash, firstErrorField, HONEYPOT } from "../lib/lead";
import styles from "./ContactForm.module.css";

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn" disabled={pending} aria-disabled={pending}>
      {pending ? "Sending…" : <>{label} <span aria-hidden="true">→</span></>}
    </button>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {children}
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const c = content.contact;
  const [state, formAction] = useFormState(submitLead, { status: "idle" });
  const [topic, setTopic] = useState(state.values?.topic || "");

  // "Book" buttons link to #book: preset the topic to the consultation.
  useEffect(() => {
    const apply = () => {
      const preset = topicFromHash(window.location.hash);
      if (preset) setTopic(preset);
    };
    // A second click on a #book link doesn't change the hash, so catch clicks too.
    const onClick = (e) => {
      const link = e.target.closest?.('a[href="#book"]');
      if (link) setTopic(topicFromHash("#book"));
    };
    apply();
    window.addEventListener("hashchange", apply);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", apply);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (state.values?.topic) setTopic(state.values.topic);
  }, [state]);

  // Move focus so keyboard and screen-reader users hear what happened.
  const doneRef = useRef(null);
  useEffect(() => {
    if (state.status === "invalid") document.getElementById(firstErrorField(state.errors))?.focus();
    if (state.status === "success") doneRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={doneRef} tabIndex={-1} className={styles.done} role="status">
        <p className="display">{c.success}</p>
      </div>
    );
  }

  const errors = state.errors || {};
  const v = state.values || {};
  const describe = (f) => (errors[f] ? `${f}-error` : undefined);

  return (
    <form action={formAction} className={styles.form} noValidate>
      {state.status === "error" && (
        <p className={styles.formError} role="alert">
          {c.error}
          {c.fallbackEmail && (
            <> Email me at <a href={`mailto:${c.fallbackEmail}`}>{c.fallbackEmail}</a>.</>
          )}
        </p>
      )}

      <div className={styles.row}>
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} required
            aria-invalid={!!errors.name} aria-describedby={describe("name")} className={styles.input} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} required
            aria-invalid={!!errors.email} aria-describedby={describe("email")} className={styles.input} />
        </Field>
      </div>

      <Field id="topic" label="What's it about?" error={errors.topic}>
        <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} required
          aria-invalid={!!errors.topic}
          aria-describedby={[describe("topic"), topic === "consultation" ? "topic-note" : null].filter(Boolean).join(" ") || undefined} className={styles.input}>
          <option value="" disabled>Pick one</option>
          {TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {topic === "consultation" && <p id="topic-note" className={styles.note}>{c.consultNote}</p>}
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows={5} defaultValue={v.message} required
          aria-invalid={!!errors.message} aria-describedby={describe("message")} className={styles.input}
          placeholder="What are you working on?" />
      </Field>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={HONEYPOT}>Leave this empty</label>
        <input id={HONEYPOT} name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <SubmitButton label={c.submit} />
      </div>
    </form>
  );
}
