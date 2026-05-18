"use client";

import React, { useState } from "react";
import InputField from "./InputField";
import TextareaField from "./TextareaField";

type FormData = {
  name: string;
  email: string;
  contact: string;
  message: string;
};

type Errors = Partial<FormData>;

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    contact: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ VALIDATION FUNCTION
const validate = () => {
  const newErrors: Errors = {};

  if (!form.name.trim()) {
    newErrors.name = "Name is required";
  }

  if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = "Invalid email format";
  }

  if (!form.contact.trim()) {
    newErrors.contact = "Contact is required";
  } else if (!/^[0-9+\-\s]{7,15}$/.test(form.contact)) {
    newErrors.contact = "Invalid contact number";
  }

  if (!form.message.trim()) {
    newErrors.message = "Message is required";
  } else if (form.message.trim().length < 10) {
    newErrors.message = "Message must be at least 10 characters";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({
          name: "",
          email: "",
          contact: "",
          message: "",
        });
        setErrors({});
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <InputField
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        error={errors.name}
      />

      <InputField
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        error={errors.email}
      />

      <InputField
        name="contact"
        value={form.contact}
        onChange={handleChange}
        placeholder="Contact No."
        error={errors.contact}
      />

      <TextareaField
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Message"
        error={errors.message}
      />

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-3 rounded-md font-medium"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {success && (
        <p className="text-green-500 text-sm">
          Message sent successfully!
        </p>
      )}
    </form>
  );
};

export default ContactForm;