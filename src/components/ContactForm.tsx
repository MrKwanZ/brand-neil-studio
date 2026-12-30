"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/Reveal";
import {
  CHALLENGE_MAX_LENGTH,
  contactFieldErrors,
  contactSchema,
  projectTypeOptions,
  type ContactFieldErrors,
} from "@/lib/contact";
import { site } from "@/lib/site";

const emptyForm = {
  name: "",
  email: "",
  projectType: "",
  challenge: "",
};

const visibleFields = ["name", "email", "projectType", "challenge"] as const;
const DRAFT_KEY = "neil-contact-draft";

const sendErrorMessage = `The inquiry was not delivered. Please try again or email ${site.email}.`;

type FormStatus = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) {
        return;
      }
      const draft = JSON.parse(raw) as Partial<typeof emptyForm>;
      setForm({
        name: draft.name ?? "",
        email: draft.email ?? "",
        projectType: draft.projectType ?? "",
        challenge: draft.challenge ?? "",
      });
    } catch {
      window.sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    if (status === "sent") {
      return;
    }
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form, status]);

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "failed") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const focusFirstError = (fieldErrors: ContactFieldErrors) => {
    const first = visibleFields.find((field) => fieldErrors[field]?.length);
    if (!first) {
      return;
    }
    const node = formRef.current?.querySelector<HTMLElement>(`#${first}`);
    node?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const clientErrors = contactFieldErrors(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("failed");
      setStatusMessage("Please fix the highlighted fields and send again.");
      focusFirstError(clientErrors);
      return;
    }

    const parsed = contactSchema.parse(form);
    setIsSubmitting(true);
    setStatus("sending");
    setStatusMessage("Sending inquiry.");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: ContactFieldErrors;
      };

      if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatus("failed");
        setStatusMessage("Please fix the highlighted fields and send again.");
        focusFirstError(data.errors);
        return;
      }

      if (!response.ok) {
        const message = data.error ?? sendErrorMessage;
        setStatus("failed");
        setStatusMessage(message);
        toast.error(message, {
          icon: <XCircle className="h-5 w-5 text-destructive" />,
        });
        return;
      }

      window.sessionStorage.removeItem(DRAFT_KEY);
      setForm(emptyForm);
      setStatus("sent");
      setStatusMessage("Message sent. I read every note and reply.");
      toast.success("Message sent successfully.", {
        icon: <CheckCircle2 className="h-5 w-5 text-foreground" />,
      });
    } catch {
      setStatus("failed");
      setStatusMessage(sendErrorMessage);
      toast.error(sendErrorMessage, {
        icon: <XCircle className="h-5 w-5 text-destructive" />,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-[40px] bg-card p-6 md:p-8"
      aria-busy={isSubmitting}
    >
      {Object.values(errors).some((value) => value?.length) ? (
        <p className="text-sm text-destructive" role="alert">
          Please fix the highlighted fields and send again.
        </p>
      ) : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <Field
            id="name"
            label="Name"
            required
            error={errors.name?.[0]}
            value={form.name}
            autoComplete="name"
            placeholder="Your name"
            onChange={(value) => updateField("name", value)}
          />
        </Reveal>
        <Reveal delay={60}>
          <Field
            id="email"
            label="Email"
            required
            type="email"
            inputMode="email"
            error={errors.email?.[0]}
            value={form.email}
            autoComplete="email"
            placeholder="you@company.com"
            onChange={(value) => updateField("email", value)}
          />
        </Reveal>
      </div>
      <Reveal delay={120}>
        <div className="space-y-2">
          <Label htmlFor="projectType">
            Project type <span className="text-muted-foreground">(required)</span>
          </Label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            required
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "projectType-error" : undefined}
            onChange={(event) => updateField("projectType", event.target.value)}
            className={`field ${errors.projectType ? "border-destructive" : ""}`}
          >
            <option value="">Choose a project type</option>
            {projectTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.projectType?.[0] ? (
            <p id="projectType-error" className="text-sm text-destructive">
              {errors.projectType[0]}
            </p>
          ) : null}
        </div>
      </Reveal>
      <Reveal delay={180}>
        <div className="space-y-2">
          <Label htmlFor="challenge">
            Current challenge <span className="text-muted-foreground">(required)</span>
          </Label>
          <Textarea
            id="challenge"
            name="challenge"
            rows={5}
            required
            maxLength={CHALLENGE_MAX_LENGTH}
            value={form.challenge}
            aria-invalid={Boolean(errors.challenge)}
            aria-describedby={errors.challenge ? "challenge-error" : "challenge-help"}
            onChange={(event) => updateField("challenge", event.target.value)}
            placeholder="What is getting in the way?"
            className={`min-h-32 rounded-[20px] border-foreground/45 bg-surface px-5 py-3 text-base shadow-none md:text-base ${errors.challenge ? "border-destructive" : ""}`}
          />
          <p className="text-xs text-muted-foreground">
            {form.challenge.length} / {CHALLENGE_MAX_LENGTH}
          </p>
          {errors.challenge?.[0] ? (
            <p id="challenge-error" className="text-sm text-destructive">
              {errors.challenge[0]}
            </p>
          ) : null}
        </div>
      </Reveal>
      <Reveal delay={300}>
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? "Sending inquiry" : "Send inquiry"}
        </button>
        {status !== "idle" ? (
          <p
            className={`mt-3 text-sm ${status === "failed" ? "text-destructive" : "text-muted-foreground"}`}
            role="status"
          >
            {statusMessage}
          </p>
        ) : null}
      </Reveal>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  inputMode,
  required = false,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "text";
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required ? <span className="text-muted-foreground">(required)</span> : null}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required={required}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`field md:text-base ${error ? "border-destructive" : ""}`}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
