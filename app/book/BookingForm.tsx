// BookingForm.tsx
"use client";

import { useRef, useState } from "react";
import CTAButton from "@/components/ui/CTAButton";
import BookingInput from "./BookingInput";


type Props = {
  plan: string | null;
  price: string | null;
  downpayment: string | null;
};

export default function BookingForm({
  plan,
  price,
  downpayment,
}: Props) {
  const dateInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    location: "",

    // CARD INFO
    cardholderName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // UI STATES
  const [confirmed, setConfirmed] = useState(false);
  const [showMore, setShowMore] = useState(false);

  // VALIDATION STATES
  const [emailError, setEmailError] = useState("");

  // EMAIL VALIDATION
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    // EMAIL VALIDATION
    if (name === "email") {
      if (!value) {
        setEmailError("");
      } else if (!validateEmail(value)) {
        setEmailError("Please enter a valid email address.");
      } else {
        setEmailError("");
      }
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!confirmed) return;

  try {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

body: JSON.stringify({
  fullName: form.fullName,
  email: form.email,
  phone: form.phone,
  date: form.date,
  location: form.location,

  plan,
  price,
  downpayment,
}),
    });

    // GET RAW RESPONSE
    const text = await res.text();

    console.log("RAW RESPONSE:", text);

    // SAFELY PARSE JSON
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      alert("Server did not return valid JSON.");
      return;
    }

    // HANDLE API ERRORS
    if (!res.ok) {
      alert(data.error || "Something went wrong.");
      return;
    }

    // REDIRECT TO STRIPE
    if (data.url) {
      window.location.href = data.url;
    }

  } catch (error) {
    console.error("FETCH ERROR:", error);

    alert("Failed to connect to server.");
  }
};

  // TODAY
  const today = new Date();

  // MIN DATE = TODAY
  const minDate = today.toISOString().split("T")[0];

  // MAX DATE = NEXT YEAR ONLY
  const nextYear = new Date();
  nextYear.setFullYear(today.getFullYear() + 1);

  const maxDate = nextYear.toISOString().split("T")[0];

  const downpaymentAmount = Number(downpayment || 0);

  // FORMAT DATE
  const formattedDate = form.date
    ? new Date(form.date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card rounded-xl p-6 space-y-5 shadow-md"
    >
      {/* FULL NAME */}
      <BookingInput
        name="fullName"
        placeholder="Full Name"
        value={form.fullName}
        onChange={handleChange}
      />

      {/* EMAIL */}
      <div className="space-y-2">
        <BookingInput
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />

        {/* EMAIL ERROR */}
        {emailError && (
          <p className="text-sm text-red-400 px-1 animate-in fade-in duration-200">
            {emailError}
          </p>
        )}

        {/* EMAIL SUCCESS */}
        {!emailError && form.email && (
          <p className="text-sm text-green-400 px-1 animate-in fade-in duration-200">
            Valid email address
          </p>
        )}
      </div>

      {/* PHONE */}
      <BookingInput
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />

      {/* DATE */}
      <div className="space-y-2">
        <p className="text-sm text-muted">
          Set Schedule
        </p>

        <div className="relative">
          {/* HIDDEN REAL DATE INPUT */}
          <input
            ref={dateInputRef}
            name="date"
            type="date"
            min={minDate}
            max={maxDate}
            value={form.date}
            onChange={handleChange}
            className="absolute opacity-0 pointer-events-none"
          />

          {/* CUSTOM DISPLAY */}
          <button
            type="button"
            onClick={() => {
              dateInputRef.current?.showPicker?.();
            }}
            className="
              w-full rounded-xl
              border border-white/10
              bg-white/[0.03]
              px-4 py-3
              text-left
              text-base
              text-white
              outline-none
              transition-all duration-200
              hover:border-white/20
              focus:border-[rgb(var(--color-primary))]
              focus:ring-2
              focus:ring-[rgb(var(--color-primary))]/20
            "
          >
            {formattedDate || (
              <span className="text-muted">
                Select booking date
              </span>
            )}
          </button>
        </div>
      </div>

      {/* LOCATION */}
      <BookingInput
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
      />

      {/* CARD INFORMATION */}


      {/* AGREEMENT BOX */}
      <div className="border border-white/10 rounded-xl p-4 bg-white/[0.02] space-y-3">

        {/* CHECKBOX */}
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="confirm"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="
              mt-1 h-4 w-4 rounded
              border border-white/20
              bg-white
              accent-[rgb(var(--color-primary))]
            "
          />

          <label
            htmlFor="confirm"
            className="text-sm text-muted leading-relaxed cursor-pointer"
          >
            I agree to pay the{" "}
            <span className="text-yellow-400 font-semibold">
              ${downpaymentAmount}
            </span>{" "}
            downpayment to reserve my booking schedule.
          </label>
        </div>

        {/* MORE INFO BUTTON */}
        <button
          type="button"
          onClick={() => setShowMore(!showMore)}
          className="
            text-xs text-[rgb(var(--color-primary))]
            hover:underline pl-7
          "
        >
          {showMore ? "Hide details" : "More info"}
        </button>

        {/* EXPANDABLE INFO */}
        {showMore && (
          <div className="text-xs text-muted leading-relaxed pl-7 space-y-1 animate-in fade-in duration-200">
            <p>
              • Downpayments are required to secure your selected booking
              schedule.
            </p>

            <p>
              • Remaining balance must be settled before the project begins.
            </p>

            <p>
              • Submitted booking information must be accurate and valid.
            </p>
          </div>
        )}
      </div>

      {/* DOWNPAYMENT + BUTTON */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4">

        {/* LEFT */}
        <div>
          <p className="text-sm text-muted">
            Downpayment Amount
          </p>

          <p className="text-3xl font-bold text-yellow-400">
            ${downpaymentAmount}
          </p>
        </div>

        {/* RIGHT */}
        <div
          className={`
            transition-all duration-200
            ${!confirmed ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          <div className={!confirmed ? "pointer-events-none" : ""}>
            <CTAButton
              label={
                confirmed
                  ? "Continue Downpayment"
                  : "Confirm Agreement First"
              }
              type="submit"
            />
          </div>
        </div>

      </div>
    </form>
  );
}