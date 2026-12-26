"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, LoaderCircle, Mail, MapPin } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ChromaWaves } from "@/components/ChromaWaves";
import { VaporType } from "@/components/VaporType";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { CONTACT, PROFILE } from "@/data/portfolio";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(5000, "Please keep it under 5000 characters."),
  botcheck: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const HAS_KEY = Boolean(ACCESS_KEY) && ACCESS_KEY !== "your_web3forms_access_key";

type Status = { type: "success" | "error"; text: string } | null;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<Status>(null);
  const [toast, setToast] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setToast("Email copied to clipboard");
    } catch {
      setToast("Couldn't copy — please select the address manually");
    }
  };

  const onSubmit = async (values: FormValues) => {
    setStatus(null);
    if (!HAS_KEY) {
      setStatus({
        type: "error",
        text: "Dev notice: the form isn't connected yet. Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local, then restart the server.",
      });
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${values.name}`,
          ...values,
        }),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission rejected");
      reset();
      setStatus({ type: "success", text: "Message sent — thanks, I'll get back to you soon." });
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please try again or email me directly." });
    }
  };

  const fieldProps = (name: "name" | "email" | "message") => ({
    id: name,
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <section id="contact" className="relative px-5 py-24">
      <ChromaWaves className="opacity-50 [mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Contact" title="Let's build something." />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="panel rounded-glass flex flex-col gap-8 p-7 sm:p-9">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-sm">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {PROFILE.availability}
            </p>

            <div>
              <h3 className="eyebrow mb-3">Email</h3>
              <button
                type="button"
                onClick={copyEmail}
                className="flex max-w-full items-center gap-3 rounded-full border border-line px-5 py-3 transition-colors hover:border-accent"
              >
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate">{CONTACT.email}</span>
                <Copy className="size-4 shrink-0 text-muted" aria-hidden="true" />
                <span className="sr-only">Copy email address</span>
              </button>
            </div>

            <div>
              <h3 className="eyebrow mb-3">Location</h3>
              <p className="flex items-center gap-3">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                {CONTACT.location}
              </p>
            </div>

            <div>
              <h3 className="eyebrow mb-3">Elsewhere</h3>
              <SocialLinks />
            </div>
          </div>

          <div className="panel rounded-glass p-7 sm:p-9">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <Field id="name" label="Name" error={errors.name?.message}>
                <input {...fieldProps("name")} autoComplete="name" maxLength={100} placeholder="Your name" />
              </Field>
              <Field id="email" label="Email" error={errors.email?.message}>
                <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
              </Field>
              <Field id="message" label="Message" error={errors.message?.message}>
                <textarea {...fieldProps("message")} rows={5} maxLength={5000} placeholder="Tell me about your idea…" />
              </Field>

              {/* Honeypot: humans never see or tick this. */}
              <input type="checkbox" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("botcheck")} />

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-on-accent disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>

              <div aria-live="polite">
                {status?.type === "success" && (
                  <div className="flex items-start gap-2 text-base font-medium text-success">
                    <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <VaporType lines={[status.text]} className="flex-1" />
                  </div>
                )}
                {status?.type === "error" && <p className="text-sm text-danger">{status.text}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="glass glass-strong rounded-full px-5 py-3 text-sm"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
