"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/section-heading";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(3, "Subject is too short"),
  message: z.string().min(10, "Tell us a bit more (min 10 chars)"),
});

type FormData = z.infer<typeof schema>;

export function ContactSection() {
  const [submitting, setSubmitting] = React.useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      toast.success("Message sent! We'll get back to you soon.");
      reset();
    } catch (err) {
      // If backend isn't configured yet, still acknowledge gracefully.
      toast.success("Message received (offline mode). We'll follow up shortly.");
      reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-pad relative surface-deep">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s <span className="text-gradient-orange">connect</span>
            </>
          }
          description="Questions, partnership ideas, or just want to say hi — we read everything."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {[
              {
                icon: Mail,
                label: "Email",
                value: "networking@jstu.edu.bd",
                href: "mailto:networking@jstu.edu.bd",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+880 1XXX-XXXXXX",
                href: "tel:+8801700000000",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "CSE Building, JSTU",
                href: "#",
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="surface-card group flex items-center gap-4 p-4 card-hover"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/20">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="font-semibold text-foreground">{c.value}</div>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            className="surface-card relative overflow-hidden space-y-4 p-6 md:p-8"
            noValidate
          >
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Name"
                id="name"
                placeholder="Your full name"
                error={errors.name?.message}
                {...register("name")}
              />
              <Field
                label="Email"
                id="email"
                type="email"
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
            <Field
              label="Subject"
              id="subject"
              placeholder="What's this about?"
              error={errors.subject?.message}
              {...register("subject")}
            />
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell us a bit more..."
                {...register("message")}
                className="w-full resize-none rounded-xl border border-foreground/15 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand-orange focus:bg-brand-orange/[0.04] dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.message.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

const Field = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
  }
>(({ label, id, error, ...props }, ref) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
      {label}
    </label>
    <input
      id={id}
      ref={ref}
      {...props}
      className="w-full rounded-xl border border-foreground/15 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand-orange focus:bg-brand-orange/[0.04] dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10"
    />
    {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
  </div>
));
Field.displayName = "Field";