import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ error, className = '', ...props }: InputProps) {
  const baseClasses = 'bg-bg border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary/60 focus:outline-none transition-colors duration-150 w-full';
  const errorClasses = error ? 'border-red-500 focus:border-red-500' : 'border-text-secondary/20 focus:border-primary';
  
  return (
    <div>
      <input
        className={`${baseClasses} ${errorClasses} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-400 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}