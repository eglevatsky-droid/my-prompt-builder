// components/ui/Input.tsx
import React from "react";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`border border-gray-300 p-2 rounded w-full ${props.className || ''}`}
    />
  );
}
