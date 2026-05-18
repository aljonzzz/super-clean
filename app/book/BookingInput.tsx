"use client";

import React from "react";

type Props = {
  name: string;
  placeholder?: string;
  type?: string;

  min?: string;
  max?: string;

  value?: string;

  maxLength?: number;

  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];

  disabled?: boolean;

  autoComplete?: string;

  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onPaste?: (
    e: React.ClipboardEvent<HTMLInputElement>
  ) => void;

  onKeyDown?: (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => void;
};

export default function BookingInput({
  name,
  placeholder,
  type = "text",

  min,
  max,

  value,

  maxLength,

  inputMode,

  disabled,

  autoComplete = "off",

  onChange,

  onPaste,

  onKeyDown,
}: Props) {
  const inputClass = `
    w-full px-4 py-3
    rounded-xl

    border border-[rgb(var(--color-border))]

    bg-base-sec
    text-main
    outline-none

    transition-all duration-200

    placeholder:text-muted

    focus:ring-1
    focus:ring-[rgb(var(--color-primary))/30]

    focus:border-[rgb(var(--color-primary))]

    disabled:opacity-50
    disabled:cursor-not-allowed
  `;

  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      min={min}
      max={max}
      value={value}
      maxLength={maxLength}
      inputMode={inputMode}
      disabled={disabled}
      autoComplete={autoComplete}
      className={inputClass}
      onChange={onChange}
      onPaste={onPaste}
      onKeyDown={onKeyDown}
      required
    />
  );
}