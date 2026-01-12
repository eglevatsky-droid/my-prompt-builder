// components/ui/Select.tsx
import React from "react";

export function Select({ children, onValueChange }: { children: React.ReactNode; onValueChange: (value: string) => void }) {
  return (
    <div className="relative">
      <select
        className="border border-gray-300 p-2 rounded w-full"
        onChange={(e) => onValueChange(e.target.value)}
      >
        {children}
      </select>
    </div>
  );
}

export function SelectTrigger({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function SelectValue({ placeholder }: { placeholder: string }) {
  return <option disabled selected>{placeholder}</option>;
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  return <option value={value}>{children}</option>;
}
