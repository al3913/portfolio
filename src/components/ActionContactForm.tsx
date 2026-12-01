'use client'

import { useActionState, useEffect, useId, useState, useRef } from 'react';
import { MorphIcon } from "morphicons/react";
import { Mail, Send, ICONOIR_STROKE_WIDTH } from "@/icons/iconoir";
import { cn } from "@/lib/cn";

type Contact = {
  name: string;
  email: string;
  message: string;
}

type Result = {
  status: "idle" | "invalid" | "error" | "success";
  message: string;
  errors: Contact;
}

const EMPTY_CONTACT: Contact = {
  name: "",
  email: "",
  message: "",
}

const INITIAL_RESULT: Result = {
  status: "idle",
  message: "",
  errors: EMPTY_CONTACT
}

export default function ActionContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const inputToFocus = useRef<HTMLElement>(null);
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [result, action, isPending] = useActionState(
    async (_: Result, formData: FormData): Promise<Result> => {
      const nextErrors = checkInputs();
      if (Object.values(nextErrors).some(Boolean)) return { status: "invalid", message: "Fix the issues in the fields", errors: nextErrors };
      await new Promise((r) => setTimeout(r, 2000));
      formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY!);
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        if (!response.ok) throw new Error(`Request failed ${response.status}`);

        const data = await response.json();

        if (data.success) {
          setContact(EMPTY_CONTACT);
          return {
            status: "success",
            message: "Message sent!",
            errors: EMPTY_CONTACT
          }
        }

        throw new Error(data?.message ?? "Something went wrong");

      }
      catch (error) {
        return {
          status: "error",
          message: error instanceof Error ? error.message : "Submission failed",
          errors: EMPTY_CONTACT
        };
      }
    }, INITIAL_RESULT);

  useEffect(() => {
    inputToFocus.current?.focus();
    inputToFocus.current = null;
  }, [result.errors])

  const validate = (field: keyof Contact, value: string): Partial<Record<keyof Contact, string>> => {
    if (!value.trim()) {
      return { [field]: `${field.charAt(0).toUpperCase() + field.slice(1)} is required` };
    }
    if (field === "email") {
      const emailField = form.current?.elements.namedItem("email") as HTMLInputElement;
      if (emailField?.validity.typeMismatch) {
        return { [field]: `Enter a valid ${field}` };
      }
    }
    return { [field]: "" };
  }

  const shownErrors = Object.fromEntries(
    (Object.keys(contact) as (keyof Contact)[]).map((f) => [
      f,
      result.errors[f] && validate(f, contact[f])[f]
    ])
  ) as Contact;

  const idleStatus = Object.values(shownErrors).every(error => !error) && result.status === "invalid" ? "" : result.message;

  const submitDisabled = Object.values(contact).every((val) => val === "");

  const checkInputs = () => {
    let first = null;
    let errors = EMPTY_CONTACT;
    for (const fieldInput of Object.keys(contact) as (keyof Contact)[]) {
      const error = validate(fieldInput, contact[fieldInput]);
      if (error[fieldInput]) {
        if (!first) first = fieldInput;
      }
      errors = { ...errors, ...error }
    }
    if (first) inputToFocus.current = form.current?.elements.namedItem(first) as HTMLInputElement;
    return errors;
  }

  const handleChange = (inputName: keyof Contact, value: string) => {
    setContact((contact) => ({ ...contact, [inputName]: value }))
  }

  const shared = {
    disabled: isPending,
    required: true,
  };

  return (
    <form ref={form} noValidate action={action} className="flex flex-col self-stretch items-start gap-4 ">
      <label className="w-full text-neutral-100">
        name
        <input
          className="text-neutral-900 bg-neutral-100 border border-neutral-500 rounded-2xl p-2 w-full transition duration-500 motion-reduce:transition-none disabled:opacity-40"
          type="text" value={contact.name} name="name"
          onChange={(e) => handleChange("name", e.currentTarget.value)}
          placeholder="your name"
          aria-invalid={shownErrors["name"] ? true : undefined}
          aria-describedby={shownErrors["name"] ? `${id}-name` : undefined}
          {...shared}
        />
      </label>
      <span id={`${id}-name`} className="text-red-200">{shownErrors["name"]}</span>
      <label className="w-full text-neutral-100">
        email
        <input
          className="text-neutral-900 bg-neutral-100 border border-neutral-500 rounded-2xl p-2 w-full transition duration-500 motion-reduce:transition-none disabled:opacity-40"
          type="email" value={contact.email} name="email"
          onChange={(e) => handleChange("email", e.currentTarget.value)}
          placeholder="your@email.com"
          aria-invalid={shownErrors["email"] ? true : undefined}
          aria-describedby={shownErrors["email"] ? `${id}-email` : undefined}
          {...shared}
        />
      </label>
      <span id={`${id}-email`} className="text-red-200">{shownErrors["email"]}</span>
      <label className="w-full text-neutral-100">
        message
        <textarea
          className="text-neutral-900 bg-neutral-100 border border-neutral-500 rounded-2xl p-2 resize-none w-full transition duration-500 motion-reduce:transition-none disabled:opacity-40"
          value={contact.message} name="message"
          onChange={(e) => handleChange("message", e.currentTarget.value)}
          placeholder="hey im pretty coool and I think you're pretty coool, lets chat!"
          aria-invalid={shownErrors["message"] ? true : undefined}
          aria-describedby={shownErrors["message"] ? `${id}-message` : undefined}
          {...shared}
        />
      </label>
      <span id={`${id}-message`} className="text-red-200">{shownErrors["message"]}</span>

      <div className="flex items-center gap-3">
        <button
          className="bg-neutral-100 border border-neutral-500 rounded-2xl p-2 transition duration-500 motion-reduce:transition-none aria-disabled:opacity-40"
          onClick={(e) => { if (isPending || submitDisabled) e.preventDefault(); }}
          aria-disabled={isPending || submitDisabled}
          aria-busy={isPending || undefined}
          aria-label={isPending ? "Sending Message..." : "Send Message"}
        >
          <MorphIcon icon={isPending ? Mail : Send} strokeWidth={ICONOIR_STROKE_WIDTH} spring="smooth" reducedMotion='user' />
        </button>
        <span className={cn(`text-neutral-100 break-all`,
          (result.status === "error" || result.status === "invalid") && !isPending && "text-red-200")}
          role="status"
          aria-atomic="true"
        >
          {isPending ? "Sending..." : idleStatus}
        </span>
      </div>
    </form>
  );
}
