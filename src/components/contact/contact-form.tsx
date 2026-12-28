"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Info,
  RotateCcw,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SERVICES } from "@/data/services";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work or personal email address."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional(),
  service: z.string().min(1, "Please select a service or topic of interest."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a brief summary of at least 15 characters.")
    .max(2500, "Message must be 2,500 characters or fewer."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "general-inquiry", label: "General Technology Inquiry" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const [submittedPayload, setSubmittedPayload] =
    useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
    },
  });

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected && SERVICE_OPTIONS.some((o) => o.value === preselected)) {
      setValue("service", preselected);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    // Frontend-only demonstration: validate and preview locally without transmitting or storing data.
    await new Promise((resolve) => setTimeout(resolve, 250));
    setSubmittedPayload(values);
    setCopied(false);
  };

  const getServiceLabel = (value: string) =>
    SERVICE_OPTIONS.find((o) => o.value === value)?.label ?? value;

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    const summary = [
      `Name: ${submittedPayload.name}`,
      `Email: ${submittedPayload.email}`,
      `Company: ${submittedPayload.company || "Not specified"}`,
      `Service Interest: ${getServiceLabel(submittedPayload.service)}`,
      "",
      "Message:",
      submittedPayload.message,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submittedPayload) {
    return (
      <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-royal/10 text-royal">
            <CheckCircle2 className="size-5" />
          </span>
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold tracking-tight-heading text-navy">
              Inquiry Validated Locally (Demo Mode)
            </h3>
            <p className="text-[14px] leading-relaxed text-slate-ink">
              Thank you, <span className="font-semibold text-navy">{submittedPayload.name}</span>. Your details passed client-side validation. Because this website is currently a frontend-only build with no connected backend server, this inquiry has <strong className="font-semibold text-navy">not been stored, emailed, or transmitted</strong>.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-hairline bg-surface-subtle p-5 space-y-3 text-[13px]">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
            Prepared Inquiry Preview
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <dt className="text-slate-ink">Name</dt>
              <dd className="font-semibold text-navy mt-0.5">{submittedPayload.name}</dd>
            </div>
            <div>
              <dt className="text-slate-ink">Email</dt>
              <dd className="font-semibold text-navy mt-0.5 break-all">{submittedPayload.email}</dd>
            </div>
            <div>
              <dt className="text-slate-ink">Company</dt>
              <dd className="font-semibold text-navy mt-0.5">
                {submittedPayload.company || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-ink">Service Interest</dt>
              <dd className="font-semibold text-navy mt-0.5">
                {getServiceLabel(submittedPayload.service)}
              </dd>
            </div>
          </dl>
          <div className="border-t border-hairline pt-3">
            <dt className="text-slate-ink">Message</dt>
            <dd className="mt-1 text-navy leading-relaxed whitespace-pre-wrap">
              {submittedPayload.message}
            </dd>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" onClick={handleCopySummary}>
            {copied ? (
              <>
                <Check className="size-4 text-royal" />
                Summary Copied
              </>
            ) : (
              <>
                <Copy className="size-4" />
                Copy Inquiry Summary
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setSubmittedPayload(null);
              reset();
            }}
          >
            <RotateCcw className="size-4" />
            Clear &amp; Start Over
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-start gap-2.5 rounded-lg border border-royal/20 bg-royal/[0.04] px-4 py-3 text-[13px] leading-relaxed text-navy/85">
        <Info className="mt-0.5 size-4 shrink-0 text-royal" />
        <span>
          <strong>Frontend preview notice:</strong> This form demonstrates full client-side validation. No backend service is connected yet, so submissions are previewed locally and are not stored or delivered.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">
            Full Name <span className="text-royal">*</span>
          </Label>
          <Input
            id="contact-name"
            placeholder="Enter your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">
            Email Address <span className="text-royal">*</span>
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-company">Company / Organization</Label>
          <Input
            id="contact-company"
            placeholder="Optional"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
          />
          {errors.company && (
            <p id="company-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.company.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-service">
            Service Interest <span className="text-royal">*</span>
          </Label>
          <Controller
            name="service"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="contact-service"
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <SelectValue placeholder="Select a capability" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.service && (
            <p id="service-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">
          Project or Inquiry Details <span className="text-royal">*</span>
        </Label>
        <Textarea
          id="contact-message"
          placeholder="Tell us about your technology goals, current systems, timeline considerations, or questions..."
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
            <AlertCircle className="size-3.5 shrink-0" />
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-hairline">
        <p className="text-xs text-slate-ink">
          Fields marked with <span className="text-royal font-semibold">*</span> are required.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          <Send className="size-4" />
          {isSubmitting ? "Validating..." : "Validate & Preview Inquiry"}
        </Button>
      </div>
    </form>
  );
}
