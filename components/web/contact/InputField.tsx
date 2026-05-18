"use client";

import React from "react";

type Props = {
  name: string;
  value: string;
  placeholder: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
};

const InputField: React.FC<Props> = ({
  name,
  value,
  placeholder,
  type = "text",
  onChange,
  error,
}) => {
  return (
    <div className="space-y-1">
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className="
          w-full p-3 rounded-md border bg-transparent text-main
          border-[rgb(var(--color-primary))]
          focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] focus:border-[rgb(var(--color-primary))]
          transition-all
        "
      />

      {error && (
        <p className="text-red-500 text-xs">{error}</p>
      )}
    </div>
  );
};

export default InputField;