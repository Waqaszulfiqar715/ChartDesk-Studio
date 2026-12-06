import { useState, type ChangeEvent, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, Check, Mail, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { isValidEmail } from "@/utils/validators";
import { mailtoSupport, site } from "@/config/site";
import { plans } from "@/config/plans";

type FieldName = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<FieldName, string>>;

const inputClass =
  "w-full rounded-lg border border-hair bg-ink-950/60 px-3.5 py-2.5 text-sm text-mist-100 placeholder:text-mist-400 transition-colors focus:border-signal/60 focus:outline-none";

export function ContactForm() {
  const [params] = useSearchParams();
  const selectedPlan = plans.find((p) => p.slug === params.get("plan"));

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: selectedPlan ? `Question about the ${selectedPlan.name} plan` : "",
    message: selectedPlan
      ? `Hi, I have a question about the ${selectedPlan.name} plan. `
      : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function update(name: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [name]: event.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    };
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Please add a short subject.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = document.getElementById(`contact-${Object.keys(next)[0]}`);
      first?.focus();
      return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const href = `mailto:${site.supportEmail}?subject=${encodeURIComponent(
      form.subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-signal/30 bg-signal/[0.06] p-6 sm:p-8">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-signal/15 text-signal">
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <h3 className="mt-5 text-lg font-semibold">Your email is ready to send</h3>
        <p className="mt-2 text-sm leading-6 text-mist-300">
          We&apos;ve opened your email app with your message pre-filled. If it
          didn&apos;t open, send your message directly to us and we&apos;ll reply{" "}
          {site.responseTime}.
        </p>
        <a
          href={mailtoSupport}
          className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-signal hover:text-signal-bright"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {site.supportEmail}
        </a>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 block text-sm text-mist-400 underline-offset-4 hover:text-mist-200 hover:underline"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-mist-200">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            className={cn(inputClass, errors.name && "border-ember/70")}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError message={errors.name} />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-mist-200">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            className={cn(inputClass, errors.email && "border-ember/70")}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-mist-200">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={update("subject")}
          className={cn(inputClass, errors.subject && "border-ember/70")}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.subject)}
        />
        <FieldError message={errors.subject} />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-mist-200">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={update("message")}
          className={cn(inputClass, "resize-y", errors.message && "border-ember/70")}
          placeholder="Tell us what you need help with."
          aria-invalid={Boolean(errors.message)}
        />
        <FieldError message={errors.message} />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-signal px-6 text-sm font-semibold text-ink-950 transition-all hover:bg-signal-bright hover:shadow-[0_10px_40px_-12px_rgba(47,214,193,0.75)] active:translate-y-px"
      >
        <Send className="h-4 w-4" aria-hidden />
        Send message
      </button>

      <p className="text-xs leading-5 text-mist-400">
        Submitting opens your email app with the message pre-filled so it reaches{" "}
        {site.supportEmail} directly. We never share your details.
      </p>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ember">
      <AlertCircle className="h-3.5 w-3.5" aria-hidden />
      {message}
    </p>
  );
}
