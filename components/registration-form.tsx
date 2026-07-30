"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SPECIALITY_OPTIONS, STATE_OPTIONS } from "@/lib/options";
import {
  REGISTRATION_SUBTITLE,
  REGISTRATION_TITLE,
} from "@/lib/registration-data";

const controlClassName =
  "h-14 w-full rounded-full border-[1.5px] border-[#b6cff2] bg-white px-6 text-[1.05rem] font-medium text-[#17345c] shadow-none placeholder:text-[#36598c] focus-visible:border-[#114fbb] focus-visible:ring-3 focus-visible:ring-[#114fbb]/15";

const EMPTY_FORM = {
  fullName: "",
  email: "",
  mobile: "",
  speciality: "",
  state: "",
  city: "",
};

type FormValues = typeof EMPTY_FORM;

function SelectField({
  name,
  placeholder,
  options,
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <select
        required
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${controlClassName} appearance-none pr-14 ${
          value ? "" : "text-[#36598c]"
        }`}
      >
        <option disabled value="">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-6 size-5 -translate-y-1/2 text-[#36598c]"
      />
    </div>
  );
}

export function RegistrationForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [registered, setRegistered] = useState(false);

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "Registration failed.");
      }

      setRegistered(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Registration failed."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (registered) {
    return (
      <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_24px_60px_rgba(10,71,168,0.12)]">
        <CardContent className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
            ✓
          </div>
          <CardTitle className="text-2xl font-semibold text-[color:var(--color-primary)]">
            Registration Confirmed
          </CardTitle>
          <p className="max-w-sm text-sm leading-6 text-[color:var(--color-muted-ink)]">
            Thank you, {values.fullName.trim()}. Your participation has been
            recorded — we look forward to seeing you in Varanasi.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_24px_60px_rgba(10,71,168,0.12)]">
      <CardHeader className="space-y-3 pb-0">
        <div className="inline-flex w-fit rounded-full border border-[color:var(--color-border-soft)] bg-[color:var(--color-surface-soft)] px-3 py-1 text-[11px] font-semibold tracking-[0.22em] text-[color:var(--color-primary)] uppercase">
          Registration
        </div>
        <div>
          <CardTitle className="text-3xl font-semibold text-[color:var(--color-primary)]">
            {REGISTRATION_TITLE}
          </CardTitle>
          <CardDescription className="mt-2 text-sm leading-6 text-[color:var(--color-muted-ink)]">
            {REGISTRATION_SUBTITLE}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            required
            autoComplete="name"
            className={controlClassName}
            name="fullName"
            placeholder="Enter Dr Name*"
            value={values.fullName}
            onChange={(event) => setField("fullName", event.target.value)}
          />
          <Input
            required
            autoComplete="email"
            className={controlClassName}
            name="email"
            placeholder="Enter Email Id*"
            type="email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
          />
          <Input
            required
            autoComplete="tel"
            className={controlClassName}
            inputMode="tel"
            name="mobile"
            placeholder="Enter Mobile *"
            value={values.mobile}
            onChange={(event) => setField("mobile", event.target.value)}
          />
          <SelectField
            name="speciality"
            options={SPECIALITY_OPTIONS}
            placeholder="Select Speciality *"
            value={values.speciality}
            onChange={(value) => setField("speciality", value)}
          />
          <SelectField
            name="state"
            options={STATE_OPTIONS}
            placeholder="Select State *"
            value={values.state}
            onChange={(value) => setField("state", value)}
          />
          <Input
            autoComplete="address-level2"
            className={controlClassName}
            name="city"
            placeholder="Enter City"
            value={values.city}
            onChange={(event) => setField("city", event.target.value)}
          />

          {errorMessage ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
              {errorMessage}
            </div>
          ) : null}

          <Button
            disabled={submitting}
            className="h-14 w-full rounded-full bg-[linear-gradient(135deg,var(--color-primary),#0c59d0)] text-base font-semibold tracking-[0.08em] text-white uppercase shadow-[0_18px_35px_rgba(17,79,187,0.28)] hover:opacity-95"
            type="submit"
          >
            {submitting ? "Registering..." : "Register"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
