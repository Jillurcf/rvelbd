"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  powerSupplyOptions,
  serviceOptions,
  serviceTitles,
} from "@/lib/service-options";
import { cn } from "@/lib/utils";

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s’'.-]*$/u;
const PHONE_PATTERN = /^[0-9]{7,15}$/;
const LINK_PATTERN = /(https?:\/\/|www\.|<a\s|url=)/i;
const CONTACT_RECIPIENT = "jrtushar@gmail.com";

type FieldName =
  "name" | "email" | "phone" | "services" | "powerOption" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const MESSAGE_MAX = 1000;

function validateFields(values: {
  name: string;
  email: string;
  phone: string;
  services: string;
  powerOption: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Name must be between 2 and 100 characters long.";
  } else if (!NAME_PATTERN.test(values.name)) {
    errors.name =
      "Please use letters, spaces, apostrophes, or hyphens for your name.";
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!PHONE_PATTERN.test(values.phone)) {
    errors.phone = "Phone must contain 7–15 digits only.";
  }

  if (!values.services) {
    errors.services = "Please select a service.";
  } else if (!serviceOptions.includes(values.services)) {
    errors.services = "Please select a valid service.";
  }

  if (
    values.services === serviceTitles.powerSupply &&
    values.powerOption &&
    !powerSupplyOptions.includes(values.powerOption)
  ) {
    errors.powerOption = "Please select a valid power supply option.";
  }

  if (!values.message) {
    errors.message = "Please tell us a little about your enquiry.";
  } else if (values.message.length > MESSAGE_MAX) {
    errors.message = `Message must be at most ${MESSAGE_MAX} characters long.`;
  } else if (/[<>{}]/.test(values.message)) {
    errors.message = "Message contains invalid characters.";
  } else if (LINK_PATTERN.test(values.message)) {
    errors.message = "Links are not allowed in the message.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    services: "",
    powerOption: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedEmail, setPreparedEmail] = useState<string | null>(null);

  const update =
    (field: FieldName) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const next = event.target.value;
      setValues((prev) => {
        const updated = {
          ...prev,
          [field]:
            field === "phone" ? next.replace(/\D/g, "").slice(0, 15) : next,
        };
        if (field === "services" && next !== serviceTitles.powerSupply) {
          updated.powerOption = "";
        }
        return updated;
      });
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
        ...(field === "services" ? { powerOption: undefined } : {}),
      }));
      setPreparedEmail(null);
    };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreparedEmail(null);

    const normalizedValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    const clientErrors = validateFields(normalizedValues);
    setErrors(clientErrors);
    if (Object.values(clientErrors).some(Boolean)) return;

    const message =
      normalizedValues.services === serviceTitles.powerSupply &&
      normalizedValues.powerOption
        ? `Power supply option: ${normalizedValues.powerOption}\n\n${normalizedValues.message}`
        : normalizedValues.message;

    if (message.length > MESSAGE_MAX) {
      setErrors((prev) => ({
        ...prev,
        message: `Message must be at most ${MESSAGE_MAX} characters long, including the selected power supply option.`,
      }));
      return;
    }

    const body = [
      `Name: ${normalizedValues.name}`,
      `Email: ${normalizedValues.email}`,
      `Phone: ${values.phone}`,
      `Service: ${normalizedValues.services}`,
      "",
      "Message:",
      message,
    ].join("\n");
    const emailParameters = new URLSearchParams({
      subject: `Service enquiry: ${normalizedValues.services}`,
      body,
    });
    const emailQuery = emailParameters.toString().replace(/\+/g, "%20");

    setPreparedEmail(`mailto:${CONTACT_RECIPIENT}?${emailQuery}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card space-y-5 rounded-xl border p-4 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="font-heading text-navy text-lg font-semibold">
          Request a Quote
        </h2>
        <p className="text-brand-strong text-xs font-semibold tracking-wide uppercase">
          Share your requirements so we can review your enquiry
        </p>
        <p className="text-ink mt-2 text-xs">Fields marked * are required.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Name *</Label>
          <Input
            id="contact-name"
            name="name"
            value={values.name}
            onChange={update("name")}
            maxLength={100}
            placeholder="Name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <FieldError id="contact-name-error" message={errors.name} />
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email">Email *</Label>
          <Input
            id="contact-email"
            type="email"
            name="email"
            value={values.email}
            onChange={update("email")}
            maxLength={254}
            placeholder="Email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <FieldError id="contact-email-error" message={errors.email} />
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">Phone *</Label>
          <Input
            id="contact-phone"
            type="tel"
            name="phone"
            value={values.phone}
            onChange={update("phone")}
            maxLength={15}
            placeholder="Digits only, including country code"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          />
          {errors.phone ? (
            <FieldError id="contact-phone-error" message={errors.phone} />
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-services">Service *</Label>
          <Select
            id="contact-services"
            name="services"
            value={values.services}
            onChange={update("services")}
            required
            aria-invalid={errors.services ? true : undefined}
            aria-describedby={
              errors.services ? "contact-services-error" : undefined
            }
          >
            <option value="">Select a service</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </Select>
          {errors.services ? (
            <FieldError id="contact-services-error" message={errors.services} />
          ) : null}
        </div>

        {values.services === serviceTitles.powerSupply ? (
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="contact-power-option">
              Power Supply Requirement (optional)
            </Label>
            <Select
              id="contact-power-option"
              name="powerOption"
              value={values.powerOption}
              onChange={update("powerOption")}
              aria-invalid={errors.powerOption ? true : undefined}
            >
              <option value="">Select a power supply option</option>
              {powerSupplyOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            {errors.powerOption ? (
              <FieldError message={errors.powerOption} />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Message *</Label>
        <Textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={update("message")}
          rows={5}
          maxLength={MESSAGE_MAX}
          placeholder="Tell us about your project, site requirements, or timeline"
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
        />
        <div className="flex items-center justify-between gap-2">
          {errors.message ? (
            <FieldError id="contact-message-error" message={errors.message} />
          ) : null}
          <p className="text-ink ml-auto text-xs">
            {values.message.length}/{MESSAGE_MAX}
          </p>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg">
        Prepare email
      </Button>

      {preparedEmail ? (
        <div
          role="status"
          className="border-brand-strong/20 bg-brand-soft space-y-3 rounded-lg border p-4"
        >
          <p className="text-ink text-sm">
            Your enquiry is ready. Open the draft and send it to{" "}
            {CONTACT_RECIPIENT} to complete your enquiry.
          </p>
          <Button asChild size="sm">
            <a href={preparedEmail}>Open email draft</a>
          </Button>
        </div>
      ) : null}

      <p className="text-ink text-xs">
        Your enquiry is prepared in your email app and is only sent after you
        send the draft.
      </p>
    </form>
  );
}

function FieldError({ id, message }: { id?: string; message: string }) {
  return (
    <p id={id} className="text-destructive text-xs" role="alert">
      {message}
    </p>
  );
}

function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "focus:border-ring focus:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 bg-card h-8 w-full min-w-0 rounded-lg border px-2.5 text-sm transition-[color,box-shadow] outline-none focus:ring-3 disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-3",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
