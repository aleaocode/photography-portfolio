"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const formspreeEndpoint = "https://formspree.io/f/xgoqgawy";

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const nextErrors: FieldErrors = {};

    if (!name) {
      nextErrors.name = "Please add your name.";
    }

    if (!email) {
      nextErrors.email = "Please add your email.";
    } else if (!validateEmail(email)) {
      nextErrors.email = "Please add a valid email.";
    }

    if (message.length < 10) {
      nextErrors.message = "Please write a short message.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    if (!formspreeEndpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Unable to submit contact form.");
      }

      form.reset();
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="w-full space-y-4 text-left"
      noValidate
      onSubmit={handleSubmit}
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/45"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="h-11 w-full border border-white/15 bg-white/[0.025] px-4 text-base text-white outline-none transition-colors duration-300 placeholder:text-white/25 focus:border-white/45"
        />
        {errors.name ? (
          <p className="mt-3 text-sm text-white/55">{errors.name}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/45"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-11 w-full border border-white/15 bg-white/[0.025] px-4 text-base text-white outline-none transition-colors duration-300 placeholder:text-white/25 focus:border-white/45"
        />
        {errors.email ? (
          <p className="mt-3 text-sm text-white/55">{errors.email}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/45"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="min-h-32 w-full resize-y border border-white/15 bg-white/[0.025] px-4 py-3 text-base leading-7 text-white outline-none transition-colors duration-300 placeholder:text-white/25 focus:border-white/45"
        />
        {errors.message ? (
          <p className="mt-3 text-sm text-white/55">{errors.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-11 w-full items-center justify-center border border-white/20 px-5 text-sm font-medium uppercase tracking-[0.22em] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white hover:text-[#0A0A0A] disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
      >
        {status === "submitting" ? "Sending" : "Submit"}
      </button>

      {status === "success" ? (
        <p className="text-base leading-7 text-white/65">
          Thank you. Your message has been sent.
        </p>
      ) : null}

      {status === "error" && !Object.keys(errors).length ? (
        <p className="text-base leading-7 text-white/55">
          Something went wrong. Please try again or email me directly.
        </p>
      ) : null}
    </form>
  );
}
