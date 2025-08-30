import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
}

export function Select({ value, onChange, options, className = '' }: SelectProps) {
  const baseClasses = 'bg-bg border border-text-secondary/20 rounded-lg px-4 py-3 text-text-primary focus:border-primary focus:outline-none transition-colors duration-150 w-full';
  
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${baseClasses} ${className}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-surface">
          {option.label}
        </option>
      ))}
    </select>
  );
}