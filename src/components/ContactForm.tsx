'use client'

import { useEffect, useId, useState, useRef, type SubmitEvent } from 'react';
import { Send } from "@/icons/iconoir";
import Button from './Button';
import Input from './Input';
import Textarea from './Textarea';

type Contact = {
  name: string;
  email: string;
  message: string;
}

const EMPTY_CONTACT: Contact = {
  name: "",
  email: "",
  message: "",
}

export default function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const inFlight = useRef(false);
  const inputToFocus = useRef<HTMLElement>(null);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Contact>(EMPTY_CONTACT);
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);

  useEffect(() => {
    inputToFocus.current?.focus();
    inputToFocus.current = null;
  }, [errors])

  const clearInputs = () => {
    setContact(EMPTY_CONTACT);
  }

  const submitDisabled = !Object.values(errors).every((val) => val === "") || Object.values(contact).every((val) => val === "");

  const validate = (field: keyof Contact, value: string): boolean => {
    if (!value.trim()) {
      setErrors((errors) => ({ ...errors, [field]: `${field.charAt(0).toUpperCase() + field.slice(1)} is required` }))
      return false;
    }
    if (field === "email") {
      const emailField = form.current?.elements.namedItem("email") as HTMLInputElement;
      if (emailField?.validity.typeMismatch) {
        setErrors((errors) => ({ ...errors, [field]: `Enter a valid ${field}` }))
        return false;
      }
    }
    setErrors((errors) => ({ ...errors, [field]: `` }))
    return true;
  }

  const checkInputs = () => {
    let first = null;
    for (const fieldInput of Object.keys(contact) as (keyof Contact)[]) {
      if (!validate(fieldInput, contact[fieldInput])) {
        if (!first) first = fieldInput;
      }
    }
    if (first) inputToFocus.current = form.current?.elements.namedItem(first) as HTMLInputElement;
    return first ? false : true;
  }

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (submitDisabled || inFlight.current || !checkInputs()) return;

    if (!checkInputs()) return;

    const formData = new FormData(e.target);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY!);

    inFlight.current = true;
    setPending(true);
    setStatus("Sending...");
    setTimeout(async () => {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        if (!response.ok) throw new Error(`Request failed ${response.status}`);

        const data = await response.json();

        if (data.success) {
          clearInputs();
          setStatus("Message sent!");
          return;
        }

        throw new Error(data?.message ?? "Something went wrong");

      }
      catch (error) {
        setStatus(error instanceof Error ? error.message : "Submission failed");
      }
      finally {
        inFlight.current = false;
        setPending(false);
      }
    }, 2000);
  };

  const handleChange = (inputName: keyof Contact, value: string) => {
    setStatus("");
    setContact((contact) => ({ ...contact, [inputName]: value }))
    if (errors[inputName]) {
      validate(inputName, value);
    }
  }

  const shared = {
    disabled: pending,
    required: true,
  };

  return (
    <form ref={form} noValidate onSubmit={handleSubmit}>
      <div className="flex flex-col self-stretch items-start gap-2">
        <Input value={contact.name} name="name" onChange={(e) => handleChange("name", e.currentTarget.value)} label='name' placeholder='your name' error={errors["name"]} {...shared} />
        <Input type="email" value={contact.email} name="email" onChange={(e) => handleChange("email", e.currentTarget.value)} label='email' placeholder='your email' error={errors["email"]} {...shared} />
        <Textarea value={contact.message} name="message" onChange={(e) => handleChange("message", e.currentTarget.value)} label="message" placeholder="hey im pretty coool and I think you're pretty coool, lets chat!" error={errors["message"]} {...shared} />
      </div>
      <div className="flex items-center gap-3 mt-6">
        <Button
          type="submit"
          loading={pending}
          disabled={pending || submitDisabled}
          aria-label="Send Message"
          icon={Send}
        />
        <span className="text-neutral-100 break-all" role="status" aria-atomic="true">{status}</span>
      </div>
    </form>
  );
}
